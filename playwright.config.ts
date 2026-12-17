import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:4173", trace: "off" },
  projects: [
    { name: "movil", use: { ...devices["Pixel 5"], viewport: { width: 360, height: 780 } } },
  ],
  webServer: {
    command: "npx tsx scripts/serve-out.ts 4173",
    url: "http://localhost:4173",
    reuseExistingServer: true,
  },
});
