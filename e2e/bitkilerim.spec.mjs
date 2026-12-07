import { test, expect } from "./fixtures.mjs";

test("Bitkilerim: ekle, aralığı değiştir, sula, çıkar", async ({ page }) => {
  await page.goto("/bitki/lale");
  await page.getByRole("button", { name: "Bitkilerime ekle" }).click();
  await expect(page.getByRole("button", { name: /Bitkilerimde ✓/ })).toBeVisible();

  await page.goto("/#bitkilerim");
  const item = page.locator("li").filter({ hasText: /lale/i }).filter({ has: page.getByRole("button", { name: "Suladım" }) });
  await expect(item).toHaveCount(1);

  await item.getByRole("combobox").selectOption("3");
  await item.getByRole("button", { name: "Suladım" }).click();
  await expect(item).toContainText("3 gün sonra");

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("sera.bitkilerim.v1")));
  expect(saved).toHaveLength(1);
  expect(saved[0]).toMatchObject({ id: "lale", every: 3 });

  // sulama günlüğe de yazılır
  await item.getByRole("button", { name: /Günlük/ }).click();
  await expect(page.getByRole("dialog")).toContainText("1 kez sulandı");
  await page.keyboard.press("Escape");

  page.once("dialog", (d) => d.accept());
  await item.getByRole("button", { name: "Çıkar" }).click();
  await expect(item).toHaveCount(0);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("sera.bitkilerim.v1")))).toEqual([]);
});

test("Bitkilerim: bildirim izni engelliyse açıklama gösterilir, düğme gösterilmez", async ({ page, context }) => {
  await context.clearPermissions();
  await page.addInitScript(() => {
    localStorage.setItem("sera.bitkilerim.v1", JSON.stringify([{ id: "gul", ci: 0, every: 7, last: Date.now(), added: Date.now() }]));
    Object.defineProperty(Notification, "permission", { get: () => "denied" });
  });
  await page.goto("/#bitkilerim");
  await expect(page.getByText(/Bildirimler bu tarayıcıda engellenmiş/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Sulama bildirimlerini aç" })).toHaveCount(0);
});

test("Bitkilerim: izin sorulmamışsa 'bildirimleri aç' düğmesi görünür", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("sera.bitkilerim.v1", JSON.stringify([{ id: "gul", ci: 0, every: 7, last: Date.now(), added: Date.now() }]));
    Object.defineProperty(Notification, "permission", { get: () => "default" });
  });
  await page.goto("/#bitkilerim");
  await expect(page.getByRole("button", { name: "Sulama bildirimlerini aç" })).toBeVisible();
});
