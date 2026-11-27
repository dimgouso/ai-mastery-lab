# RevenueCat interview preparation

## 30 questions and model answers

1. **What problem does RevenueCat solve?** It normalizes subscription state across supported stores and billing providers. Product teams can look up a customer, decide access through entitlements, configure offers, and measure subscription outcomes.
2. **What is a project?** A boundary for apps, products, customers, entitlements, and monetization configuration. Separate projects are appropriate for an isolated portfolio sandbox and a commercial app.
3. **What is a product?** The SKU for a purchasable item in a store or billing configuration. Billing period, price, and availability are product attributes.
4. **What is an entitlement?** A named permission such as Pro access. One entitlement can be attached to both annual and monthly products.
5. **What is a package?** A slot for equivalent products across supported apps or stores, often representing a standard period such as monthly.
6. **What is an offering?** A configured set of packages with optional metadata and paywall. The SDK can retrieve the customer's current offered selection.
7. **How does a paywall relate to an offering?** The paywall renders the value proposition and purchase options, and the offering supplies the packages. A RevenueCat paywall can be attached to an offering and published centrally.
8. **How do you pick the price shown to a customer?** Fetch the offering and render formatted prices from the returned SDK products. Confirm that the amount, currency, and billing cadence are clear.
9. **How do you grant Pro after payment?** Check the configured entitlement in active CustomerInfo. In production the server verifies access before returning premium resources.
10. **Why can a successful purchase leave content locked?** The product may be missing an entitlement attachment, the expected ID may differ, sandbox grants may be disabled, or the learner might be using a different App User ID.
11. **What should an App User ID look like?** Stable, opaque, and unique to the user. Use the authenticated account mapping across devices and avoid emails or guessable IDs.
12. **How would you handle subscriptions across platforms?** Configure products per provider, attach equivalent access to shared entitlements, and use the same authenticated App User ID on participating platforms.
13. **What is CustomerInfo?** The SDK's customer view with active and historical entitlements, subscription details, and relevant dates. Use the active map to make the access decision.
14. **What happens on cancellation?** The subscription can remain active until its effective expiration. Track changes in renewal intent separately from permission to use the product.
15. **How are payment failures different from cancellations?** A billing provider may retry or apply a grace period. A voluntary cancellation may leave use intact until expiry. Measure their impact separately.
16. **What does Test Store prove?** It produces RevenueCat sandbox records, exercises catalog and checkout wiring, and can grant entitlements. It does not validate a specific real billing provider's behavior.
17. **How would you recover a web user's access?** Authenticate the account, use the original stable ID, and refresh the active entitlement. A purchase made anonymously may require a supported redemption workflow for its billing configuration.
18. **What is the difference between a public and secret API key?** A public SDK key identifies an app configuration from a client. A secret API key is privileged server-side configuration and needs restricted storage and scope.
19. **What does a webhook give you?** A server-to-server lifecycle event that can trigger entitlement updates, analytics, or customer care. Verify its credentials and deduplicate deliveries.
20. **What if webhook events arrive out of order?** Save event IDs and timestamps, use idempotent processing, and reconcile with authoritative customer state before changing access on ambiguous events.
21. **How would you diagnose missing purchases in a dashboard?** Confirm project, provider, environment filter, App User ID, and the store transaction identifier before escalating. Compare SDK state to the customer timeline.
22. **What is MRR?** The current normalized recurring monthly run rate. In the simple model, an $84 annual subscriber contributes $7 to MRR.
23. **What is ARR?** An annualized recurring run rate. The portfolio reports 12 times MRR. The metric does not represent guaranteed future sales or cash.
24. **What does churn mean?** Define the population first. Subscriber churn divides losses by the eligible opening base. Revenue churn instead measures the recurring dollars lost.
25. **What is LTV and how would you estimate it?** Expected customer value over a defined lifecycle. A quick estimate is paid ARPU divided by churn at steady state. For decisions, prefer mature cohorts and include margin and relevant costs.
26. **How would you design a paywall experiment?** Pick one hypothesis, preserve assignment by user, register an exposure definition and primary metric, choose a worthwhile effect and sample size, and add refund and retention guardrails.
27. **What does statistical significance tell you?** Under a specified null model and its assumptions, the data or a more extreme result have a low tail probability. Consider interval width and business value before shipping.
28. **Can Test Store revenue appear in Experiments results?** RevenueCat can enroll sandbox customers in variants. Sandbox purchases are excluded from purchase-based experiment metrics. Offerings can be validated through the SDK and customer overrides. [RevenueCat Experiments Results](https://www.revenuecat.com/docs/tools/experiments-v1/experiments-results-v1)
29. **How would you help a customer choose a plan mix?** Ask about commitment preferences, acquisition cost, retention, price sensitivity, refund risk, and cash needs. Model each cohort and evaluate revenue per visitor.
30. **How would you explain the portfolio's production gap?** It demonstrates a verified sandbox lifecycle. Commercial rollout requires identity, server authorization, a provider setup, reconciliation, customer support workflows, and application telemetry.

## 10 troubleshooting scenarios

| Symptom | Diagnostic approach and resolution |
| --- | --- |
| Plans show no prices | Check the public SDK key prefix and app, confirm the offering is current, then verify the products in the standard monthly and annual packages. |
| Valid checkout leaves Pro locked | Check the entitlement map, product attachment, project sandbox grant rules, same App User ID, and entitlement expiry. |
| User sees a payment error | Identify environment and provider, capture the SDK error code, verify whether a transaction already exists, and refresh status before retrying. |
| Checkout closes with no subscription | Distinguish cancellation from store failure and payment pending. Check CustomerInfo for the original ID. |
| User paid on another device | Compare authenticated App User IDs and restore behavior for that provider. Verify the purchase in customer details before changing access. |
| Cancelled learner still has access | Inspect entitlement validity and renewal intent independently. Confirm the upcoming effective expiration. |
| Conversion chart dropped suddenly | Check instrumentation, denominator eligibility, channel mix, maturity windows, and the sandbox filter before diagnosing pricing. |
| A/B treatment has very few exposures | Validate targeting precedence, actual assigned offering, paywall impression tracking, and allocation counts. |
| A webhook processed twice | Inspect event IDs, add an idempotency key at persistence, and reconcile state if both deliveries caused side effects. |
| Annual cash and analytics diverge | Reconcile differing periods, normalized recurring revenue, cash collection, refunds, and currency. Compare the same time window. |

## Five discovery calls

| Customer | Questions to ask | Proposed first milestone |
| --- | --- | --- |
| Learning startup | What is the first valuable learning action? Where do users encounter the upgrade? Do they already have identities? | Define learner activation and verify two products grant one shared entitlement in sandbox. |
| Fitness app | Which audience sees the paywall? Where is the latest trustworthy conversion baseline? What refund rate is acceptable? | Ship an instrumented paywall, then test benefit messaging while prices stay fixed. |
| SaaS with churn | Which cancellations are voluntary? Which renewals fail? What does support hear? | Instrument failure and recovery separately, then test a reminder on the eligible audience. |
| Multi-platform news service | Where do subscribers buy? How do devices map to accounts? Are there existing promo grants? | Verify identity continuity and entitlement mapping for one legacy and one new subscriber. |
| Subscription migration | Which system owns receipts, renewals, and refunds today? What transition risks matter? How do you roll back? | Reconcile a representative migration cohort before progressively enabling the new flow. |

## Common objections

- **“Our billing provider already works.”** Map its current payments, subscription state, support, and measurement responsibilities. Evaluate where a unified subscription layer would remove duplicated integrations.
- **“We need to own customer access.”** Keep the authenticated customer relationship and final authorization in your server. Use entitlement events and API reads for reconciliation.
- **“Changing prices could hurt trust.”** Publish accurate billing cadence and total price, prepare support, and track conversion, renewals, and refunds.
- **“Sandbox passing should be enough.”** Sandbox verifies the flow at a defined fidelity. Show which store-specific states, systems, and policies still need testing before launch.
- **“A small test has a winner.”** Read the confidence interval and the planned stopping rule, then decide whether the estimate is precise enough to justify the change.

## Competitor comparison

| Product | Verified capabilities | Discovery distinction |
| --- | --- | --- |
| RevenueCat | SDKs, shared entitlements, dashboard-managed offerings and paywalls, subscription analytics | Evaluate for a shared subscription layer across supported platforms and billing configurations. [Official docs](https://www.revenuecat.com/docs/) |
| Adapty | Paywall A/B testing with assignment, paywall views, conversion tracking, and a CLI | Compare supported stores and SDK events, experiment workflows, migration needs, and team ownership. [Adapty A/B tests](https://adapty.io/docs/ab-tests) |
| Stripe Billing | Manages recurring invoices, collections, retry, subscription states, and entitlements | Evaluate the first-party billing surface and how app-store subscriptions and analytics would be integrated in the customer's architecture. [Stripe subscription lifecycle](https://docs.stripe.com/billing/subscriptions/overview) |

## Five-minute live demo script

**0:00–0:45 · Product context.** “I built AI Mastery Lab to help professionals practice AI and analytics in short sessions. The free curriculum lets learners experience the teaching format. Pro unlocks four more modules with quantitative exercises. This is an independent portfolio and the billing environment is RevenueCat Test Store.”

**0:45–1:35 · Catalog and identity.** “Both paid plans grant the same entitlement. The package maps a billing cadence to the Test Store product. RevenueCat supplies the current offering and localized prices.” Switch from Learner to Product demo, show the RevenueCat architecture, and create a fresh customer.

**1:35–2:35 · Checkout and proof.** “Here are the live sandbox catalog prices. The official test chooser can cancel, fail, or write a valid test purchase. No card or payment is involved.” Complete one purchase. Show the active entitlement, transaction row, and an unlocked lesson.

**2:35–3:25 · Recovery and control.** “A different App User ID lacks this access. Switching back and refreshing recovers it.” Show the source switch in Business Intelligence and point out the test customer record.

**3:25–4:25 · Product decision.** “I would define conversion by eligible visitors and pair it with revenue per visitor and refund guardrails. Here the educational lab illustrates why a price and layout change in the same experiment have a combined effect.” Adjust the planned sample and compare scenario revenue.

**4:25–5:00 · Limits and next step.** “The forecast treats annual cash and recognized revenue separately. For production I would authenticate accounts, verify access on the server, reconcile webhooks, and collect environment-aware event data. Test Store provides an auditable integration proof at sandbox fidelity.”
