import { ArrowRight, ArrowUpRight, BookOpen, Boxes, Check, Clipboard, FlaskConical, KeyRound, ListChecks, PackageOpen, RefreshCw, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { entitlementId, testStoreEnabled, useBilling } from './billing'
import { CustomerStatus, DownloadData, Notice, PageTitle, SetupNotice } from './components'
import { LiveHealthCheck, SdkEventConsole, SupportTriageLab, WebhookSimulator } from './demo-labs'
import { CrossPlatformApiExplorer, CustomerCenterSimulator, ReviewerGuidedTour, TargetingSimulator } from './demo-advanced'

const architecture = [
  { title: 'Products', icon: PackageOpen, detail: 'Test Store SKUs aml_pro_monthly and aml_pro_annual define the charge and billing period.' },
  { title: 'Packages', icon: Boxes, detail: 'The standard $rc_monthly and $rc_annual packages connect each plan to the corresponding Test Store product.' },
  { title: 'Offering', icon: ListChecks, detail: 'RevenueCat returns the current offering and its available packages to this App User ID. The app reads localized prices from each product.' },
  { title: 'Entitlement', icon: KeyRound, detail: 'Both plans grant premium. The app gates lesson access using the active Test Store entitlement in CustomerInfo.' },
]
const lifecycle = [
  'Identify the learner with a stable App User ID, then retrieve the current offering.',
  'Show the available packages and their localized prices. Send the selected package to the Web SDK.',
  'RevenueCat Test Store displays the checkout outcome chooser. A successful result carries CustomerInfo.',
  'Read the active premium entitlement and unlock content. Refresh when the user returns or selects Refresh.',
  'When the subscription expires, refreshed CustomerInfo removes access. Cancellation can leave the entitlement active until the paid period ends.',
]
const cases = [
  { name: 'Education · Launch a subscription', problem: 'Learners try free lessons, but the team needs recurring revenue to fund new content.', configuration: 'Attach monthly and annual products to a single Pro entitlement. Keep free lessons accessible and show the paywall at the first advanced module.', metrics: 'First-lesson completion, qualified paywall exposure, paid conversion, first renewal.', test: 'Compare a Pro preview with a module outcomes summary while holding price and audience fixed.' },
  { name: 'Fitness · Improve conversion', problem: 'People finish onboarding and visit the paywall, but few start a subscription.', configuration: 'Keep the current offering as control. Duplicate it for a treatment and change the paywall message around workout outcomes.', metrics: 'Paid conversion per eligible visitor, revenue per visitor, refunds, and week-four engagement.', test: 'Randomize eligible new users to benefit-focused versus program-focused copy. Check that assignment and exposure counts reconcile.' },
  { name: 'SaaS · Reduce churn', problem: 'The business sees early cancellations and failed renewals in different cohorts.', configuration: 'Use a stable account ID, subscription lifecycle webhooks, and the relevant provider’s subscription management and payment recovery tools.', metrics: 'Voluntary churn, involuntary churn, recovery rate, renewal retention by plan, MRR lost.', test: 'Test a timely billing reminder among eligible failed payments and measure recovery with support volume as a guardrail.' },
]
const faq = [
  ['Checkout succeeded but Pro stayed locked', 'Check that the purchased product is attached to premium, that Sandbox Testing Access allows this App User ID, and that the SDK callback returned active Test Store access.'],
  ['Why is my offering empty?', 'Make an offering current. Check that its monthly and annual packages contain products for the Test Store app whose key was configured.'],
  ['Can a cancelled subscription still be active?', 'Yes. Cancellation normally disables the next renewal. The active entitlement controls access through the confirmed access period.'],
  ['How do I recover access on another browser?', 'Copy your original demo App User ID, select it in Customer inspector, and refresh. In a commercial app, an authenticated account supplies that stable ID.'],
  ['Where do test transactions appear?', 'Open the project’s Customers section, select sandbox data where available, and search the demo App User ID. SDK data here describes the current customer and latest known subscription state.'],
  ['How would production-grade authorization work?', 'Authenticate the user on the server, derive the RevenueCat ID from the session, verify entitlement with RevenueCat on the server, and serve premium content only after authorization. Receive authenticated webhooks and reconcile out-of-order events.'],
]
const displayDate = (value: Date | null | undefined) => value ? new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(value) : '—'

export function CustomerInspector({ controls = false }: { controls?: boolean }) {
  const billing = useBilling()
  const [draft, setDraft] = useState(billing.userId)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setDraft(billing.userId)
  }, [billing.userId])

  const entitlement = billing.info?.entitlements.all[entitlementId]
  const subscriptions = Object.values(billing.info?.subscriptionsByProductIdentifier ?? {}).filter(item => item.isSandbox && item.store === 'test_store')
  const data = {
    source: 'RevenueCat Test Store Web SDK',
    appUserId: billing.userId,
    readAt: billing.info?.requestDate,
    currentOffering: billing.offering?.identifier,
    entitlement: entitlement?.isSandbox && entitlement.store === 'test_store' ? {
      id: entitlementId, active: billing.active, expiresAt: entitlement.expirationDate, product: entitlement.productIdentifier,
    } : null,
    subscriptions: subscriptions.map(item => ({
      product: item.productIdentifier, id: item.storeTransactionId, lastPurchase: item.purchaseDate, expires: item.expiresDate, active: item.isActive, willRenew: item.willRenew, price: item.price?.formattedPrice,
    })),
  }

  return <section className="panel compact-panel customer-panel" id="customer">
    <div className="section-heading"><div><p className="eyebrow">IDENTITY &amp; ENTITLEMENTS</p><h2>Customer inspector</h2><p>Current demo identity and Test Store subscription records.</p></div><CustomerStatus /></div>
    {!testStoreEnabled && <SetupNotice />}
    <dl className="detail-grid">
      <div><dt>App User ID</dt><dd><code>{billing.userId}</code></dd></div>
      <div><dt>Entitlement</dt><dd><code>{entitlementId}</code> · {billing.active ? 'Active' : billing.info ? 'Inactive' : 'Unverified'}</dd></div>
      <div><dt>Current offering</dt><dd><code>{billing.offering?.identifier ?? '—'}</code></dd></div>
      <div><dt>CustomerInfo checked</dt><dd>{displayDate(billing.info?.requestDate)}</dd></div>
      <div><dt>Entitlement expiration</dt><dd>{displayDate(entitlement?.store === 'test_store' && entitlement.isSandbox ? entitlement.expirationDate : null)}</dd></div>
    </dl>
    {billing.customerError && <Notice kind="error">{billing.customerError}</Notice>}
    {billing.notice && <Notice kind={billing.notice.kind}>{billing.notice.text}</Notice>}
    <div className="actions">
      <button type="button" className="button secondary" onClick={async () => {
        try { await navigator.clipboard.writeText(billing.userId); setCopied(true) } catch { setCopied(false) }
      }}><Clipboard size={16} aria-hidden="true" /> {copied ? 'ID copied' : 'Copy demo ID'}</button>
      <button type="button" className="button secondary" disabled={!testStoreEnabled || Boolean(billing.busy)} onClick={() => void billing.refresh()}><RefreshCw size={16} aria-hidden="true" /> {billing.busy === 'refresh' ? 'Refreshing…' : 'Refresh customer'}</button>
      {billing.info && <DownloadData data={data} filename="test-store-customer.json">Download customer snapshot</DownloadData>}
    </div>
    {controls && <>
      <div className="customer-switch">
        <form onSubmit={event => { event.preventDefault(); void billing.switchUser(draft.trim()) }}>
          <label htmlFor="demo-id">Existing demo customer ID</label><div className="actions"><input id="demo-id" type="text" value={draft} onChange={event => setDraft(event.target.value)} required autoComplete="off" spellCheck={false} /><button className="button secondary" disabled={Boolean(billing.busy)}>Switch customer</button></div>
        </form>
        <button type="button" className="button secondary" disabled={Boolean(billing.busy)} onClick={() => void billing.switchUser('aml-' + crypto.randomUUID())}><UserRound size={16} aria-hidden="true" /> New demo customer</button>
      </div>
      {billing.savedIds.length > 0 && (
        <div className="saved-identities">
          <small>1-click recent demo identities (for instant lock / recovery demos)</small>
          <div className="saved-id-list" role="group" aria-label="Recent demo identities">
            {billing.savedIds.map(item => (
              <button
                key={item.id}
                type="button"
                className="saved-id-chip"
                aria-pressed={item.id === billing.userId}
                disabled={Boolean(billing.busy)}
                onClick={() => void billing.switchUser(item.id)}
              >
                <code>{item.id.slice(0, 14)}…</code>
                <span className="saved-id-status">{item.lastStatus}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>}
    <h3>Latest subscription per product</h3>
    {subscriptions.length ? <div className="table-scroll"><table><caption>RevenueCat Test Store subscriptions for this customer</caption>
      <thead><tr><th scope="col">Product</th><th scope="col">Store transaction</th><th scope="col">Purchased</th><th scope="col">Expires</th><th scope="col">Status</th></tr></thead>
      <tbody>{subscriptions.map(item => <tr key={item.productIdentifier}><th scope="row">{item.productIdentifier}</th><td>{item.storeTransactionId ?? '—'}</td><td>{displayDate(item.purchaseDate)}</td><td>{displayDate(item.expiresDate)}</td><td>{item.isActive ? item.willRenew ? 'Active · renewing' : 'Active · ends at expiry' : 'Inactive'}</td></tr>)}</tbody>
    </table></div> : <p>{billing.busy && !billing.info ? 'Retrieving CustomerInfo…' : billing.info ? 'This demo customer has no Test Store subscriptions.' : 'Connect to RevenueCat to view subscription records.'}</p>}
  </section>
}

export function ProductDemo() {
  const [stage, setStage] = useState(0)
  const [step, setStep] = useState(0)
  return <>
    <PageTitle eyebrow="SUBSCRIPTION OPERATIONS" title="RevenueCat Product Demo" description="Explore live SDK telemetry, Targeting & Paywalls v2 routing, Customer Center churn deflection, Web-to-App identity, webhooks, and REST API v2." />
    <ReviewerGuidedTour />
    <LiveHealthCheck />
    <div className="two-col">
      <section className="panel compact-panel">
        <p className="eyebrow">CATALOG MODEL</p>
        <h2>How the catalog connects</h2><p>Choose a component to see its role in this project.</p>
        <div className="architecture" aria-label="Interactive RevenueCat architecture">{architecture.map(({ title, icon: Icon }, i) =>
          <button key={title} type="button" className="architecture-node" aria-pressed={stage === i} onClick={() => setStage(i)}><Icon size={22} aria-hidden="true" /><span>{title}</span>{i < architecture.length - 1 && <ArrowRight className="architecture-arrow" size={16} aria-hidden="true" />}</button>)}</div>
        <div className="example" aria-live="polite"><strong>{architecture[stage].title}</strong><p>{architecture[stage].detail}</p></div>
      </section>
      <section className="panel compact-panel">
        <p className="eyebrow">PURCHASE FLOW</p>
        <h2>Walk through a sandbox purchase</h2>
        <ol className="steps">{lifecycle.map((item, i) => <li key={item}><button type="button" aria-current={step === i ? 'step' : undefined} onClick={() => setStep(i)}>{i < step ? <Check size={15} aria-hidden="true" /> : i + 1}</button><span>{['Identify', 'Select plan', 'Checkout', 'Verify access', 'Renew or expire'][i]}</span></li>)}</ol>
        <div className="example" aria-live="polite"><p>{lifecycle[step]}</p></div>
        <div className="actions"><Link className="button primary" to="/product/plans"><FlaskConical size={16} aria-hidden="true" /> Open Test Store checkout</Link><a className="button secondary" href="#customer">Inspect entitlement</a></div>
      </section>
    </div>
    <CustomerInspector controls />
    <SdkEventConsole />
    <TargetingSimulator />
    <CustomerCenterSimulator />
    <CrossPlatformApiExplorer />
    <WebhookSimulator />
    <SupportTriageLab />
    <section className="panel compact-panel" id="setup">
      <p className="eyebrow">CONFIGURATION</p>
      <h2>Test Store setup</h2><ol className="prose-list">
        <li>Create or open the AI Mastery Lab project in the RevenueCat dashboard. Under Apps &amp; providers, confirm Test Store is enabled.</li>
        <li>Create the monthly and annual Test Store subscription products. Attach both to <code>{entitlementId}</code>.</li>
        <li>Create Monthly and Annual packages in a current offering. Attach one Test Store product per package.</li>
        <li>Set the public <code>test_</code> SDK key in <code>.env.local</code> and restart Vite. Confirm the Test Mode indicator and returned prices.</li>
      </ol><a className="button secondary" href="https://www.revenuecat.com/docs/test-and-launch/sandbox/test-store" target="_blank" rel="noreferrer"><BookOpen size={16} aria-hidden="true" /> Official Test Store guide <ArrowUpRight size={14} aria-hidden="true" /></a>
    </section>
    <section><div className="section-heading"><div><h2>Customer scenarios</h2><p>Practice discovery, configuration, and experiment design.</p></div></div>
      <div className="scenario-grid">{cases.map(item => <article className="panel compact-panel" key={item.name}><h3>{item.name}</h3><dl className="case-details">
        <dt>Problem</dt><dd>{item.problem}</dd><dt>Configuration</dt><dd>{item.configuration}</dd><dt>KPIs</dt><dd>{item.metrics}</dd><dt>Experiment</dt><dd>{item.test}</dd>
      </dl></article>)}</div>
    </section>
    <section className="panel compact-panel"><h2>Technical FAQ &amp; troubleshooting</h2>{faq.map(([question, answer]) => <details className="lesson-deeper" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
    <section className="panel compact-panel"><h2>Product glossary</h2><dl className="case-details">
      {architecture.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.detail}</dd></div>)}
      <dt>App User ID</dt><dd>The customer identifier passed to the SDK.</dd><dt>CustomerInfo</dt><dd>The SDK response describing a customer’s access and subscription state.</dd><dt>Test Store</dt><dd>RevenueCat’s sandbox checkout and renewal environment for test transactions.</dd><dt>Webhook</dt><dd>A server-to-server notification of a subscription event.</dd>
    </dl><p>AI Mastery Lab · RevenueCat Web SDK sandbox reference architecture.</p></section>
  </>
}
