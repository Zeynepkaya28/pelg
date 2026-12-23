// Don/sıcak uyarısı ve özel gün rehberi: ağ gerektirmez.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { summarize, GET } from "../api/weather.js";
import { CITIES } from "../api/_cities.js";
import { normKey } from "../api/_lib.js";

const src = readFileSync(new URL("../app.js", import.meta.url), "utf8").replace(/\r/g, "");
const cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); assert.ok(i >= 0 && j > i, `${a} bulunamadı`); return src.slice(i, j); };
const ctx = {};
vm.runInNewContext(`${cut("const FLOWERS = [", "const seasonOf")}\n${cut("const PLACES={", "};")}};\n${cut("/* hava-basla */", "/* hava-bitir */")}\n${cut("/* ozelgun-basla */", "/* ozelgun-bitir */")}
this.F=FLOWERS; this.P=PLACES; this.COLD=COLD; this.lim=coldLimit; this.alerts=weatherAlerts; this.OCC=OCCASIONS; this.next=nextOccasions;`, ctx);
const f = Object.fromEntries(ctx.F.map((x) => [x.id, x]));

test("hava: soğuk eşiği her dış mekân bitkisi için bilinçli seçilmiş", () => {
  // eşiği olmayanlar: kışı dışarıda korumasız geçirenler
  const HARDY = "zambak gul lale papatya lavanta sumbul nergis sakayik gelincik hercai gulhatmi unutmabeni ebegumeci peygambercicegi sisliask nilufer lotus sarmasik".split(" ");
  const missing = ctx.F.filter((x) => (ctx.P[x.id] || []).some((p) => p !== "ev" && p !== "hediye") && ctx.lim(x) === null && !HARDY.includes(x.id)).map((x) => x.id);
  assert.deepEqual([...missing], []);
  const ids = Object.values(ctx.COLD).flatMap((s) => s.split(" "));
  assert.equal(new Set(ids).size, ids.length, "tekrar eden bitki");
  for (const id of ids) assert.ok(f[id], `bilinmeyen bitki: ${id}`);
});

test("hava: uyarı yalnızca gereken bitkiye", () => {
  const w = { nights: [{ d: "2026-12-23", min: 3 }, { d: "2026-12-24", min: -3 }], days: [{ d: "2026-12-24", max: 9 }] };
  const a = ctx.alerts([f.feslegen, f.limon, f.gul, f.zeytin, f.monstera, f.nar], w);
  assert.deepEqual([...a.cold].map((x) => [x.f.id, x.n.d]), [["feslegen", "2026-12-23"], ["limon", "2026-12-24"]]);
  assert.equal(a.heat.length, 0);
  const hot = ctx.alerts([f.ortanca, f.kaktus], { nights: [{ d: "2026-07-01", min: 22 }], days: [{ d: "2026-07-01", max: 38 }] });
  assert.deepEqual([...hot.heat].map((x) => x.f.id), ["ortanca"]);
});

test("hava: gece en düşüğü başladığı güne yazılır, 6 saatlik dilimler katılır", () => {
  const p = (time, t, lo, hi) => ({ time, data: { instant: { details: { air_temperature: t } }, next_6_hours: { details: { air_temperature_min: lo, air_temperature_max: hi } } } });
  const ts = [p("2026-12-23T16:00:00Z", 4), p("2026-12-23T17:00:00Z", 3), p("2026-12-24T03:00:00Z", -2.4, -2.6, 0), p("2026-12-24T09:00:00Z", 6, 5, 8.2), p("2026-12-24T18:00:00Z", 1, -6, 1), p("2026-12-25T00:00:00Z", -4, -5, -3), p("2026-12-25T06:00:00Z", 0, 0, 5)];
  const r = summarize(ts, Date.parse("2026-12-23T16:10:00Z"));
  assert.deepEqual(r.nights, [{ d: "2026-12-23", min: -3 }, { d: "2026-12-24", min: -6 }]);
  assert.equal(r.days.find((x) => x.d === "2026-12-24").max, 8);
  // sabah 08.00'de artık biten gece gösterilmez
  assert.equal(summarize(ts, Date.parse("2026-12-24T05:00:00Z")).nights[0].d, "2026-12-24");
  assert.deepEqual(summarize(null), { nights: [], days: [] });
});

test("hava: şehir adları sunucudaki listeyle aynı; başka değer ağa çıkmadan reddedilir", async () => {
  const names = src.match(/const CITY_NAMES="([^"]+)"/)[1].split(",");
  assert.equal(names.length, 81);
  assert.deepEqual(names.map(normKey).sort(), Object.keys(CITIES).sort());
  for (const [k, [lat, lon]] of Object.entries(CITIES)) assert.ok(lat > 35.8 && lat < 42.2 && lon > 25.6 && lon < 44.9, k);
  const g = (q, site = "same-origin") => GET(new Request("https://sera.test/api/weather?city=" + q, { headers: { host: "sera.test", "sec-fetch-site": site } }));
  assert.equal((await g("ankara", "cross-site")).status, 403);
  for (const q of ["", "paris", "constructor", "__proto__"]) assert.equal((await g(q)).status, 400);
});

test("özel günler: bitki ve renkler gerçek, tarihler doğru", () => {
  for (const o of ctx.OCC) for (const [id, color] of o.p) { assert.ok(f[id], `${o.k}: ${id}`); assert.ok(f[id].colors.some((c) => c.n === color), `${o.k}: ${id} ${color}`); }
  const on = (k, y) => { const d = ctx.OCC.find((o) => o.k === k).on(y); return [d.getMonth() + 1, d.getDate()].join("-"); };
  assert.equal(on("anneler", 2026), "5-10"); assert.equal(on("anneler", 2027), "5-9");
  assert.equal(on("babalar", 2026), "6-21"); assert.equal(on("babalar", 2027), "6-20");
  const n = ctx.next(new Date(2026, 11, 23));
  assert.deepEqual([n[0].o.k, n[0].left, n[1].o.k, n[1].left], ["yilbasi", 8, "sevgililer", 53]);
  assert.equal(ctx.next(new Date(2027, 1, 14, 22))[0].left, 0);
});
