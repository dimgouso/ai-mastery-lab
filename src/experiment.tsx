import { FlaskConical, Sparkles, Target } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { testStoreEnabled, useBilling } from './billing'
import { Metric, Notice, NumberField, PageTitle } from './components'
import { dollars, experiment, experimentRevenue, money, number, pct, powerAnalysis } from './models'

const pp = (value: number) => (value * 100).toFixed(2) + ' pp'
export function ExperimentLab() {
  const [inputs, setInputs] = useState({ nA: 4500, rateA: 4.1, priceA: 9.99, nB: 4500, rateB: 5.25, priceB: 79.99, audience: 10000, churn: 5, planSize: 4500, target: 5.1 })
  const [preview, setPreview] = useState('Monthly first')
  const billing = useBilling()
  const set = (key: keyof typeof inputs) => (value: number) => setInputs(current => ({ ...current, [key]: value }))
  const xA = Math.round(inputs.nA * inputs.rateA / 100), xB = Math.round(inputs.nB * inputs.rateB / 100)
  const result = experiment(inputs.nA, xA, inputs.nB, xB)
  const power = powerAnalysis(inputs.rateA / 100, inputs.target / 100, inputs.planSize)
  const revenue = experimentRevenue(inputs.audience, inputs.rateA / 100, inputs.rateB / 100, inputs.priceA, inputs.priceB, inputs.churn / 100)
  const significant = result?.p != null && result.p < 0.05
  return <>
    <PageTitle eyebrow="PRODUCT LABS" title="A/B testing lab" description="Compare paywall variants and estimate how much evidence you need to make a decision." />
    <div className="billing-mode"><FlaskConical size={18} /><span>Educational experiment simulator · no live assignment or purchase exposure</span></div>
    <section className="panel compact-panel">
      <div className="section-heading"><div><h2>Paywall previews</h2><p>Compare the two designs. Each emphasizes a different plan.</p></div><div className="segmented">{['Monthly first', 'Annual first'].map(item => <button key={item} aria-pressed={item === preview} onClick={() => setPreview(item)}>{item}</button>)}</div></div>
      {preview === 'Monthly first' ? <div className="experiment-preview preview-quiet"><div><p className="eyebrow">CONTROL · MONTHLY FIRST</p><h3>Build your AI toolkit.</h3><p>Learn at your own pace with all six modules.</p></div><p className="preview-price">{dollars(inputs.priceA)} <small>/ month</small></p></div> :
        <div className="experiment-preview preview-rich"><div><p className="eyebrow"><Sparkles size={15} /> VARIANT · ANNUAL FIRST</p><h3>A year to put AI to work.</h3><p>Practice analytics, experimentation, and AI workflows.</p></div><p className="preview-price">{dollars(inputs.priceB)} <small>/ year</small></p></div>}
    </section>
    <div className="two-col">
      <section className="panel compact-panel"><h2>Control A · Monthly</h2><div className="field-grid">
        <NumberField label="Visitors" value={inputs.nA} onChange={set('nA')} min={1} max={1e7} /><NumberField label="Conversion rate" value={inputs.rateA} onChange={set('rateA')} step={0.01} suffix="%" /><NumberField label="Monthly price" value={inputs.priceA} onChange={set('priceA')} max={10000} step={0.01} suffix="USD" />
      </div><p>{number(xA)} conversions after rounding to whole visitors.</p></section>
      <section className="panel compact-panel"><h2>Variant B · Annual</h2><div className="field-grid">
        <NumberField label="Visitors" value={inputs.nB} onChange={set('nB')} min={1} max={1e7} /><NumberField label="Conversion rate" value={inputs.rateB} onChange={set('rateB')} step={0.01} suffix="%" /><NumberField label="Annual price" value={inputs.priceB} onChange={set('priceB')} max={10000} step={0.01} suffix="USD" />
      </div><p>{number(xB)} conversions after rounding to whole visitors.</p></section>
    </div>
    {result && <section className="panel compact-panel">
      <h2>Conversion results</h2>
      <div className="experiment-bars" aria-label="Observed conversion rates">
        {[['A · Monthly', result.a], ['B · Annual', result.b]].map(([label, rate]) => <div key={label}><span>{label}</span><meter min={0} max={Math.max(0.01, result.a, result.b)} value={Number(rate)} aria-label={String(label)} /><strong>{pct(Number(rate))}</strong></div>)}
      </div>
      <div className="metric-grid compact-metrics">
        <Metric label="Absolute lift (B − A)" value={pp(result.delta)} hint="Observed conversion difference" />
        <Metric label="95% confidence interval" value={pp(result.lower) + ' to ' + pp(result.upper)} hint="Newcombe score interval" />
        <Metric label="Two-sided p-value" value={result.p === null ? '—' : result.p < 0.0001 ? '< 0.0001' : result.p.toFixed(4)} hint={result.z === null ? 'Sparse outcomes' : 'Pooled z = ' + result.z.toFixed(2)} />
      </div>
      <Notice kind={significant ? 'success' : 'info'}>{result.p === null ? 'Expected conversions or non-conversions are too sparse for the pooled z-test. Use the interval and collect more observations.' :
        significant ? 'The observed difference meets the 5% significance threshold. Compare the range of plausible effects with your minimum worthwhile lift.' :
          'The data offer insufficient evidence of a difference at the 5% threshold. Use the interval to decide which effects are still plausible.'}</Notice>
      <details><summary>Statistical method</summary><p>The pooled two-proportion z-test assumes independent assignments and a fixed analysis point. The 95% interval uses Wilson scores combined with Newcombe’s method. An interval and a test based on different approximations can disagree near the threshold. A design change and a price change in the same live experiment measure their combined effect.</p></details>
    </section>}
    <div className="two-col">
      <section className="panel compact-panel"><h2><Target size={20} /> Plan sample size</h2><p>Equal-sized groups, 5% two-sided significance, and 80% target power.</p>
        <div className="field-grid">
          <NumberField label="Target conversion rate" value={inputs.target} onChange={set('target')} min={0.01} max={99.99} step={0.01} suffix="%" />
          <NumberField label="Planned sample per variant" value={inputs.planSize} onChange={set('planSize')} min={1} max={1e8} />
        </div>
        {power ? <p>Required per variant <strong>{power.requiredPerArm === null ? 'Choose a detectable difference' : number(power.requiredPerArm)}</strong> · Estimated power <strong>{pct(power.power)}</strong></p> : <p>Choose a control conversion rate strictly between 0% and 100%.</p>}
      </section>
      <section className="panel compact-panel"><h2>12-month revenue impact</h2><p>Model one visitor cohort as if it had all seen each variant.</p>
        <div className="field-grid">
          <NumberField label="Cohort visitors" value={inputs.audience} onChange={set('audience')} min={0} max={1e8} />
          <NumberField label="Monthly churn" value={inputs.churn} onChange={set('churn')} step={0.1} suffix="%" />
        </div>
        <p>A <strong>{money(revenue.monthly)}</strong> · B <strong>{money(revenue.annual)}</strong> · Difference <strong>{money(revenue.annual - revenue.monthly)}</strong></p>
        <small>Annual subscribers contribute one full year. Monthly subscribers decay after the first month. Fees and refunds are excluded.</small>
      </section>
    </div>
    {testStoreEnabled && <section className="panel compact-panel"><h2>RevenueCat offering delivery</h2><p>Current offering for this demo customer <strong>{billing.offering?.identifier ?? 'Unavailable'}</strong>.</p><p>An offering override demonstrates how RevenueCat can serve a different paywall to one test identity. Sandbox transactions are excluded from native experiment conversion and revenue metrics.</p><div className="actions"><Link className="button secondary" to="/demo#customer">Inspect demo customer</Link><Link className="button secondary" to="/product/plans">Open the current paywall</Link></div></section>}
  </>
}
