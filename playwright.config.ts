import "dotenv/config"; // load variables from .env into process.env
import { defineConfig, devices } from "@playwright/test";
import { AUTH_FILE } from "./test-data/auth";

export default defineConfig({
  testDir: "./tests",
  /* Run tests in files in parallel */
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: "https://conduit.bondaracademy.com",
    trace: "retain-on-failure",
  },

  /* Configure projects for major browsers */
  projects: [
    // 1. Runs first: signs in via API and saves the session to AUTH_FILE
    {
      name: "setup",
      testMatch: /.*\.setup\.ts/,
    },
    // 2. Real tests: start already signed in
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        storageState: AUTH_FILE,
      },
      dependencies: ["setup"],
    },
  ],
});
