import { defineConfig, devices } from '@playwright/test';
import { env } from './Utils/environment';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  // reporter: [
  //   ['html', { outputFolder: 'playwright-report', open: 'never' }],
  //   ['list'],
  // ],
  reporter: [
  ['list'],
  ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ['allure-playwright', { outputFolder: 'allure-results' }],
],
  outputDir: 'test-results/',
  expect: {
    timeout: 10000,
  },
  use: {
    baseURL: env.BASE_URL,
    actionTimeout: 10000,
    navigationTimeout: 15000,
    viewport: { width: 1280, height: 720 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    //screenshot: 'on',
    video: 'retain-on-failure',
    ignoreHTTPSErrors: true,
    acceptDownloads: true,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
