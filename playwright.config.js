import { defineConfig, devices } from '@playwright/test';
import { config } from './src/config/config';

export default defineConfig({
  testDir: './src/tests',
  retries: 1,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report' }],
    ['allure-playwright']
  ],

  use: {
    baseURL: config.uiBaseUrl,
    timeout: config.timeout,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
  },

  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'Chrome',
      use: { channel: 'chrome' }
    },
    {
      name: 'Firefox',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'WebKit',
      use: { ...devices['Desktop Safari'] }
    }
  ]
});
