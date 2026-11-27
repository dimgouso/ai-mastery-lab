# RevenueCat Test Store setup

## Create the project

1. Sign up at [RevenueCat](https://app.revenuecat.com/) and complete the email verification requested by the service.
2. Create or select a project named **AI Mastery Lab**. Confirm it has a **Test Store** under **Apps** or **Apps & providers**, in the test configuration section. If absent, create a Test Store there.
3. Open **API keys → SDK API keys**. Copy the **Test Store** public key whose prefix is `test_`. Put it after `VITE_REVENUECAT_TEST_API_KEY=` in `.env.local`. Leave secret REST keys in the server environment if a server is added in the future.

## Configure the catalog

Under **Product catalog → Products → Test Store**, create the following two auto-renewing subscription products.

| Product ID | Customer-facing title | Period | Sandbox base price |
| --- | --- | --- | --- |
| `aml_pro_monthly` | Pro Monthly | Monthly | USD 9.99 |
| `aml_pro_annual` | Pro Annual | Yearly | USD 79.99 |

Test Store price and duration are set at creation. To change one, create a replacement SKU and update its package and entitlement mapping. [Official Test Store guide](https://www.revenuecat.com/docs/test-and-launch/sandbox/test-store)

1. Under **Entitlements**, create `premium` with the display name **AI Mastery Lab Pro**. Open it and attach both Test Store products.
2. Under **Offerings**, create `default` with a descriptive display name. Add the standard Monthly and Annual packages. Attach the matching Test Store product to each. Make this offering current if it was not selected automatically.
3. Restart Vite. Open **Product demo → Checkout preview** and verify that the app retrieves both prices. A current offering with a missing package can appear partially usable and will show a diagnostic.
4. To enable the optional RevenueCat-hosted paywall, attach a paywall to the offering. Build or edit it with the two package components, dynamic price text, purchase and close controls. Publish it to the Test Store offering. Set `VITE_REVENUECAT_HOSTED_PAYWALL=true` and restart Vite. Keep the app-rendered pricing page as a tested checkout path. [Displaying Paywalls](https://www.revenuecat.com/docs/tools/paywalls/displaying-paywalls)

## Verify a purchase

1. In **Product demo → RevenueCat overview → Customer inspector**, create a fresh demo customer and copy the ID.
2. Open **Product demo → Checkout preview** and launch a Test Store checkout. Choose **Cancel**, then retry and choose **Test failed purchase**. In both cases the entitlement should stay inactive for this fresh ID.
3. Retry and select **Test valid purchase**. Confirm Pro opens and find the sandbox product, latest transaction identifier, and access state in **Customer inspector**.
4. In RevenueCat, open **Customers**, search the copied App User ID, and inspect sandbox activity. The overview has a **Sandbox** data toggle. SDK subscription records represent the latest known subscription state per SKU, while the Dashboard customer timeline contains event history. [Viewing sandbox data](https://www.revenuecat.com/docs/test-and-launch/sandbox)
5. Open a Pro module and refresh the browser. Switch to a new demo customer to check isolation. Re-enter the first ID and refresh its status to recover access. The Web SDK exposes identity switching and customer retrieval for this flow. This demo has no native store receipt restore action.
6. To observe expiration, save the monthly test identity and check it after the accelerated renewal sequence ends. The documentation lists about 25 minutes for monthly and five hours for annual. A scheduled cancellation can precede expiry. Access follows the entitlement.

## Demonstrate native variant delivery safely

The dedicated project has a draft named **AI Mastery Lab sandbox · Plan preselection**. The control `default` preselects Annual and the cloned `demo_monthly_first` offering preselects Monthly. The two offerings share their products, prices, and visible plan order.

1. Create one fresh demo customer in the app and copy its ID. Open that customer profile in RevenueCat.
2. Under **Current offering**, edit the override and select `demo_monthly_first` for that ID.
3. Return to the app and refresh customer status. The Product Demo and A/B lab show the offering ID returned by the SDK. Open the RevenueCat paywall from **Product demo → Checkout preview** and verify its checkout initially selects the monthly product.
4. Check a fresh identity to confirm it still gets `default`. Use the per-user override to rehearse both variants. The draft has no enrollment. Sandbox purchases are excluded from RevenueCat's experiment conversion and revenue metrics.

[RevenueCat customer-level override](https://www.revenuecat.com/docs/dashboard-and-metrics/customer-profile#current-offering)

## Troubleshoot catalog and access

| Symptom | Inspect |
| --- | --- |
| Test Store setup badge | Key name, `test_` prefix, Vite restart, and the project the key belongs to |
| Current offering unavailable | Current/default designation and the package attachments for this Test Store app |
| Checkout succeeds while Pro is locked | Exact `premium` spelling, product attachment, and the project's Sandbox Testing Access setting |
| Expiration is sooner than expected | Test Store uses an accelerated renewal clock |
| Purchase cannot be recovered | Correct original App User ID, refresh result, and entitlement expiry |
| Experiments dashboard has no test revenue | Sandbox purchases are excluded from native experiment conversion and revenue metrics |

[Configuring products](https://www.revenuecat.com/docs/projects/configuring-products) · [Experiment results and sandbox behavior](https://www.revenuecat.com/docs/tools/experiments-v1/experiments-results-v1)

## Official tools

The RevenueCat Codex plugin can inspect project state and manage catalog resources using OAuth. Install it with the official marketplace after reviewing availability. For a terminal workflow, `npx @revenuecat/cli auth login` starts CLI authentication. Use `offerings verify`, `offerings preview`, and the customer commands against the dedicated Test Store project. The CLI and MCP authenticate independently. Keep access tokens out of command logs and source files. [AI Toolkit and MCP installation](https://github.com/RevenueCat/ai-toolkit) · [CLI documentation](https://github.com/RevenueCat/cli)
