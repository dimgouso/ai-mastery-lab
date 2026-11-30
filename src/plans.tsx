import { ArrowRight, Check, CircleDollarSign, ExternalLink, FlaskConical, RefreshCw, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { hostedPaywallEnabled, testStoreEnabled, useBilling } from './billing'
import { CustomerStatus, Notice, PageTitle, SetupNotice } from './components'
import { PlansConversionSection } from './growth'

const freeBenefits = [
  '28 guided interactive lessons across 6 free courses',
  '28 interactive visual explainers & hands-on mini-labs',
  '17 original 60-second vertical video walkthroughs',
  'Everyday Life, Privacy, Career, Agents & Client Workshop',
]

const proBenefits = [
  'Everything in Free (all 28 lessons, 17 Shorts & workshop)',
  '7 Pro modules: Study & Research, Office/Excel, Small Business & Analytics',
  '7 applied hands-on exercises with real scenarios',
  'Full 65-question mastery track & progress persistence',
]

export function Plans({ productDemo = false }: { productDemo?: boolean }) {
  const billing = useBilling()
  const hostedMount = useRef<HTMLDivElement>(null)
  const hostedButton = useRef<HTMLButtonElement>(null)
  const [hostedOpen, setHostedOpen] = useState(false)
  const canCheckout = testStoreEnabled && !billing.active && !billing.busy && Boolean(billing.info) && !billing.customerError

  async function openHostedPaywall() {
    const target = hostedMount.current
    if (!target) return
    setHostedOpen(true)
    target.focus()
    try {
      await billing.showHosted(target)
    } finally {
      setHostedOpen(false)
      requestAnimationFrame(() => hostedButton.current?.focus())
    }
  }

  const options = [
    {
      name: 'Pro Monthly',
      badge: 'Flexible access',
      description: 'Unlock all 13 modules and 7 applied exercises month by month.',
      period: 'month',
      subnote: 'Cancel anytime in sandbox preview',
      pkg: billing.offering?.monthly,
    },
    {
      name: 'Pro Annual',
      badge: 'Most popular · Best value',
      description: 'Commit to a full year of AI fluency, analytics, and applied labs.',
      period: 'year',
      subnote: 'Lowest effective monthly rate · full 12-month access',
      pkg: billing.offering?.annual,
    },
  ]

  return <>
    <PageTitle
      eyebrow="SUBSCRIPTION"
      title={productDemo ? 'Checkout preview' : 'My plan'}
      description={productDemo ? 'Run a RevenueCat Test Store transaction and inspect the result.' : 'Start free forever with 28 interactive lessons and 17 video Shorts — upgrade to Pro when you are ready for office, business, research, and analytics tracks.'}
    >
      <CustomerStatus />
    </PageTitle>
    <div className="billing-mode"><FlaskConical size={18} aria-hidden="true" /><span>RevenueCat Test Store checkout. No card required and no charge.</span></div>
    <div className="plan-grid">
      <article className="panel plan-card">
        <span className="plan-pill">Start here</span>
        <span className="progress-icon"><CircleDollarSign size={21} aria-hidden="true" /></span>
        <h2>Free</h2>
        <p>Build confident everyday AI habits with zero card and zero jargon.</p>
        <div className="plan-price"><strong>$0</strong><span> / forever</span></div>
        <ul>{freeBenefits.map(benefit => <li key={benefit}><Check size={17} aria-hidden="true" />{benefit}</li>)}</ul>
        <Link to="/learn" className="button secondary">Browse free modules <ArrowRight size={16} aria-hidden="true" /></Link>
      </article>
      {options.map(({ name, badge, description, period, subnote, pkg }, index) => (
        <article className={'panel plan-card ' + (index ? 'plan-featured' : '')} key={name}>
          <span className="plan-pill">{badge}</span>
          <span className="progress-icon"><Sparkles size={21} aria-hidden="true" /></span>
          <h2>{name}</h2>
          <p>{description}</p>
          <div className="plan-price">
            {pkg ? <><strong>{pkg.product.price.formattedPrice}</strong><span> / {period}</span></> : <span>{billing.busy === 'refresh' ? 'Loading price…' : 'Price unavailable'}</span>}
            <span className="plan-subnote">{subnote}</span>
          </div>
          <ul>{proBenefits.map(benefit => <li key={benefit}><Check size={17} aria-hidden="true" />{benefit}</li>)}</ul>
          <button className={'button ' + (index ? 'primary' : 'secondary')} disabled={!pkg || !canCheckout} onClick={() => { if (pkg) void billing.buy(pkg) }}>
            {billing.active ? 'Pro access active' : billing.busy === 'checkout' ? 'Checkout in progress' : 'Test ' + name.replace('Pro ', '').toLowerCase() + ' checkout'} <ArrowRight size={16} aria-hidden="true" />
          </button>
        </article>
      ))}
    </div>
    {!testStoreEnabled && (productDemo ? <SetupNotice /> : <Notice>Test checkout is currently unavailable. All six free modules are ready to use.</Notice>)}
    {billing.notice && <Notice kind={billing.notice.kind}>{billing.notice.text}</Notice>}
    {billing.catalogError && <Notice kind="error">{productDemo ? billing.catalogError : 'Plans could not be loaded. Refresh subscription status and try again.'}</Notice>}
    {billing.customerError && <Notice kind="error">{billing.customerError}</Notice>}
    {productDemo && testStoreEnabled && billing.offering && (!billing.offering.monthly || !billing.offering.annual) && <Notice kind="error">The current offering is missing a standard monthly or annual package. Check the Test Store product attached to each package.</Notice>}
    {testStoreEnabled && <section className="panel compact-panel">
      <h2>Subscription status</h2><p>{productDemo ? 'To recover test access, select the original App User ID in Customer inspector and refresh its status.' : 'If you recently changed plans, refresh to check your current access.'}</p>
      <div className="actions"><button className="button secondary" disabled={Boolean(billing.busy)} onClick={() => void billing.refresh()}><RefreshCw size={16} aria-hidden="true" /> Refresh subscription status</button>
        {productDemo && <Link className="button secondary" to="/demo#customer">Inspect customer <ExternalLink size={15} aria-hidden="true" /></Link>}
        {productDemo && hostedPaywallEnabled && billing.offering?.hasPaywall && <button className="button secondary" ref={hostedButton} disabled={!canCheckout} onClick={() => void openHostedPaywall()}>Open RevenueCat paywall</button>}
        {billing.info?.managementURL && <a className="button secondary" href={billing.info.managementURL} target="_blank" rel="noreferrer">Manage subscription <ExternalLink size={15} aria-hidden="true" /></a>}
      </div>
      <div ref={hostedMount} className="hosted-mount" tabIndex={-1} role={hostedOpen ? 'region' : undefined} aria-label={hostedOpen ? 'RevenueCat hosted paywall' : undefined} />
    </section>}
    <PlansConversionSection />
  </>
}
