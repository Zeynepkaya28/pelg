// Mevsim takvimi: app.js'teki sınıflandırma kuralları gerçek bitki verisiyle denenir.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const src = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); assert.ok(i >= 0 && j > i, `${a} bulunamadı`); return src.slice(i, j); };
const ctx = {};
vm.runInNewContext(`${cut("const FLOWERS = [", "const seasonOf")}\n${cut("/* takvim-basla */", "/* takvim-bitir */")}\nthis.F=FLOWERS; this.S=SEASONS; this.tasks=calendarTasks;`, ctx);
const ids = ctx.F.map((f) => f.id);
const has = (season, task, id) => (ctx.tasks(season, [id]).find((t) => t.k === task)?.items.length || 0) > 0;

test("takvim: her bitkinin dört mevsim notu var", () => {
  for (const id of ids) for (const s of ["ilkbahar", "yaz", "sonbahar", "kis"]) assert.ok(ctx.S[id]?.[s], `${id}/${s}`);
});

test("takvim: bilinen işler doğru başlıkta", () => {
  assert.ok(has("sonbahar", "ekim", "lale"));
  assert.ok(has("ilkbahar", "ekim", "domates"));
  assert.ok(has("sonbahar", "hasat", "zeytin"));
  assert.ok(has("kis", "budama", "elma"));
  assert.ok(has("ilkbahar", "saksi", "monstera"));
  assert.ok(has("kis", "koruma", "zambak"));
});

test("takvim: yapma diyen ya da başka anlama gelen cümleler iş sayılmaz", () => {
  assert.ok(!has("kis", "budama", "leylak"), "budama yapma");
  assert.ok(!has("kis", "budama", "japonkirazi"), "Budama yapma");
  assert.ok(!has("sonbahar", "gubre", "lavanta"), "Gübre verme");
  assert.ok(!has("sonbahar", "gubre", "monstera"), "gübreyi bırak");
  assert.ok(!has("sonbahar", "ekim", "zeytin"), "ekim–aralık bir ay adı");
  assert.ok(!has("sonbahar", "ekim", "yilbasikaktusu"), "Eylül–ekim bir ay adı");
  assert.ok(!has("yaz", "hasat", "zambak"), "soğan güç toplasın");
  for (const s of ["ilkbahar", "yaz", "sonbahar", "kis"]) for (const t of ctx.tasks(s, ids)) for (const i of t.items)
    assert.doesNotMatch(i.text, /budama yapma|gübre verme(\s|$)|gübre(leme)?yi (kes|bırak|azalt)/i, `${s}/${t.k}/${i.id}`);
});
