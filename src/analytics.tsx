import { ArrowRight, ChartNoAxesCombined, Database, FlaskConical, PieChart } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { TrendChart } from './charts'
import { Metric, Notice, PageTitle } from './components'
import { dollars, money, number, pct, summarizeHistory, syntheticHistory } from './models'
import { CustomerInspector } from './product-demo'

const channels = ['All channels', 'Organic', 'Paid acquisition', 'Referral']
export function Analytics() {
  const [dataMode, setDataMode] = useState('synthetic')
  const rows = useMemo(() => syntheticHistory(), [])
  const months = [...new Set(rows.map(row => row.month))]
  const [from, setFrom] = useState(months[0])
  const [to, setTo] = useState(months.at(-1)!)
  const [segment, setSegment] = useState(channels[0])
  const [growth, setGrowth] = useState(3)
  const data = summarizeHistory(rows, segment, from, to)
  const monthlyShare = data.active && data.last ? data.last.monthly / data.active : 0
  return <>
    <PageTitle eyebrow="PRODUCT LABS" title="Business intelligence" description="Explore recurring revenue, acquisition, and retention." />
    <div className="mode-switch" aria-label="Dashboard data source"><button aria-pressed={dataMode === 'synthetic'} onClick={() => setDataMode('synthetic')}><Database size={17} /> Synthetic Business Analytics</button><button aria-pressed={dataMode === 'test'} onClick={() => setDataMode('test')}><FlaskConical size={17} /> RevenueCat Test Data</button></div>
    {dataMode === 'test' ? <>
      <Notice><strong>RevenueCat Test Data</strong><p>Actual sandbox CustomerInfo for the selected demo customer. Open the RevenueCat dashboard in sandbox mode for project-wide transaction history.</p></Notice>
      <CustomerInspector />
    </> : <>
      <div className="panel filter-bar"><span className="badge positive">Synthetic dataset</span>
        <label>From <select aria-label="From" value={from} onChange={event => setFrom(event.target.value)}>{months.map(month => <option key={month}>{month}</option>)}</select></label>
        <label>Through <select aria-label="Through" value={to} onChange={event => setTo(event.target.value)}>{months.map(month => <option key={month}>{month}</option>)}</select></label>
        <label>Acquisition segment <select aria-label="Acquisition segment" value={segment} onChange={event => setSegment(event.target.value)}>{channels.map(channel => <option key={channel}>{channel}</option>)}</select></label>
      </div>
      {data.points.length === 0 ? <Notice kind="error">Choose a start month on or before the end month.</Notice> : <>
        <div className="metric-grid">
          <Metric label="Monthly recurring revenue" value={money(data.mrr)} hint="Last selected month" />
          <Metric label="Annual recurring revenue" value={money(data.arr)} hint="Monthly run rate × 12" />
          <Metric label="Active subscribers" value={number(data.active)} hint="Monthly and annual plans" />
          <Metric label="Conversion rate" value={pct(data.conversion)} hint="Paid starts / paywall exposures" />
          <Metric label="Subscriber churn" value={pct(data.churn)} hint="Losses / opening subscriber-months" />
          <Metric label="ARPU" value={dollars(data.arpu)} hint="Monthly revenue per active subscriber" />
          <Metric label="Estimated LTV" value={data.ltv === null ? '—' : dollars(data.ltv)} hint="ARPU / churn · steady state" />
        </div>
        <div className="analytics-grid">
          <section className="panel compact-panel"><div className="section-heading"><div><h2>MRR over time</h2><p>USD · monthly normalized recurring revenue</p></div><ChartNoAxesCombined size={22} /></div><TrendChart points={data.points} dataKey="mrr" label="MRR" />
            <details><summary>View monthly MRR as a table</summary><div className="table-scroll"><table><thead><tr><th scope="col">Month</th><th scope="col">MRR</th><th scope="col">Active subscribers</th></tr></thead><tbody>{data.points.map(point => <tr key={point.month}><th scope="row">{point.month}</th><td>{money(point.mrr)}</td><td>{number(point.monthly + point.annual)}</td></tr>)}</tbody></table></div></details>
          </section>
          <section className="panel compact-panel"><div className="section-heading"><div><h2>Plan distribution</h2><p>Latest selected month</p></div><PieChart size={22} /></div>
            <div className="plan-donut" style={{ background: 'conic-gradient(var(--chart) ' + monthlyShare * 100 + '%, var(--chart-secondary) 0)' }} aria-hidden="true"><div><strong>{number(data.active)}</strong><small>Subscribers</small></div></div>
            <ul className="chart-legend"><li><i />Monthly <strong>{number(data.last?.monthly ?? 0)} · {pct(monthlyShare)}</strong></li><li><i />Annual <strong>{number(data.last?.annual ?? 0)} · {pct(1 - monthlyShare)}</strong></li></ul>
          </section>
        </div>
        <section className="panel compact-panel"><div className="section-heading"><div><h2>Revenue forecast</h2><p>Extrapolate the selected month’s MRR with a constant net growth assumption.</p></div><Link to="/simulator" className="button secondary">Open cohort simulator <ArrowRight size={15} /></Link></div>
          <label className="range-field">Net monthly MRR growth <strong>{growth}%</strong><input type="range" min={-10} max={20} step={0.5} value={growth} onChange={event => setGrowth(event.target.valueAsNumber)} /></label>
          <p className="projection-line">In 12 months <strong>{money(data.mrr * (1 + growth / 100) ** 12)} MRR</strong></p>
          <details><summary>Metric definitions and limitations</summary><p>MRR uses the final month’s active plan counts and converts annual prices to monthly equivalents. ARR annualizes that run rate. Conversion pools eligible paywall impressions across months and channels. Churn divides losses by opening subscriber-months. ARPU refers to paid subscribers. LTV assumes stable churn and ARPU and excludes cost and discounting. All values on this view are synthetic.</p></details>
        </section>
      </>}
    </>}
  </>
}
