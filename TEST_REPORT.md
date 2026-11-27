# AI Mastery Lab test report

Run on macOS in Chromium on 27 November 2026, Europe/Athens. RevenueCat Web SDK 1.79.0, Vite 8.4.0, and Playwright 1.65.1 were installed from the project lockfile.

## Automated checks

| Command | Result | Coverage |
| --- | --- | --- |
| `npm run build` | Passed | TypeScript validation and build of the Vite SPA |
| `npm test` | 17 passed | Curriculum and quiz scoring, synthetic KPI aggregation, hypothesis test and interval, power, revenue forecast, entitlement expiry and grace, and mocked checkout responses |
| `npm run test:e2e` | 8 passed | Free lesson and quiz persistence, missing key, Learner / Product demo workspace switching and preserved progress, mobile navigation and theme, analytics filters and empty state, scenario input, browser console checks, and accessibility in light, dark, and mobile views |
| `AML_TEST_STORE=1 AML_HOSTED_PAYWALL=1 npm run test:e2e` with `AML_OVERRIDE_APP_USER_ID` set | 4 passed | Live monthly and annual Test Store checkout, cancellation, failure, premium content and exercise, identity isolation, subscription recovery, hosted paywall purchase, and isolated native offering delivery |

The default browser suite runs with the SDK key disabled. The live suite talks to the real RevenueCat Test Store. It checks that actual subscription records contain Test Store transaction IDs and that active entitlements unlock content. A failed and cancelled purchase leave the fresh learner in the free experience.

Axe WCAG A/AA rules passed across the learning dashboard, course library, lesson, synthetic BI view, experiment lab, simulator, product demo, and plans. The test checks application browser errors. RevenueCat's intentionally failed checkout can log a store failure during live testing.

## Manual and integration evidence

- Created the two Test Store products, both standard packages in the current `default` offering, and the shared `premium` entitlement. Verified the SDK retrieves `$9.99` monthly and `$79.99` annual in an English (US) browser. Region-specific formatting comes from the SDK.
- Confirmed the monthly purchase under the customer's **Sandbox data** history in the RevenueCat Dashboard. The history showed the monthly product and current offering, and the entitlement card showed active Pro.
- Published the SDK-rendered sandbox paywall and completed its annual Test Store purchase. The in-app plans page also completed checkout through the SDK. Axe passed on the hosted paywall, and mobile dismissal worked with a named close control.
- Saved a native experiment draft comparing Annual and Monthly preselection while keeping copy, package order, and prices fixed. A one-customer offering override returned `demo_monthly_first` and the hosted paywall initiated the monthly SKU. A fresh identity continued to return `default`. The draft has no enrollment.
- Observed a monthly test subscription renew and then end naturally. The browser showed an inactive RevenueCat record and locked a Pro module after expiry.
- Blocked browser requests to RevenueCat and verified a recoverable error with checkout disabled. Restoring the connection and refreshing brought back current catalog prices and re-enabled checkout.
- Verified deep-link navigation and live price display against the built Vite preview. A build configured with a fake non-Test-Store key excluded the value from the browser assets.
- Inspected desktop and mobile screenshots, the Recharts time-series view, and checkout and entitlement evidence. An initial accessibility pass found contrast and accessible-label issues. Those passed on rerun.

## Screenshots

| Screen | Evidence |
| --- | --- |
| Dashboard and course library | [Dashboard](output/playwright/01-dashboard.png) · [Library](output/playwright/02-library.png) |
| Learning | [Quiz feedback](output/playwright/03-quiz.png) |
| Billing | [Plans](output/playwright/04-plans.png) · [Test Store outcome chooser](output/playwright/12-test-store-checkout.png) · [Hosted paywall](output/playwright/14-hosted-paywall.png) |
| Analytics | [Synthetic BI](output/playwright/05-analytics.png) · [RevenueCat Test Data](output/playwright/06-test-data.png) |
| Product labs | [A/B lab](output/playwright/07-experiment.png) · [Forecast](output/playwright/08-forecast.png) · [Native variant SKU](output/playwright/15-isolated-variant.png) |
| Demo | [Product walkthrough](output/playwright/09-product-demo.png) · [Verified entitlement](output/playwright/13-verified-entitlement.png) · [Expired entitlement](output/playwright/16-expired-entitlement.png) |
| Responsive and appearance | [Mobile](output/playwright/10-mobile.png) · [Workspace switch on mobile](output/playwright/17-mobile-workspace-switch.png) · [Dark](output/playwright/11-dark.png) |

Test evidence masks App User IDs and transaction IDs. Local Playwright run output and local environment values are ignored by Git.

## Tooling used

Installed the official RevenueCat AI Toolkit 2.6.0 and inspected its SDK, Test Store, entitlement, and experiment guidance. The MCP server was registered in Codex, and the official CLI was available via npx. CLI authentication was absent, so project changes used the signed-in RevenueCat Dashboard. SDK calls and browser tests verified the resulting integration.

## Remaining verification and known limits

- A full natural annual Test Store renewal and expiry cycle remains outside the browser suite. Grace-period behavior was covered by constructed SDK responses.
- The dashboard Test Data view reads customer-level subscription state from the SDK. Project-wide RevenueCat history and exports live in the dashboard and require project access. Business KPIs and sample experiment data are synthetic.
- Vite reports that the separately loaded RevenueCat SDK chunk exceeds the default 500 kB size advisory. The verified application build succeeds.
- A hosted Vercel preview, commercial billing, webhooks, account authentication, and server-side lesson authorization require their own release verification.
