# AI Mastery Lab product case study

**Dimitrios Gousopoulos, PhD** · AI Education | Quantitative Research | Product Analytics

## Problem and target audience

Professionals often need practical AI and analytics skills before they can apply a new tool at work. Long courses create a large commitment before learners can judge the value. AI Mastery Lab uses short lessons and immediate feedback to help learners complete a first task, then offers a recurring subscription for deeper practice. The portfolio is an independent demonstration.

## Strategy and business model

The first two modules cover AI fundamentals and prompting at zero cost. The remaining four extend into generative AI workflows, probability, visualization, and decision-making. Monthly access lowers the commitment for a first-time subscriber. Annual access offers a lower monthly equivalent in exchange for an up-front commitment. The initial target prices are USD 9.99 and USD 79.99. RevenueCat supplies the displayed checkout prices and maps both products to the same entitlement.

The activation hypothesis is that completing one lesson and receiving useful quiz feedback predicts return visits. Proposed activation metric is the percentage of first-time learners who finish a lesson within one day. A downstream funnel would use unique App User IDs and distinct events for first lesson, quiz completion, qualified paywall view, valid purchase, and first renewal. The portfolio currently persists learning locally and uses synthetic cohort data to illustrate this funnel.

## Analytics and decisions

| Signal | Decision |
| --- | --- |
| Activation and time to first lesson | Adjust onboarding friction before optimizing the paywall |
| Eligible paywall-to-paid conversion | Compare like-for-like visitors and maturation windows |
| Revenue per eligible visitor | Assess price and conversion together over a fixed horizon |
| First and later renewal by plan | Distinguish offer appeal from value delivered after purchase |
| Refunds and support contacts | Investigate confusing price disclosures or poor plan fit |
| Subscriber churn and recovery | Separate voluntary cancellation from failed renewal before designing a fix |
| MRR, ARR, and paid ARPU | Monitor the recurring base, annualized run rate, and customer value density |

Synthetic BI estimates LTV using paid ARPU divided by the weighted monthly churn rate. It assumes a steady state and excludes gross margin, discounting, and changing cohorts. The forecast models monthly and annual cohorts separately. Annual revenue is recognized in twelve installments in the model, while the annual payment contributes up-front modeled cash. The chart shows expected values under the expressed assumptions.

## Experiments

Start with a message test, keeping pricing, layout, and qualifying audience stable. Pre-register seven-day paid conversion, a one-percentage-point minimum improvement and a fixed analysis point. Monitor refunds, learning completion, and revenue per visitor. For a pricing study, define whether the intervention changes price, billing period, or plan order and alter one thing at a time when attribution matters. The A/B lab allows a joint monthly-versus-annual design for teaching. Its result describes that combined change.

Native RevenueCat experiments can assign sandbox users to variants. Sandbox purchases are excluded from conversion, trial, and revenue results. The statistical lab generates its results locally. The native draft changes only plan preselection. A customer-level override verified treatment delivery in one sandbox identity, while a fresh identity still received the control. [RevenueCat experiment results](https://www.revenuecat.com/docs/tools/experiments-v1/experiments-results-v1)

## Architecture and production boundary

The browser generates a stable opaque demo ID, fetches the current offering, starts SDK checkout, and checks the active `premium` entitlement returned by RevenueCat. Test Store customer snapshots are scoped to the current ID. The app uses the public SDK and has no need for a server secret. Content is delivered in the application bundle, so the UI gate demonstrates the flow and can be bypassed by inspecting the bundle.

For a commercial version, authenticate learners, create opaque IDs on the server, derive identity from trusted sessions, and serve premium material from an authorized backend. Use least-privilege API credentials in server configuration. Verify webhook authorization, deduplicate event IDs, handle reordering, and periodically reconcile access with RevenueCat. Keep transactional analytics attributed to an explicit environment and observation window. Use separate projects for sandbox and commercial billing.

## Next measurement milestone

A successful pilot would demonstrate improved time to first lesson and sufficient content progression to justify a paywall experiment. Collection of real end-to-end learning telemetry, commercial billing, and server-side content authorization are future milestones. Sandbox transactions validate the mechanics of checkout and access.
