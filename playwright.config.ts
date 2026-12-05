import { defineConfig, devices } from '@playwright/test'

const baseURL = process.env.PRODUCT_CITY_TEST_URL || 'http://127.0.0.1:4173/'

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 45_000,
  use: {
    ...devices['Desktop Chrome'], viewport: {width:1440,height:900}, baseURL,
    channel: process.env.PRODUCT_CITY_BROWSER || 'chrome',
    launchOptions: { args:['--enable-unsafe-swiftshader'] },
  },
  webServer: process.env.PRODUCT_CITY_TEST_URL ? undefined : {
    command: 'pnpm dev --port 4173 --strictPort', url: baseURL, reuseExistingServer: true,
  },
})
