import { defineConfig, devices } from '@playwright/test'

const live = process.env.AML_TEST_STORE === '1'
const port = live ? 5173 : 4175
const baseURL = 'http://127.0.0.1:' + port
export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: live ? '**/live.spec.ts' : '**/app.spec.ts',
  timeout: live ? 90_000 : 35_000,
  expect: { timeout: live ? 20_000 : 8_000 },
  fullyParallel: !live,
  workers: live ? 1 : 3,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], baseURL, locale: 'en-US', colorScheme: 'light' },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port ' + port + ' --strictPort' + (live ? '' : ' --bypass-lock'),
    url: baseURL,
    reuseExistingServer: live,
    env: live ? {} : { VITE_REVENUECAT_TEST_API_KEY: '', AML_OFFLINE: '1' },
  },
})
