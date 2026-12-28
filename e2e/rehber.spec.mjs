import { test, expect } from "./fixtures.mjs";

test("ana sayfa açılır, güvenlik başlıkları yerinde", async ({ page }) => {
  const res = await page.goto("/");
  await expect(page).toHaveTitle("Sera Defteri");
  await expect(page.getByRole("heading", { level: 1, name: "Hangi bitkiyle ilgileniyorsun?" })).toBeVisible();
  const csp = res.headers()["content-security-policy"] || "";
  const scriptSrc = csp.split(";").find((d) => d.trim().startsWith("script-src")) || "";
  expect(scriptSrc).not.toContain("unsafe-inline");
  expect(res.headers()["x-content-type-options"]).toBe("nosniff");
});

test("arama: yazınca öneri çıkar, Enter bitkiyi açar", async ({ page }) => {
  await page.goto("/");
  const q = page.getByRole("combobox", { name: "Bitki ara" });
  await q.fill("lal");
  await expect(page.getByRole("option").first()).toContainText("Lale");
  await q.press("Enter");
  await expect(page.getByRole("heading", { name: "Lale", exact: true })).toBeVisible();
  await expect(page).toHaveURL(/\/bitki\/lale/);
});

test("bitki sayfası: sunucuda üretilen başlık ve yapılandırılmış veri", async ({ page }) => {
  await page.goto("/bitki/gul");
  await expect(page).toHaveTitle(/Gül bakımı/);
  await expect(page.getByRole("heading", { name: "Gül", exact: true })).toBeVisible();
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = ld.map((t) => JSON.parse(t)["@type"]);
  expect(types).toEqual(["Article", "BreadcrumbList"]);
});

test("bilinmeyen adres 404", async ({ page }) => {
  const res = await page.goto("/yok-boyle-bir-sayfa");
  expect(res.status()).toBe(404);
});

test("tema düğmesi: sistem → karanlık → aydınlık → sistem, seçim korunur", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" }); // sistem aydınlıkken ilk tık sistemin tersi: karanlık
  await page.goto("/");
  const html = page.locator("html");
  const btn = page.locator("#themebtn");
  await expect(html).not.toHaveAttribute("data-theme"); // sistem ayarı: öznitelik yok
  const seen = [];
  for (let i = 0; i < 3; i++) { await btn.click(); seen.push(await html.getAttribute("data-theme")); }
  expect(seen).toEqual(["dark", "light", null]);
  await btn.click(); // karanlık
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.goto("/", { waitUntil: "domcontentloaded" }); // yeniden açınca seçim korunmalı
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(btn).toHaveAttribute("aria-label", /karanlık/);
});

test("karşılaştırma bağlantısı iki bitkiyi yan yana açar", async ({ page }) => {
  await page.goto("/#karsilastir=lale,gul");
  const dlg = page.getByRole("dialog");
  await expect(dlg).toBeVisible();
  await expect(dlg).toContainText("Lale");
  await expect(dlg).toContainText("Gül");
});

test("aydınlatma metni sulama bildirimlerini anlatır", async ({ page }) => {
  await page.goto("/gizlilik");
  await expect(page.getByText("Sulama bildirimleri (isteğe bağlı)")).toBeVisible();
});

test("birlikte dikim: iyi ve kötü komşular, bağlantı ve evcil hayvan süzgeci", async ({ page }) => {
  await page.goto("/bitki/domates");
  const box = page.locator("#komsular");
  await expect(box.locator(".nb-good")).toContainText("Fesleğen");
  await expect(box.locator(".nb-bad")).toContainText("Patates");
  await page.locator("label.petchip input").first().check();
  await expect(box.locator(".nb-bad")).toContainText("Patates");
  await page.locator("label.petchip input").first().uncheck();
  await box.getByRole("link", { name: "Fesleğen" }).click();
  await expect(page).toHaveURL(/\/bitki\/feslegen/);
  await expect(page.locator("#komsular .nb-good")).toContainText("Domates");
  await page.goto("/#karsilastir=domates,patates");
  await expect(page.getByRole("dialog")).toContainText("Yan yana dikme.");
});
