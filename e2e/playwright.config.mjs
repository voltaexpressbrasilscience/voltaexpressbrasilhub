// Testes do Hub no navegador (C3, C8 e C11 do MVP). A rede externa fica cortada.
// Uso, dentro de e2e/: npm ci  →  npx --no-install playwright install chromium  →  npm test
// E2E_CHROMIUM=<caminho> usa um Chromium que já está no computador.
import { defineConfig, devices } from "@playwright/test";

const PORTA = 5512;
const launchOptions = process.env.E2E_CHROMIUM ? { executablePath: process.env.E2E_CHROMIUM } : {};

export default defineConfig({
  testDir: ".",
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0, // a 2ª tentativa só separa o instável do quebrado
  failOnFlakyTests: !!process.env.CI, // passar só na 2ª tentativa também reprova
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://localhost:${PORTA}`, trace: "retain-on-failure", launchOptions },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: { command: "node ../scripts/servir.mjs", env: { PORT: String(PORTA) }, url: `http://localhost:${PORTA}/`, reuseExistingServer: false },
});
