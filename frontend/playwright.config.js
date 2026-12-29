import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  timeout: 35000,
  outputDir: "node_modules/.test-results",
  use: {
    actionTimeout: 6500,
    baseURL: "http://127.0.0.1:4173/portfolio/",
    contextOptions: { reducedMotion: "reduce" },
    viewport: { width: 1366, height: 768 },
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --strictPort",
    url: "http://127.0.0.1:4173/portfolio/",
    reuseExistingServer: true,
    env: { GITHUB_PAGES: "true" },
  },
});
