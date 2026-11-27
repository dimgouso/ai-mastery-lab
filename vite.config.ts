import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_REVENUECAT_')
  const configuredKey = env.VITE_REVENUECAT_TEST_API_KEY?.trim() ?? ''
  const publicKey = /^test_[a-zA-Z0-9_.-]+$/.test(configuredKey) ? configuredKey : ''
  const entitlement = env.VITE_REVENUECAT_ENTITLEMENT_ID?.trim() ?? ''
  return {
    plugins: [react(), tailwindcss()],
    cacheDir: process.env.AML_OFFLINE === '1' ? 'node_modules/.vite-offline' : undefined,
    // Explicitly allowlist the sandbox settings that may reach the browser.
    envPrefix: [],
    define: {
      'import.meta.env.VITE_REVENUECAT_TEST_API_KEY': JSON.stringify(publicKey),
      'import.meta.env.VITE_REVENUECAT_ENTITLEMENT_ID': JSON.stringify(/^[a-zA-Z0-9_.-]{1,40}$/.test(entitlement) ? entitlement : 'premium'),
      'import.meta.env.VITE_REVENUECAT_HOSTED_PAYWALL': JSON.stringify(env.VITE_REVENUECAT_HOSTED_PAYWALL === 'true' ? 'true' : 'false'),
    },
  }
})
