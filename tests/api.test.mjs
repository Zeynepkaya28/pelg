// npm test — ağ ya da anahtar gerektirmeyen birim testleri
import { test } from "node:test";
import assert from "node:assert/strict";

delete process.env.AI_GATEWAY_API_KEY; delete process.env.VERCEL_OIDC_TOKEN;
const { POST: ai } = await import("../api/ai.js");
const { POST: identify } = await import("../api/identify.js");
const { GET: care } = await import("../api/care.js");
const { GET: plant, commonsLicenseOk } = await import("../api/plant.js");
const { GET: stock } = await import("../api/stock.js");
const { validatePlantCard, sameOrigin, normKey } = await import("../api/_lib.js");

const req = (body, { origin = "https://sera.test", ip = "1.1.1.1", host = "sera.test" } = {}) =>
  new Request("https://sera.test/api/ai", {
    method: "POST", body: typeof body === "string" ? body : JSON.stringify(body),
    headers: { "content-type": "application/json", host, ...(origin ? { origin } : {}), "x-forwarded-for": ip },
  });

test("/api/ai: başka alan adından gelen istek 403", async () => {
  assert.equal((await ai(req({ mode: "ask", question: "neden" }, { origin: "https://kotu.example" }))).status, 403);
  assert.equal((await ai(req({ mode: "ask", question: "neden" }, { origin: null }))).status, 403);
  assert.equal((await ai(req({ mode: "ask", question: "neden" }, { origin: "bozuk:::" }))).status, 403);
});

test("/api/ai: aynı IP'den dakikada 9. istek 429", async () => {
  const codes = [];
  for (let i = 0; i < 9; i++) codes.push((await ai(req({ mode: "ask", question: "sarı yaprak?" }, { ip: "9.9.9.9" }))).status);
  assert.ok(codes.slice(0, 8).every((c) => c !== 429), codes.join());
  assert.equal(codes[8], 429);
});

test("/api/ai: 4 KB üstü gövde 413, bozuk JSON 400, kısa soru 400", async () => {
  assert.equal((await ai(req({ mode: "ask", question: "x".repeat(5000) }, { ip: "2.2.2.2" }))).status, 413);
  assert.equal((await ai(req("{bozuk", { ip: "2.2.2.3" }))).status, 400);
  assert.equal((await ai(req({ mode: "ask", question: "a" }, { ip: "2.2.2.4" }))).status, 400);
  assert.equal((await ai(req({ mode: "nope" }, { ip: "2.2.2.5" }))).status, 400);
});

test("yapay zekâ kartı doğrulaması: renk kodu, shape ve uzunluklar", () => {
  const v = validatePlantCard({
    found: true, name: "Begonya<script>", latin: "Begonia", colors: [{ n: "Kırmızı", hex: "#FF0000", m: "aşk" }, { n: "Kötü", hex: "red;background:url(x)", m: "x" }],
    care: { light: [9, "çok"], water: ["a", "az"] }, shape: "evil", center: "javascript:", good: ["x".repeat(500)],
  });
  assert.equal(v.found, true);
  assert.ok(!v.name.includes("<"));
  assert.deepEqual(v.colors.map((c) => c.hex), ["#FF0000"]);
  assert.equal(v.shape, "daisy");
  assert.equal(v.center, "#E2C04A");
  assert.equal(v.care.light[0], 3);
  assert.equal(v.care.water[0], 2);
  assert.equal(v.good[0].length, 140);
  assert.deepEqual(validatePlantCard({ found: "true" }), { found: false });
  assert.deepEqual(validatePlantCard(null), { found: false });
});

test("Commons lisans süzgeci: NC/ND ve GFDL reddedilir", () => {
  for (const ok of ["CC BY-SA 4.0", "CC BY 2.0", "CC0", "Public domain", "cc-by-sa-3.0"]) assert.equal(commonsLicenseOk(ok), true, ok);
  for (const no of ["CC BY-NC 2.0", "CC BY-NC-SA 4.0", "CC BY-ND 3.0", "GFDL 1.2", "", "All rights reserved"]) assert.equal(commonsLicenseOk(no), false, no);
});

test("/api/plant girdi doğrulaması", async () => {
  for (const q of ["latin=<script>", "latin=a", "latin=Lilium&tr=<b>", "latin=" + "A".repeat(80)])
    assert.equal((await plant(new Request("https://x/api/plant?" + q))).status, 400, q);
});

test("/api/care: başka siteden 403, geçersiz ad 400", async () => {
  const mk = (q, h = { host: "sera.test", "sec-fetch-site": "same-origin" }) => new Request("https://sera.test/api/care?" + q, { headers: h });
  assert.equal((await care(mk("name=Monstera", { host: "sera.test", "sec-fetch-site": "cross-site" }))).status, 403);
  assert.equal((await care(mk("name=<x>"))).status, 400);
  assert.equal((await care(mk("name=" + "a".repeat(41)))).status, 400);
});

test("/api/identify: kökeni yanlışsa 403; geçerli görsel ama AI erişimi yoksa 502", async () => {
  const fd = new FormData(); fd.append("image", new Blob([new Uint8Array([0xff, 0xd8, 0xff, 0])], { type: "image/jpeg" }), "a.jpg");
  assert.equal((await identify(new Request("https://sera.test/api/identify", { method: "POST", body: fd, headers: { host: "sera.test", origin: "https://kotu.example" } }))).status, 403);
  assert.equal((await identify(new Request("https://sera.test/api/identify", { method: "POST", body: fd, headers: { host: "sera.test", origin: "https://sera.test", "x-forwarded-for": "6.6.6.6" } }))).status, 502);
});

test("/api/identify: sahte uzantılı dosya 415", async () => {
  const fd = new FormData(); fd.append("image", new Blob([new TextEncoder().encode("<html>not an image")], { type: "image/png" }), "a.png");
  const r = await identify(new Request("https://sera.test/api/identify", { method: "POST", body: fd, headers: { host: "sera.test", origin: "https://sera.test", "x-forwarded-for": "5.5.5.5" } }));
  assert.equal(r.status, 415);
});

test("/api/stock: yalnızca bilinen kategoriler", async () => {
  assert.equal((await stock(new Request("https://x/api/stock?cat=__proto__"))).status, 400);
  assert.equal((await stock(new Request("https://x/api/stock?cat=Bilinmeyen"))).status, 400);
});

test("Türkçe anahtar normalleştirme", () => {
  assert.equal(normKey("Şakayık"), "sakayik");
  assert.equal(normKey("  IĞDIR  Çiçeği "), "igdir cicegi");
});

test("sameOrigin: GET'te Sec-Fetch-Site", () => {
  const h = (o) => new Request("https://sera.test/", { headers: { host: "sera.test", ...o } });
  assert.equal(sameOrigin(h({ "sec-fetch-site": "same-origin" })), true);
  assert.equal(sameOrigin(h({ "sec-fetch-site": "cross-site" })), false);
  assert.equal(sameOrigin(h({})), false);
});

test("api/_plants.js app.js ile aynı (değiştiyse: node scripts/gen-plants.mjs)", async () => {
  const { buildPlants } = await import("../scripts/gen-plants.mjs");
  const { readFileSync } = await import("node:fs");
  assert.equal(readFileSync(new URL("../api/_plants.js", import.meta.url), "utf8"), buildPlants());
});

test("paylaşım önizlemesi: başlık, açıklama, og etiketleri ve kaçış", async () => {
  const { renderHead } = await import("../api/page.js");
  const html = '<html><head><title>Sera Defteri</title>\n<meta name="description" content="eski">\n<link rel="canonical" href="https://x/">\n<meta property="og:title" content="eski">\n</head><body></body></html>';
  const out = renderHead(html, { title: 'Pembe "Orkide" <b>', desc: "a & b", url: "https://pelg.vercel.app/bitki/orkide", image: { src: "https://img.example/a.jpg", alt: "foto" } });
  assert.match(out, /<title>Pembe &quot;Orkide&quot; &lt;b&gt;<\/title>/);
  assert.match(out, /<meta name="description" content="a &amp; b">/);
  assert.match(out, /<link rel="canonical" href="https:\/\/pelg.vercel.app\/bitki\/orkide">/);
  assert.match(out, /<meta property="og:image" content="https:\/\/img.example\/a.jpg">/);
  assert.equal((out.match(/og:title/g) || []).length, 1);
  assert.ok(!out.includes("<b>"));
});

test("/api/page: bilinmeyen bitki 404", async () => {
  const { GET } = await import("../api/page.js");
  assert.equal((await GET(new Request("https://x/api/page?id=yokboyle"))).status, 404);
  assert.equal((await GET(new Request("https://x/api/page?id=__proto__"))).status, 404);
});

test("/api/info: girdi doğrulaması ve bölüm metni temizliği", async () => {
  const { GET, sectionText } = await import("../api/info.js");
  assert.equal((await GET(new Request("https://x/api/info?latin=<x>"))).status, 400);
  assert.equal((await GET(new Request("https://x/api/info?latin=Rosa&tr=<b>"))).status, 400);
  const html = '<div class="toc"><ul><li>1 Uses 1.1 Food and drink</li></ul></div><h2>Uses</h2><p>Gül suyu <b>cilt</b> için kullanılır<sup>[1]</sup> ve çok eskidir.</p><table><tr><td>tablo</td></tr></table><p>短 Rosa damascena yağı parfümcülükte önemlidir, uzun cümle.</p>';
  const t = sectionText(html);
  assert.ok(!t.includes("1 Uses"), t);
  assert.ok(!t.includes("tablo") && !t.includes("[1]") && !t.includes("<"), t);
  assert.ok(t.includes("Gül suyu cilt için kullanılır") && t.includes("Rosa damascena"), t);
  assert.ok(!/[㐀-鿿]/.test(t), t);
});

test("/api/lookup: başka siteden 403, geçersiz ad 400", async () => {
  const { GET } = await import("../api/lookup.js");
  const mk = (q, site = "same-origin") => new Request("https://sera.test/api/lookup?" + q, { headers: { host: "sera.test", "sec-fetch-site": site, "x-forwarded-for": "7.7.7.7" } });
  assert.equal((await GET(mk("name=Begonya", "cross-site"))).status, 403);
  assert.equal((await GET(mk("name=<script>"))).status, 400);
});

test("/api/geocode: başka siteden 403, geçersiz adres 400 (ağa çıkmadan)", async () => {
  const { GET: geocode } = await import("../api/geocode.js");
  const g = (q, site = "same-origin") => geocode(new Request("https://sera.test/api/geocode?q=" + encodeURIComponent(q), { headers: { host: "sera.test", "sec-fetch-site": site, "x-forwarded-for": "4.4.4.4" } }));
  assert.equal((await g("Alsancak İzmir", "cross-site")).status, 403);
  for (const bad of ["ab", "<script>alert(1)</script>", "x".repeat(201), "Alsancak; DROP TABLE"]) assert.equal((await g(bad)).status, 400, bad);
});

test("migration 008: saat düzeni veritabanı kısıtıyla aynı", async () => {
  const { readFile } = await import("node:fs/promises");
  const sql = await readFile(new URL("../supabase/migrations/008_shop_hours_location.sql", import.meta.url), "utf8");
  const re = new RegExp(sql.match(/~\s*'([^']+)'/)[1]);
  assert.ok(re.test(["09:00-19:00", "", "09:00-19:00", "09:00-19:00", "09:00-19:00", "10:00-16:00", ""].join(",")));
  assert.ok(re.test(["18:00-02:00", "", "", "", "", "", ""].join(",")));
  assert.ok(!re.test(["9:00-19:00", "", "", "", "", "", ""].join(",")));
  assert.ok(!re.test(["24:00-19:00", "", "", "", "", "", ""].join(",")));
  assert.ok(!re.test(["", "", "", "", "", ""].join(",")));
});

/* ---------------- sulama bildirimleri ---------------- */
delete process.env.PUSH_DB_TOKEN; delete process.env.VAPID_PUBLIC_KEY; delete process.env.VAPID_PRIVATE_KEY;
process.env.CRON_SECRET = "test-cron-secret-0123456789";
const push = await import("../api/push.js");
const { GET: cronPush, reminderText } = await import("../api/cron-push.js");
const SUB = {
  endpoint: "https://fcm.googleapis.com/fcm/send/abc123:XYZ_-def",
  keys: { p256dh: "B" + "a".repeat(86), auth: "c".repeat(22) },
  plants: [{ n: "Paşa Kılıcı", d: "2026-12-09", e: 7 }],
};
const pushReq = (method, body, opts = {}) => new Request("https://sera.test/api/push", {
  method, body: JSON.stringify(body),
  headers: { "content-type": "application/json", host: "sera.test", origin: opts.origin ?? "https://sera.test", "x-forwarded-for": opts.ip ?? "9.9.9.9" },
});

test("/api/push: başka siteden 403, anahtar yoksa GET 503", async () => {
  assert.equal((await push.POST(pushReq("POST", SUB, { origin: "https://evil.test" }))).status, 403);
  assert.equal((await push.GET()).status, 503);
});

test("/api/push: yalnızca bilinen bildirim servisleri (SSRF yok)", async () => {
  for (const endpoint of ["https://evil.test/x", "http://fcm.googleapis.com/x", "https://fcm.googleapis.com.evil.test/x", "https://169.254.169.254/latest", "https://fcm.googleapis.com/a b"])
    assert.equal((await push.POST(pushReq("POST", { ...SUB, endpoint }, { ip: "9.9.9.1" }))).status, 400, endpoint);
});

test("/api/push: bitki listesi doğrulaması", () => {
  assert.deepEqual(push.cleanPlants(SUB.plants), SUB.plants);
  assert.deepEqual(push.cleanPlants([]), []);
  assert.equal(push.cleanPlants([{ n: "<b>x</b>", d: "2026-12-09", e: 7 }]), null);
  assert.equal(push.cleanPlants([{ n: "Gül", d: "2026-12-09", e: 6 }]), null);
  assert.equal(push.cleanPlants([{ n: "Gül", d: "09.12.2026", e: 7 }]), null);
  assert.equal(push.cleanPlants(Array(61).fill(SUB.plants[0])), null);
  assert.equal(push.cleanPlants("x"), null);
});

test("/api/push: geçerli abonelik ama sunucu jetonu yoksa 503", async () => {
  assert.equal((await push.POST(pushReq("POST", SUB, { ip: "9.9.9.2" }))).status, 503);
});

test("/api/cron-push: CRON_SECRET olmadan 401", async () => {
  const r = (h) => cronPush(new Request("https://sera.test/api/cron-push", { headers: h }));
  assert.equal((await r({})).status, 401);
  assert.equal((await r({ authorization: "Bearer yanlis" })).status, 401);
  assert.equal((await r({ authorization: "Bearer test-cron-secret-0123456789" })).status, 503); // VAPID anahtarı yok
});

test("bildirim metni", () => {
  assert.deepEqual(reminderText(["Gül"]), { title: "Gül su istiyor", body: "Bugün sulanacak: Gül." });
  assert.equal(reminderText(["Lale", "Gül", "Orkide", "Zambak"]).body, "Gül, Lale, Orkide ve 1 bitki daha bugün sulanmalı.");
});

/* ---------------- yapılandırılmış veri (schema.org JSON-LD) ---------------- */
const { readFileSync } = await import("node:fs");
const ldBlocks = (html) => [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map((m) => JSON.parse(m[1]));

test("JSON-LD: ana sayfada WebSite, geçerli JSON", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const ld = ldBlocks(html);
  assert.equal(ld.length, 1);
  assert.equal(ld[0]["@type"], "WebSite");
  assert.equal(ld[0].url, "https://pelg.vercel.app/");
});

test("JSON-LD: bitki sayfasında Article + BreadcrumbList, ana sayfanınki kalkar, </script> kaçışı", async () => {
  const { renderHead, plantLd, ldJson } = await import("../api/page.js");
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const p = { name: "Orkide", latin: "Phalaenopsis spp." };
  const url = "https://pelg.vercel.app/bitki/orkide";
  const ld = plantLd(p, { headline: "Orkide bakımı ve renklerin anlamı", desc: "a </script><b>", url, origin: "https://pelg.vercel.app", image: { src: "https://img.example/a.jpg" } });
  const out = renderHead(html, { title: "t", desc: "d", url, image: null, ld });
  const blocks = ldBlocks(out);
  assert.deepEqual(blocks.map((b) => b["@type"]), ["Article", "BreadcrumbList"]);
  assert.equal(blocks[0].about.alternateName, "Phalaenopsis spp.");
  assert.equal(blocks[0].description, "a </script><b>"); // içerik korunur…
  assert.ok(!out.includes("a </script><b>"));            // …ama HTML'i bozmaz
  assert.deepEqual(blocks[0].image, ["https://img.example/a.jpg"]);
  assert.equal(blocks[1].itemListElement[1].item, url);
  assert.ok(!ldJson({ x: " " }).includes(" "));
});

test("/api/page: gerçek bitki sayfası yapılandırılmış veri içerir", async () => {
  const { GET } = await import("../api/page.js");
  const r = await GET(new Request("https://pelg.vercel.app/api/page?id=lale", { headers: { host: "pelg.vercel.app" } }));
  assert.equal(r.status, 200);
  const ld = ldBlocks(await r.text());
  assert.equal(ld[0]["@type"], "Article");
  assert.equal(ld[0].about.name, "Lale");
  assert.equal(ld[0].url, "https://pelg.vercel.app/bitki/lale");
});

test("/api/plant: Commons araması yoğunsa kategori fotoğrafları gelir, sonuç kısa süre önbelleğe alınır", async () => {
  const real = globalThis.fetch;
  const file = (title, license = "CC BY 4.0") => ({
    title, imageinfo: [{
      thumburl: `https://upload.wikimedia.org/thumb/${encodeURIComponent(title)}/1200px-a.jpg`,
      descriptionurl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(title)}`,
      extmetadata: { LicenseShortName: { value: license }, Artist: { value: "Biri" } },
    }],
  });
  let busy = true;
  globalThis.fetch = async (u) => {
    const url = new URL(String(u));
    if (url.hostname !== "commons.wikimedia.org") return new Response("{}", { status: 503 });
    if (url.searchParams.get("generator") === "search") {
      return Response.json(busy ? { error: { code: "cirrussearch-too-busy-error" } } : { query: { pages: { 1: file("File:Aranan.jpg") } } });
    }
    return Response.json({ query: { pages: {
      1: file("File:Deneme bitkisi dal.jpg"), 2: file("File:Pul 1998.jpg"),
      3: file("File:Deneme bitkisi çizim.svg"), 4: file("File:Deneme bitkisi ticari.jpg", "CC BY-NC 4.0"),
    } } });
  };
  try {
    const get = () => plant(new Request("https://x/api/plant?latin=Deneme%20bitkisi"));
    let r = await get();
    assert.deepEqual((await r.json()).photos.map((p) => decodeURIComponent(p.page)), ["https://commons.wikimedia.org/wiki/File:Deneme bitkisi dal.jpg"]);
    assert.match(r.headers.get("cache-control"), /s-maxage=600\b/);
    busy = false;
    r = await get();
    assert.equal((await r.json()).photos.length, 1);
    assert.match(r.headers.get("cache-control"), /s-maxage=604800/);
  } finally { globalThis.fetch = real; }
});
