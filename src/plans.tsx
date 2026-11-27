import { ArrowRight, Check, CircleDollarSign, ExternalLink, FlaskConical, RefreshCw, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { hostedPaywallEnabled, testStoreEnabled, useBilling } from './billing'
import { CustomerStatus, Notice, PageTitle, SetupNotice } from './components'

const benefits = ['All six learning modules', 'Advanced quizzes with instant feedback', 'Applied analytics and decision-making exercises', 'Learning progress tracking']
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
    { name: 'Pro Monthly', description: 'Explore the complete curriculum with a monthly plan.', period: 'month', pkg: billing.offering?.monthly },
    { name: 'Pro Annual', description: 'Get a year of access to the complete curriculum.', period: 'year', pkg: billing.offering?.annual },
  ]
  return <>
    <PageTitle eyebrow="SUBSCRIPTION" title={productDemo ? 'Checkout preview' : 'My plan'} description={productDemo ? 'Run a RevenueCat Test Store transaction and inspect the result.' : 'Compare learning plans and check your access.'} ><CustomerStatus /></PageTitle>
    <div className="billing-mode"><FlaskConical size={18} /><span>RevenueCat Test Store checkout. No card required and no charge.</span></div>
    <div className="plan-grid">
      <article className="panel plan-card">
        <span className="progress-icon"><CircleDollarSign size={21} /></span><h2>Free</h2><p>Start with the foundations and build a learning habit.</p>
        <div className="plan-price"><strong>$0</strong><span> / forever</span></div>
        <ul>{['Two introductory modules', 'Basic quizzes with feedback', 'Learning progress tracking'].map(benefit => <li key={benefit}><Check size={17} />{benefit}</li>)}</ul>
        <Link to="/learn" className="button secondary">Browse free modules <ArrowRight size={16} /></Link>
      </article>
      {options.map(({ name, description, period, pkg }, index) => <article className={'panel plan-card ' + (index ? 'plan-featured' : '')} key={name}>
        <span className="progress-icon"><Sparkles size={21} /></span><h2>{name}</h2><p>{description}</p>
        <div className="plan-price">{pkg ? <><strong>{pkg.product.price.formattedPrice}</strong><span> / {period}</span></> : <span>{billing.busy === 'refresh' ? 'Loading price…' : 'Price unavailable'}</span>}</div>
        <ul>{benefits.map(benefit => <li key={benefit}><Check size={17} />{benefit}</li>)}</ul>
        <button className={'button ' + (index ? 'primary' : 'secondary')} disabled={!pkg || !canCheckout} onClick={() => { if (pkg) void billing.buy(pkg) }}>
          {billing.active ? 'Pro access active' : billing.busy === 'checkout' ? 'Checkout in progress' : 'Test ' + name.replace('Pro ', '').toLowerCase() + ' checkout'} <ArrowRight size={16} />
        </button>
      </article>)}
    </div>
    {!testStoreEnabled && (productDemo ? <SetupNotice /> : <Notice>Test checkout is currently unavailable. The two free modules are ready to use.</Notice>)}
    {billing.notice && <Notice kind={billing.notice.kind}>{billing.notice.text}</Notice>}
    {billing.catalogError && <Notice kind="error">{productDemo ? billing.catalogError : 'Plans could not be loaded. Refresh subscription status and try again.'}</Notice>}
    {billing.customerError && <Notice kind="error">{billing.customerError}</Notice>}
    {productDemo && testStoreEnabled && billing.offering && (!billing.offering.monthly || !billing.offering.annual) && <Notice kind="error">The current offering is missing a standard monthly or annual package. Check the Test Store product attached to each package.</Notice>}
    {testStoreEnabled && <section className="panel compact-panel">
      <h2>Subscription status</h2><p>{productDemo ? 'To recover test access, select the original App User ID in Customer inspector and refresh its status.' : 'If you recently changed plans, refresh to check your current access.'}</p>
      <div className="actions"><button className="button secondary" disabled={Boolean(billing.busy)} onClick={() => void billing.refresh()}><RefreshCw size={16} /> Refresh subscription status</button>
        {productDemo && <Link className="button secondary" to="/demo#customer">Inspect customer <ExternalLink size={15} /></Link>}
        {productDemo && hostedPaywallEnabled && billing.offering?.hasPaywall && <button className="button secondary" ref={hostedButton} disabled={!canCheckout} onClick={() => void openHostedPaywall()}>Open RevenueCat paywall</button>}
        {billing.info?.managementURL && <a className="button secondary" href={billing.info.managementURL} target="_blank" rel="noreferrer">Manage subscription <ExternalLink size={15} /></a>}
      </div>
      <div ref={hostedMount} className="hosted-mount" tabIndex={-1} role={hostedOpen ? 'region' : undefined} aria-label={hostedOpen ? 'RevenueCat hosted paywall' : undefined} />
    </section>}
  </>
}
