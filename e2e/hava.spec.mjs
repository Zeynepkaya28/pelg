import { test, expect } from "./fixtures.mjs";

const my = (ids) => JSON.stringify(ids.map((id) => ({ id, ci: 0, every: 7, last: Date.now(), added: Date.now() })));
const iso = (n) => { const d = new Date(Date.now() - 7 * 36e5 + n * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

test("don uyarısı: şehir seçilir, korunacak bitki çıkar, içeri alınca susar", async ({ page }) => {
  await page.addInitScript((v) => { if (!localStorage.getItem("sera.bitkilerim.v1")) localStorage.setItem("sera.bitkilerim.v1", v); }, my(["limon", "gul"]));
  let asked = "";
  await page.route(/\/api\/weather/, (r) => { asked = new URL(r.request().url()).search; return r.fulfill({ json: { nights: [{ d: iso(0), min: 4 }, { d: iso(1), min: -3 }], days: [] } }); });
  await page.goto("/#bitkilerim");
  await expect(page.getByText("Şehrini seç; gece soğuyacaksa")).toBeVisible();
  expect(asked).toBe("");
  await page.getByLabel("Hava tahmini için şehir").selectOption({ label: "Şanlıurfa" });
  const alert = page.locator(".alert.cold");
  await expect(alert.locator("li")).toHaveCount(1);
  await expect(alert).toContainText("Limon ağacı Yarın gece −3 °C.");
  expect(asked).toBe("?city=sanliurfa");
  await alert.getByRole("button", { name: "Limon ağacı: içeri aldım" }).click();
  await expect(page.getByText("tehlike görünmüyor")).toBeVisible();
  await page.reload();
  await expect(page.getByText("tehlike görünmüyor")).toBeVisible(); // seçim ve durum kalıcı
  await page.getByRole("button", { name: "Dışarı çıkardım" }).click();
  await expect(alert).toBeVisible();
});

test("don uyarısı: servis yokken liste çalışmaya devam eder", async ({ page }) => {
  await page.addInitScript((v) => { localStorage.setItem("sera.bitkilerim.v1", v); localStorage.setItem("sera.sehir.v1", "ankara"); }, my(["limon"]));
  await page.goto("/#bitkilerim");
  await expect(page.getByText("Hava tahmini şu an alınamadı")).toBeVisible();
  await expect(page.getByRole("button", { name: "Suladım" })).toBeVisible();
});

test("özel gün rehberi: çiçekçilerden açılır, gün seçilir, bitkiye ve vitrine gidilir", async ({ page }) => {
  await page.goto("/#pazar");
  await page.locator("#occlink").click();
  await expect(page).toHaveTitle(/^Özel gün rehberi/);
  await page.getByRole("button", { name: "Başsağlığı" }).click();
  await expect(page.getByRole("link", { name: "Zambak" })).toBeVisible();
  await page.locator("#occchips input").check();
  await expect(page.getByRole("link", { name: "Zambak" })).toHaveCount(0); // kediler için zehirli
  await expect(page.getByRole("link", { name: "Orkide" })).toBeVisible();
  await page.getByRole("button", { name: "Orkide: çiçekçilerde ara" }).click();
  await expect(page.locator("#mq")).toHaveValue("Orkide");
  await page.goBack();
  await page.getByRole("button", { name: "Sevgililer Günü" }).click();
  await page.getByRole("link", { name: "Gül", exact: true }).click();
  await expect(page).toHaveURL(/\/bitki\/gul/);
});
