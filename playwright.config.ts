import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 15000,
  retries: 1,
  use: {
    baseURL: "http://localhost:4173",
    viewport: { width: 375, height: 667 },
    trace: "on-first-retry",
  },
  webServer: {
    command: "npx vite preview --port 4173",
    port: 4173,
    timeout: 10000,
    reuseExistingServer: true,
  },
});