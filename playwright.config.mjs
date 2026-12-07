// Tarayıcı testleri: npm run e2e  (ilk kez: npx playwright install chromium)
// Yerel sunucu (scripts/dev.mjs) ayrı bir portta açılır; canlı siteye ya da gerçek kullanıcı verisine dokunulmaz.
import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
export default defineConfig({
  testDir: "e2e",
  timeout: 30_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: "tr-TR",
    timezoneId: "Europe/Istanbul",
    serviceWorkers: "block", // önbellek testleri etkilemesin
    trace: "retain-on-failure",
  },
  projects: [
    // PW_CHANNEL=chrome: Playwright'ın Chromium'u yerine bilgisayardaki Chrome ile çalıştırır
    { name: "masaüstü", use: { ...devices["Desktop Chrome"], channel: process.env.PW_CHANNEL }, testIgnore: /mobil\.spec/ },
    { name: "telefon", use: { ...devices["Pixel 7"], channel: process.env.PW_CHANNEL }, testMatch: /mobil\.spec/ },
  ],
  webServer: {
    command: "node scripts/dev.mjs",
    env: { PORT: String(PORT) },
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
