# AI Mastery Lab

**A subscription learning platform with RevenueCat Test Store checkout, product analytics, A/B testing, and revenue forecasting.**

[![React](https://img.shields.io/badge/React-Frontend-12344d?logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![RevenueCat](https://img.shields.io/badge/RevenueCat-Test%20Store-E95F65)](https://www.revenuecat.com/docs/test-and-launch/sandbox/test-store)
[![Playwright](https://img.shields.io/badge/Playwright-Browser%20QA-28754E)](TEST_REPORT.md)

AI Mastery Lab gives learners six short modules in AI and analytics, with quizzes and progress tracking. A separate **Product demo** workspace shows how a product team can configure subscription plans, troubleshoot access, and evaluate changes to a paywall. Test Store purchases use the RevenueCat Web SDK and generate sandbox records without collecting payment.

![AI Mastery Lab dashboard with course progress and the Learner and Product demo workspace switch](output/playwright/01-dashboard.png)

## Demo evidence

- **Subscription lifecycle** — configured Monthly and Annual packages under a shared Pro entitlement. Verified checkout, customer identity recovery, and a natural monthly expiry. [SDK checkout](output/playwright/12-test-store-checkout.png) · [Active entitlement](output/playwright/13-verified-entitlement.png) · [Expired entitlement](output/playwright/16-expired-entitlement.png)
- **Product experimentation** — tested a RevenueCat offering override on one demo identity and built an A/B testing lab, a synthetic MRR, churn and LTV dashboard, and a cohort revenue forecast. [A/B testing lab](output/playwright/07-experiment.png) · [Variant checkout](output/playwright/15-isolated-variant.png) · [Forecast](output/playwright/08-forecast.png)

[Product case study](PRODUCT_CASE_STUDY.md) · [Test report](TEST_REPORT.md)

## Run locally on macOS

Use Node.js 22.12 or later with npm.

```bash
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

Open [the learning dashboard](http://127.0.0.1:5173/). The Learner workspace contains the dashboard, courses, and My plan. Choose **Product demo** in the sidebar for the RevenueCat workspace, analytics, A/B testing, forecasting, and checkout preview. On mobile, open the navigation menu first. The workspace switch organizes the portfolio demo and preserves the current learning progress and Test Store identity.

To enable checkout, copy `.env.example` to `.env.local` if the local file does not exist. Set `VITE_REVENUECAT_TEST_API_KEY` to the project's public `test_…` key and restart Vite. The [Test Store setup guide](REVENUECAT_SETUP.md) covers recreating the catalog.

## Product tour

| Screen | What to demonstrate |
| --- | --- |
| Dashboard and course library | Six modules, 24 lessons (12 interactive free lessons with mini-labs, 4-role prompt switchers, and technical deep-dives), 30 quiz questions, a free client-brief workshop, four Pro exercises, instant feedback, and per-identity learning progress |
| My plan / Checkout preview | Free, Pro Monthly, and Pro Annual. Live catalog prices, sandbox checkout, renewal and access status |
| Business intelligence | Synthetic KPIs and date/channel filters. Switch to RevenueCat Test Data for the current customer's sandbox records |
| A/B testing lab | Monthly and annual previews, proportion tests, confidence intervals, power, and revenue impact. Includes an isolated RevenueCat variant delivery demo |
| Revenue simulator | 12-, 24-, and 36-month projections with separate annual renewal cohorts and normalized revenue |
| RevenueCat Product Demo | Catalog walkthrough, customer inspection, identity switching, troubleshooting, and three case studies |

Try a new demo identity, cancel a checkout, select the failed purchase outcome, then run a valid one. Open a Pro module and inspect the customer from the Product Demo. Switch to a fresh identity to see access lock, then re-enter the original ID to recover it. Copy the ID before switching if you want to reuse that exact demo customer.

## Architecture

```mermaid
flowchart LR
  Learner[Demo browser identity] --> React[React and Vite app]
  React --> SDK[RevenueCat Web SDK]
  SDK --> Offering[Current offering and localized catalog prices]
  SDK --> Checkout[Test Store checkout and sandbox transaction]
  Checkout --> Info[RevenueCat CustomerInfo]
  Info --> Gate[Active Test Store premium entitlement]
  Gate --> Content[Pro module interface]
  React --> Local[Local learning progress and theme]
  React --> Models[Synthetic analytics and statistical models]
```

React Router routes the workspace. `src/billing.tsx` wraps the official Web SDK and serializes checkout, status refresh, and identity changes. `src/curriculum.ts` defines lessons and quizzes. `src/models.ts` implements pure calculations used by the dashboards. Tailwind CSS supplies the base layer, with application styles in `src/styles.css`. Recharts renders the time-series charts. Browser storage holds the demo ID, learning progress, and theme.

The demo provides client-side access control for bundled teaching material. A production application needs authenticated server-side authorization before it serves paid content. Publicly hosted sandbox previews should use a dedicated, disposable Test Store project with synthetic customer identities. The Vite configuration allowlists the RevenueCat settings and includes the SDK key only when it has the Test Store prefix.

## Verification

```bash
npm run build
npm test
npx playwright install chromium
npm run test:e2e
AML_TEST_STORE=1 AML_HOSTED_PAYWALL=1 npm run test:e2e
```

The default Playwright run disables the SDK key. The opt-in Test Store suite requires the named sandbox catalog and creates test transactions. Set `AML_HOSTED_PAYWALL=1` when the sandbox hosted paywall is published and enabled in the app. To include the isolated variant test, supply `AML_OVERRIDE_APP_USER_ID` for the override described in the setup guide. [Test report](TEST_REPORT.md)

## Screenshots

[Dashboard](output/playwright/01-dashboard.png) · [Course library](output/playwright/02-library.png) · [Quiz](output/playwright/03-quiz.png) · [Plans](output/playwright/04-plans.png) · [Analytics](output/playwright/05-analytics.png) · [Experiment](output/playwright/07-experiment.png) · [Forecast](output/playwright/08-forecast.png) · [Product demo](output/playwright/09-product-demo.png) · [Mobile](output/playwright/10-mobile.png) · [Mobile workspace switch](output/playwright/17-mobile-workspace-switch.png) · [Dark mode](output/playwright/11-dark.png) · [SDK checkout](output/playwright/12-test-store-checkout.png) · [Verified entitlement](output/playwright/13-verified-entitlement.png) · [Hosted paywall](output/playwright/14-hosted-paywall.png) · [Variant checkout](output/playwright/15-isolated-variant.png) · [Expired entitlement](output/playwright/16-expired-entitlement.png)

## Publish a sandbox preview on Vercel

1. Fork or import this repository in Vercel. Select **Vite**, use `npm run build`, and set the output directory to `dist`. Set Node.js 22 or 24.
2. Optionally set the public Test Store SDK key and entitlement ID for Preview. Enable the dashboard paywall flag only for a validated paywall.
3. Deploy the preview. Open the root and a deep link such as `/learn/ai-fundamentals` directly. The included `vercel.json` sends SPA routes to the app shell.
4. Confirm the Test Mode indicator, localized package prices, and the sandbox checkout. A preview without a Test Store key still supports free learning and the educational labs.

[Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas) · [RevenueCat Web SDK](https://www.revenuecat.com/docs/web/web-billing/web-sdk)

## Portfolio material

- [RevenueCat setup](REVENUECAT_SETUP.md)
- [Product case study](PRODUCT_CASE_STUDY.md)
- [Technical Q&A and demo script](INTERVIEW_PREPARATION.md)
- [Οδηγός εκμάθησης στα ελληνικά](LEARNING_GUIDE_GR.md)
- [Test report](TEST_REPORT.md)

## Author

**Dimitrios Gousopoulos, PhD** · AI Education | Quantitative Research | Product Analytics. This is an independent portfolio project. [Professional website](https://dimgouso.github.io/)
