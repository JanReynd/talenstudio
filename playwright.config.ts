import { defineConfig } from '@playwright/test';

const address = 'http://localhost:4173/';

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: address, locale: 'nl-BE', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    url: address,
    reuseExistingServer: false,
  },
});
