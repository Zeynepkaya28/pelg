// Ortak düzen: her test temiz bir tarayıcı profiliyle başlar; sayfa hatası (yakalanmamış istisna) testi düşürür.
// Testler dış ağa bağlı değildir: başka alan adlarına giden istekler (yazı tipi, CDN, Supabase, fotoğraflar) kesilir,
// dış servislere giden uçlarımız "servis yok" döner. Böylece hem hızlı ve kararlı çalışır hem de
// sitenin bu servisler yokken de bozulmadan açıldığı denetlenmiş olur.
import { test as base, expect } from "@playwright/test";

const EXTERNAL_API = /\/api\/(plant|info|lookup|care|stock|ai|identify|geocode|weather)(\?|$)/;

export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const origin = new URL(baseURL).origin;
    await page.route((url) => url.origin !== origin, (route) => route.abort("blockedbyclient"));
    await page.route(EXTERNAL_API, (route) =>
      route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ error: "unavailable" }) }));
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await use(page);
    expect(errors, "sayfada yakalanmamış JavaScript hatası").toEqual([]);
  },
});
export { expect };
