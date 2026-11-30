# AI Mastery Lab

**An interactive AI University with 13 real-world modules (49 interactive lessons, guided step-by-step cards, mini-labs & 60s video walkthroughs) plus a full-stack RevenueCat Product Demo (Web SDK, Targeting, Customer Center, Web-to-App Identity, Webhooks & REST API v2).**

[![React](https://img.shields.io/badge/React-Frontend-12344d?logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![RevenueCat](https://img.shields.io/badge/RevenueCat-Test%20Store-E95F65)](https://www.revenuecat.com/docs/test-and-launch/sandbox/test-store)
[![Playwright](https://img.shields.io/badge/Playwright-Browser%20QA-28754E)](TEST_REPORT.md)

AI Mastery Lab gives learners of every age and background **13 modules (49 interactive lessons, 65 quiz questions)** spanning everyday AI fluency, prompting, no-code AI agents, everyday life & personal admin, privacy & scam defense, career & meetings, study & deep research, Excel/PDFs & office work, small-business marketing, generative AI workflows, statistics, product analytics, and business decision making. The **6 free courses (28 guided lessons)** include step-by-step Guided Cards (plus 1-click Full Page mode), interactive visual explainers, hands-on mini-labs, embedded 60-second vertical video walkthroughs, 4-role copy-paste prompt switchers, a 1-click Goal Matcher, and a standalone **Client Reply Workshop** with exportable field notes. Every one of the **7 Pro courses (21 lessons)** also includes interactive visual checks, applied scenario exercises, and custom 3D studio cover art.

A separate **Product demo** workspace demonstrates deep mastery of the RevenueCat platform: live `@revenuecat/purchases-js` Test Store checkout, live SDK health check & event console, 1-click customer identity recovery, **Targeting & Placements Rule Engine**, **Customer Center churn deflection**, **Web-to-App Identity & Transfer Behavior**, **REST API v2 Explorer**, webhook lifecycle simulation, support triage, BI analytics, A/B testing, and cohort revenue forecasting.

![AI Mastery Lab dashboard with Obsidian hero, 1-click Goal Matcher, and 13 interactive courses with custom 3D studio covers](output/playwright/01-dashboard.png)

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
| Dashboard and course library | High-contrast Obsidian & Electric Indigo design (`Manrope` + `Inter`), 1-click Goal Matcher with cross-page prompt personalisation, **13 modules (6 Free + 7 Pro)** with custom 3D studio covers, **49 interactive lessons** with Guided Step-by-Step Cards, animated visuals, mini-labs, embedded 60-second video walkthroughs, 4-role prompt switchers, 65 quiz questions, free Client Reply Workshop, and 7 applied Pro exercises |
| My plan / Checkout preview | Free, Pro Monthly, and Pro Annual with Best Value anchoring, live catalog prices, sandbox checkout, Free vs. Pro comparison table, objection-handling FAQ, and access status |
| Business intelligence | Synthetic KPIs and date/channel filters. Switch to RevenueCat Test Data for the current customer's sandbox records |
| A/B testing lab | Monthly and annual previews, proportion tests, confidence intervals, power, and revenue impact. Includes an isolated RevenueCat variant delivery demo |
| Revenue simulator | 12-, 24-, and 36-month projections with separate annual renewal cohorts and normalized revenue |
| RevenueCat Product Demo | 2-minute reviewer guided tour, live health check, Customer Inspector + 1-click saved IDs, live SDK event console, Targeting & Placements rule engine, Customer Center churn deflection, Web-to-App identity & REST API v2 explorer, webhook simulator, and support triage lab |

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

React Router routes the workspace. `src/billing.tsx` wraps the official Web SDK and serializes checkout, status refresh, identity history, and live SDK telemetry. `src/curriculum.ts` and `src/extra-courses.ts` define the 13 modules, 49 lessons, and 65 quizzes, paired with `src/lesson-visuals.tsx`, `src/extra-visuals.tsx`, `src/lesson-labs.tsx`, `src/extra-labs.tsx`, `src/pro-interactive.tsx` (interactive visuals and applied checks for all 49 lessons), `src/shorts.tsx` (embedded 60-second vertical video walkthroughs), `src/workshop.tsx` (free Client Reply Workshop), `src/practice.tsx` (7 applied Pro exercises), `src/growth.tsx` (Goal Matcher, trust strip, comparison matrix, and FAQ), and `src/demo-labs.tsx` + `src/demo-advanced.tsx` (live health check, SDK console, Targeting simulator, Customer Center preview, Web-to-App & REST API v2 explorer, webhook simulator, and support triage). Tailwind CSS supplies the base layer, with custom Manrope + Inter Obsidian/Indigo styling in `src/styles.css`. Recharts renders the time-series charts. Browser storage holds the demo ID, learning progress, chosen goal, and theme.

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
