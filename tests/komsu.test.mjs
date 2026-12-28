// Birlikte dikim: kurallar gerçek bitki verisiyle denenir.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const src = readFileSync(new URL("../app.js", import.meta.url), "utf8").replace(/\r/g, "");
const cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); assert.ok(i >= 0 && j > i, `${a} bulunamadı`); return src.slice(i, j); };
const ctx = {};
vm.runInNewContext(`${cut("const FLOWERS = [", "const seasonOf")}
${cut("const PLACES={", "};")}};
${cut("const COLD={", "const COLD_BY_ID")}${cut("const COLD_BY_ID", "\n")}
const petMode=false, isPetSafe=()=>true;
${cut("/* komsu-basla */", "/* komsu-bitir */")}
this.F=FLOWERS; this.P=PLACES; this.G=NEIGHBOR_GOOD; this.B=NEIGHBOR_BAD; this.ids=kgIds; this.rules=neighborRules; this.same=sameNeeds;`, ctx);
const all = new Set(ctx.F.map((f) => f.id));
const of = (rules, id) => [...ctx.rules(rules, id)].map((x) => x.id);

test("komşu: kurallardaki her bitki rehberde var", () => {
  for (const [a, b] of [...ctx.G, ...ctx.B]) for (const id of [...ctx.ids(a), ...(b ? ctx.ids(b) : [])]) assert.ok(all.has(id), id);
});

test("komşu: iki yönlü, kendini önermez, hem iyi hem kötü olamaz", () => {
  for (const id of all) {
    const good = of(ctx.G, id), bad = of(ctx.B, id);
    assert.ok(!good.includes(id) && !bad.includes(id), id);
    for (const x of good) { assert.ok(!bad.includes(x), `${id} + ${x}`); assert.ok(of(ctx.G, x).includes(id), `${x} -> ${id}`); }
    for (const x of bad) assert.ok(of(ctx.B, x).includes(id), `${x} -> ${id}`);
  }
});

test("komşu: bilinen eşler", () => {
  assert.ok(of(ctx.G, "domates").includes("feslegen"));
  assert.ok(of(ctx.B, "domates").includes("patates"));
  assert.ok(of(ctx.B, "armut").includes("ardic"));
});

test("komşu: aynı koşul önerileri ışık, su ve yerde uyuşur", () => {
  let filled = 0;
  for (const f of ctx.F) {
    const s = [...ctx.same(f, 6)]; if (s.length) filled++;
    const bad = of(ctx.B, f.id);
    for (const x of s) {
      assert.ok(x.id !== f.id && !bad.includes(x.id), `${f.id} + ${x.id}`);
      assert.equal(x.care.light[0], f.care.light[0]); assert.equal(x.care.water[0], f.care.water[0]);
      assert.ok(ctx.P[x.id].some((p) => p !== "hediye" && ctx.P[f.id].includes(p)), `${f.id} + ${x.id}`);
    }
  }
  assert.ok(filled > ctx.F.length * 0.85, `yalnızca ${filled} bitkide öneri var`);
});
