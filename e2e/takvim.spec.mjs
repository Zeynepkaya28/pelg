import { readFile } from "node:fs/promises";
import { test, expect } from "./fixtures.mjs";

test("mevsim takvimi: mevsim ve yer seçilir, bitkiye gidilir", async ({ page }) => {
  await page.goto("/#bitkiler");
  await expect(page).toHaveTitle(/^Bütün bitkiler/);
  await page.goto("/bitki/gul");
  await page.goto("/#takvim"); // doğrudan açılışta da başlık bölümün
  await expect(page).toHaveTitle(/bahçe takvimi/);
  await page.getByRole("button", { name: "Sonbahar" }).click();
  await expect(page.getByRole("button", { name: "Sonbahar" })).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveTitle(/^Sonbahar bahçe takvimi/);
  const ek = page.getByRole("region", { name: /Ek ve dik/ });
  await ek.getByRole("button", { name: /bitki daha göster/ }).click();
  await expect(ek.getByRole("button", { name: /bitki daha göster/ })).toHaveCount(0);
  await ek.getByRole("link", { name: "Lale", exact: true }).click();
  await expect(page).toHaveURL(/\/bitki\/lale$/);
  await expect(page).toHaveTitle(/Lale bakımı/);
  await page.goBack();
  await expect(page.getByRole("region", { name: /Ek ve dik/ })).toBeVisible();
});

test("mevsim takvimi: yalnızca bitkilerim", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("sera.bitkilerim.v1", JSON.stringify([{ id: "lale", ci: 0, every: 7, last: Date.now(), added: Date.now() }])));
  await page.goto("/#takvim");
  await page.getByRole("button", { name: "Sonbahar" }).click();
  await page.getByLabel("Yalnızca bitkilerim").check();
  await expect(page.locator("#calcount")).toHaveText("1 bitki için iş var");
  await expect(page.locator(".cal-list a")).toHaveText(["Lale"]);
});

test("tüm bitkiler: arama, yer, sıralama ve temizleme", async ({ page }) => {
  await page.goto("/#bitkiler");
  const q = page.getByRole("searchbox", { name: "Listede ara" });
  await q.fill("citrus");
  await expect(page.locator(".pcard b")).toHaveText(["Ağaç kavunu", "Bergamot", "Greyfurt ağacı", "Kamkat", "Limon ağacı", "Mandalina ağacı", "Misket limonu", "Portakal ağacı", "Turunç"]);
  await expect(q).toBeFocused();
  await q.fill("yokboylebirsey");
  await expect(page.getByText("Bu seçime uyan bitki yok")).toBeVisible();
  await page.getByRole("button", { name: "Aramayı ve süzgeçleri temizle" }).click();
  await expect(q).toHaveValue("");
  const total = async () => parseInt(await page.locator("#bcount").textContent(), 10);
  const all = await total();
  await page.getByLabel("Nerede yetişecek").selectOption("balkon");
  expect(await total()).toBeLessThan(all);
  await page.getByLabel("Nerede yetişecek").selectOption("");
  await page.getByLabel("Sırala", { exact: true }).and(page.locator("#bsort")).selectOption("new");
  await expect(page.locator(".pcard b").first()).toHaveText("Su oku");
});

test("tüm bitkiler: koleksiyon değişince eski süzgeç kalmaz, boş seçenek kapalıdır", async ({ page }) => {
  await page.goto("/#bitkiler");
  const light = page.getByRole("group", { name: "Işık" });
  await light.getByRole("button", { name: "Bol güneş" }).click();
  await expect(light.getByRole("button", { name: "Bol güneş" })).toBeFocused();
  await page.locator("#colls").getByRole("link", { name: "Az ışıkta yaşayanlar" }).click();
  await expect(page.locator(".pcard").first()).toBeVisible();
  await expect(light.getByRole("button", { name: "Hepsi" })).toHaveAttribute("aria-pressed", "true");
  await expect(light.getByRole("button", { name: "Bol güneş" })).toBeDisabled();
  await page.locator("#colls").getByRole("link", { name: "Soğanlı çiçekler" }).click();
  await page.getByRole("searchbox", { name: "Listede ara" }).fill("dalya");
  await expect(page.locator(".pcard b").first()).toHaveText("Yıldız çiçeği");
  await page.getByRole("button", { name: "Süzgeçleri temizle" }).click();
  await expect(page.getByRole("searchbox", { name: "Listede ara" })).toHaveValue("");
});

test("tüm bitkiler: liste kaydırdıkça tamamlanır", async ({ page }) => {
  await page.goto("/koleksiyon/agaclar");
  const total = parseInt(await page.locator("#bcount").textContent(), 10);
  expect(await page.locator(".pcard").count()).toBeLessThan(total);
  await expect(async () => {
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    expect(await page.locator(".pcard").count()).toBe(total);
  }).toPass();
  await expect(page.getByRole("button", { name: "Daha fazla göster" })).toHaveCount(0);
});

test("yedek: indir, veriyi sil, geri yükle; ikinci yükleme çoğaltmaz", async ({ page }) => {
  await page.goto("/bitki/lale");
  await page.getByRole("button", { name: "Bitkilerime ekle" }).click();
  await page.goto("/#bitkilerim");
  await page.getByRole("button", { name: "Günlük" }).click();
  const dlg = page.getByRole("dialog");
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
  await dlg.getByLabel("Not", { exact: true }).fill("İlk filiz <b>çıktı</b>");
  await dlg.getByLabel(/Fotoğraf/).setInputFiles({ name: "a.png", mimeType: "image/png", buffer: png });
  await dlg.getByRole("button", { name: "Günlüğe ekle" }).click();
  await expect(dlg.locator(".jlist li")).toHaveCount(1);
  await page.keyboard.press("Escape");

  const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Yedek indir" }).click()]);
  expect(dl.suggestedFilename()).toMatch(/^sera-defteri-yedek-\d{4}-\d\d-\d\d\.json$/);
  const buffer = await readFile(await dl.path());
  await expect(page.getByText("Yedek indirildi: 1 bitki, 1 günlük kaydı.")).toBeVisible();

  page.once("dialog", (d) => d.accept());
  await page.getByRole("button", { name: "Çıkar" }).click();
  await expect(page.getByText("Henüz bitki eklemedin")).toBeVisible();

  const file = { name: "yedek.json", mimeType: "application/json", buffer };
  await page.locator("#bkfile").setInputFiles(file);
  await expect(page.getByText("Yedek yüklendi: 1 bitki ve 1 günlük kaydı eklendi.")).toBeVisible();
  await page.locator("#bkfile").setInputFiles(file);
  await expect(page.getByText(/eklenecek yeni kayıt yok/)).toBeVisible();
  await page.getByRole("button", { name: "Günlük (1)" }).click();
  await expect(dlg.getByText("İlk filiz <b>çıktı</b>")).toBeVisible(); // düz metin olarak
  await expect(dlg.locator(".jlist img")).toHaveCount(1);
});

test("yedek: bozuk ve kötü niyetli dosyalar reddedilir ya da ayıklanır", async ({ page }) => {
  await page.goto("/#bitkilerim");
  const load = (o) => page.locator("#bkfile").setInputFiles({ name: "x.json", mimeType: "application/json", buffer: Buffer.from(typeof o === "string" ? o : JSON.stringify(o)) });
  await load("{bozuk");
  await expect(page.getByText("Dosya okunamadı")).toBeVisible();
  await load({ app: "baska", v: 1, plants: [] });
  await expect(page.getByText("Bu dosya bir Sera Defteri yedeği değil.")).toBeVisible();
  const t = Date.now() - 1000;
  await load({ app: "sera-defteri", v: 1,
    plants: [{ id: "gul", every: 999, last: "x", ci: 50 }, { id: "gul" }, { id: "constructor" }, { id: "yok" }, null],
    journal: [{ plant: "gul", t, kind: "note", text: "tamam", photo: "data:image/svg+xml;base64,PHN2Zz4=" }, { plant: "gul", t, kind: "toString" }, { plant: "yok", t, kind: "note" }, null] });
  await expect(page.getByText("Yedek yüklendi: 1 bitki ve 1 günlük kaydı eklendi.")).toBeVisible();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("sera.bitkilerim.v1")));
  expect(saved.map((x) => x.id)).toEqual(["gul"]);
  expect([2, 3, 4, 5, 7, 10, 14, 21]).toContain(saved[0].every);
});
