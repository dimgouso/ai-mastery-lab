# AI Mastery Lab

**An editorial AI learning studio with 12 interactive free lessons, animated visual explainers, RevenueCat Test Store subscriptions, product analytics, A/B testing, and revenue forecasting.**

[![React](https://img.shields.io/badge/React-Frontend-12344d?logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![RevenueCat](https://img.shields.io/badge/RevenueCat-Test%20Store-E95F65)](https://www.revenuecat.com/docs/test-and-launch/sandbox/test-store)
[![Playwright](https://img.shields.io/badge/Playwright-Browser%20QA-28754E)](TEST_REPORT.md)

AI Mastery Lab gives learners of every age and background six modules (24 lessons) across everyday AI literacy, prompt engineering, applied workflows, statistics, and product analytics. The two free foundational courses include **12 interactive lessons** with bespoke animated visual explainers, hands-on mini-labs, 4-role copy-paste prompt switchers (Everyday life, Work, Study, Small business), a 1-click Goal Matcher that personalises lesson prompts across pages, and a standalone **Client Reply Workshop** with exportable field notes. A separate **Product demo** workspace shows how a product team configures subscription plans, troubleshoots access, and evaluates paywall experiments using the RevenueCat Web SDK in Test Store sandbox mode.

![AI Mastery Lab editorial dashboard with magazine frontispiece, goal matcher, course library, and Learner / Product demo switch](output/playwright/01-dashboard.png)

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

Open [the learning dashboard](http://127.0.0.1:5173/). The Learner workspace contains the editorial dashboard, 1-click Goal Matcher, course library, free Client Reply Workshop, and My plan. Choose **Product demo** in the top navigation bar for the RevenueCat workspace, analytics, A/B testing, forecasting, and checkout preview. On mobile, open the navigation menu first. The workspace switch organizes the portfolio demo and preserves the current learning progress, chosen goal, and Test Store identity.

To enable checkout, copy `.env.example` to `.env.local` if the local file does not exist. Set `VITE_REVENUECAT_TEST_API_KEY` to the project's public `test_…` key and restart Vite. The [Test Store setup guide](REVENUECAT_SETUP.md) covers recreating the catalog.

## Product tour

| Screen | What to demonstrate |
| --- | --- |
| Dashboard and course library | Editorial Tactile layout (`Newsreader` + `Inter`), 1-click Goal Matcher with cross-page prompt personalisation, six modules, 24 lessons (12 interactive free lessons with animated explainers, mini-labs, and 4-role prompt switchers), 30 quiz questions, free Client Reply Workshop, four Pro exercises, and per-identity progress tracking |
| My plan / Checkout preview | Free, Pro Monthly, and Pro Annual with Best Value anchoring, live catalog prices, sandbox checkout, Free vs. Pro comparison table, objection-handling FAQ, and access status |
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

React Router routes the workspace. `src/billing.tsx` wraps the official Web SDK and serializes checkout, status refresh, and identity changes. `src/curriculum.ts` defines the 24 lessons and 30 quizzes, paired with `src/lesson-visuals.tsx` (12 interactive animated explainers and charts), `src/lesson-labs.tsx` (12 hands-on mini-labs and 4-role prompt switchers), `src/workshop.tsx` (free Client Reply Workshop), and `src/growth.tsx` (Goal Matcher personalisation, trust strip, comparison matrix, and FAQ). `src/models.ts` implements pure calculations used by the dashboards. Tailwind CSS supplies the base layer, with Editorial Tactile styles in `src/styles.css` (`Newsreader Variable` + `Inter Variable`). Recharts renders the time-series charts. Browser storage holds the demo ID, learning progress, chosen goal, and theme.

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
