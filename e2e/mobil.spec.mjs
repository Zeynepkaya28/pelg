import { test, expect } from "./fixtures.mjs";

for (const path of ["/", "/bitki/orkide", "/#bitkilerim", "/#pazar", "/#bitkiler", "/#takvim", "/#ozel-gunler", "/koleksiyon/sukulentler", "/gizlilik"]) {
  test(`telefonda yatay taşma yok: ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("domcontentloaded");
    const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    expect(sw, "sayfa ekran genişliğinden geniş").toBeLessThanOrEqual(iw + 1);
  });
}
