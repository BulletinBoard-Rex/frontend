import { defineConfig, devices } from '@playwright/test'

// Tests run against the real backend + MariaDB (no mocks, no per-test
// reset endpoint), so execution is kept strictly sequential: every test
// creates its own uniquely-titled bulletin(s) and relies on them being
// the most recently created rows at the moment it asserts on them.
export default defineConfig({
  testDir: './vanilla/tests',
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:5174',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
