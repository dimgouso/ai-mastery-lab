import { Calculator, LineChart, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { TrendChart } from './charts'
import { Metric, NumberField, PageTitle } from './components'
import { baseForecast, forecast, money, number, scenarios, type ForecastInputs } from './models'

const fields: { key: keyof ForecastInputs; label: string; max: number; min?: number; step?: number; suffix?: string }[] = [
  { key: 'users', label: 'Monthly active users', max: 1e8 },
  { key: 'growth', label: 'Monthly audience growth', min: -50, max: 100, step: 0.1, suffix: '%' },
  { key: 'conversion', label: 'Free-to-paid conversion', max: 100, step: 0.1, suffix: '%' },
  { key: 'monthlyPrice', label: 'Monthly subscription price', max: 1e5, step: 0.01, suffix: 'USD' },
  { key: 'annualPrice', label: 'Annual subscription price', max: 1e5, step: 0.01, suffix: 'USD' },
  { key: 'churn', label: 'Monthly churn', max: 100, step: 0.1, suffix: '%' },
  { key: 'annualShare', label: 'Annual-plan adoption', max: 100, step: 0.1, suffix: '%' },
]
const metrics = { mrr: 'MRR', arr: 'ARR', subscribers: 'Paid subscribers', revenue: 'Cumulative revenue', cash: 'Cumulative cash' } as const
export function Simulator() {
  const [inputs, setInputs] = useState(baseForecast)
  const [horizon, setHorizon] = useState(12)
  const [scenario, setScenario] = useState('Baseline')
  const [metric, setMetric] = useState<keyof typeof metrics>('mrr')
  const all = forecast(inputs, 36)
  const selected = all.slice(0, horizon)
  const end = selected[selected.length - 1]
  return <>
    <PageTitle eyebrow="PRODUCT LABS" title="Revenue simulator" description="Build a subscription forecast from acquisition, retention, and pricing assumptions." />
    <div className="billing-mode"><Calculator size={17} /> Synthetic scenario model · projected outcomes depend on the assumptions you enter.</div>
    <div className="forecast-layout">
      <section className="panel compact-panel"><div className="section-heading"><div><h2>Model assumptions</h2><p>Changes update the forecast immediately.</p></div><button className="icon-button" aria-label="Reset assumptions" onClick={() => { setInputs(baseForecast); setScenario('Baseline') }}><RotateCcw size={18} /></button></div>
        <label className="number-field">Scenario<select value={scenario} onChange={event => {
          const choice = event.target.value
          setScenario(choice)
          if (choice in scenarios) setInputs(scenarios[choice as keyof typeof scenarios])
        }}><option>Conservative</option><option>Baseline</option><option>Upside</option><option>Custom</option></select></label>
        <div className="field-grid">{fields.map(({ key, ...props }) => <NumberField key={key} {...props} value={inputs[key]} onChange={value => {
          setInputs(current => ({ ...current, [key]: value }))
          setScenario('Custom')
        }} />)}</div>
      </section>
      <section className="panel compact-panel"><div className="section-heading"><div><h2><LineChart size={22} /> Forecast</h2><p>Projected through month {horizon}</p></div>
        <div className="segmented" aria-label="Forecast horizon">{[12, 24, 36].map(value => <button key={value} aria-pressed={horizon === value} onClick={() => setHorizon(value)}>{value} mo</button>)}</div></div>
        <label className="chart-select">Chart metric <select value={metric} onChange={event => setMetric(event.target.value as keyof typeof metrics)}>{Object.entries(metrics).map(([key, label]) => <option value={key} key={key}>{label}</option>)}</select></label>
        <TrendChart points={selected} dataKey={metric} label={metrics[metric]} moneyAxis={metric !== 'subscribers'} />
        <div className="metric-grid compact-metrics">
          <Metric label="Paid subscribers" value={number(end.subscribers)} hint={'Month ' + horizon} />
          <Metric label="MRR" value={money(end.mrr)} hint="Monthly run rate" />
          <Metric label="ARR" value={money(end.arr)} hint="Annualized run rate" />
          <Metric label="Cumulative revenue" value={money(end.revenue)} hint="Recognized across the horizon" />
        </div>
      </section>
    </div>
    <section className="panel compact-panel"><h2>Milestones</h2><div className="table-scroll"><table>
      <thead><tr><th scope="col">Horizon</th><th scope="col">Subscribers</th><th scope="col">MRR</th><th scope="col">ARR</th><th scope="col">Cumulative revenue</th><th scope="col">Cumulative cash</th></tr></thead>
      <tbody>{[12, 24, 36].map(month => { const point = all[month - 1]; return <tr key={month}><th scope="row">{month} months</th><td>{number(point.subscribers)}</td><td>{money(point.mrr)}</td><td>{money(point.arr)}</td><td>{money(point.revenue)}</td><td>{money(point.cash)}</td></tr> })}</tbody>
    </table></div>
    <details><summary>How the forecast works</summary><ul className="prose-list">
      <li>The simulation starts with no subscribers. The audience grows geometrically. Conversion applies each month to active users after subtracting retained subscribers, with a floor of zero.</li>
      <li>Monthly cohorts renew with 1 minus monthly churn. Annual cohorts renew at months 13, 25, and so on, with twelve months of equivalent retention. Annual subscriptions accrue no modeled churn between renewals.</li>
      <li>MRR is monthly subscribers times monthly price, plus annual subscribers times the annual price divided by 12. ARR is 12 times MRR. Recognized revenue accumulates each month’s MRR.</li>
      <li>Modeled cash collects a full annual charge when the annual cohort starts or renews. The model excludes taxes, fees, discounts, and refunds and retains fractions internally as expected subscriber counts.</li>
    </ul></details></section>
  </>
}
