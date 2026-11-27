export const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
export const dollars = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
export const number = (value: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value)
export const pct = (rate: number) => new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 2 }).format(rate)

export const baseForecast = { users: 12000, growth: 4, conversion: 4.5, monthlyPrice: 9.99, annualPrice: 79.99, churn: 5, annualShare: 30 }
export type ForecastInputs = typeof baseForecast
export const scenarios = {
  Conservative: { ...baseForecast, growth: 1.5, conversion: 3, churn: 7 },
  Baseline: baseForecast,
  Upside: { ...baseForecast, growth: 7, conversion: 6, churn: 3, annualShare: 42 },
}
export function forecast(inputs: ForecastInputs, months: number) {
  const growth = inputs.growth / 100
  const churn = inputs.churn / 100
  const annualShare = inputs.annualShare / 100
  const annualRetention = (1 - churn) ** 12
  const annualCohorts = Array<number>(12).fill(0)
  let monthly = 0
  let revenue = 0
  let cash = 0
  return Array.from({ length: months }, (_, index) => {
    const audience = inputs.users * (1 + growth) ** index
    const slot = index % 12
    const recurringAnnual = annualCohorts[slot] * annualRetention
    const annualOtherCohorts = annualCohorts.reduce((sum, value, position) => position === slot ? sum : sum + value, 0)
    const monthlyRetained = monthly * (1 - churn)
    const eligible = Math.max(0, audience - monthlyRetained - annualOtherCohorts - recurringAnnual)
    const newPaid = eligible * inputs.conversion / 100
    monthly = monthlyRetained + newPaid * (1 - annualShare)
    annualCohorts[slot] = recurringAnnual + newPaid * annualShare
    const annual = annualOtherCohorts + annualCohorts[slot]
    const mrr = monthly * inputs.monthlyPrice + annual * inputs.annualPrice / 12
    revenue += mrr
    cash += monthly * inputs.monthlyPrice + annualCohorts[slot] * inputs.annualPrice
    return { month: index + 1, label: 'M' + (index + 1), audience, subscribers: monthly + annual, monthly, annual, mrr, arr: mrr * 12, revenue, cash }
  })
}

export type Segment = 'Organic' | 'Paid acquisition' | 'Referral'
type Month = { month: string; label: string; segment: Segment; exposed: number; opening: number; acquired: number; churned: number; monthly: number; annual: number; mrr: number }
export function syntheticHistory(end = new Date()) {
  const segments: Segment[] = ['Organic', 'Paid acquisition', 'Referral']
  const rows: Month[] = []
  segments.forEach((segment, group) => {
    let monthly = [207, 93, 65][group]
    let annual = [81, 24, 51][group]
    for (let index = 0; index < 12; index++) {
      const date = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() - 12 + index, 1))
      const exposed = Math.round(([1200, 960, 410][group] + index * [91, 132, 63][group]) * (1 + 0.11 * Math.sin(index + group)))
      const acquired = Math.round(exposed * ([0.052, 0.032, 0.078][group] + 0.006 * Math.sin(index / 2 + group)))
      const opening = monthly + annual
      const monthlyLost = Math.round(monthly * ([0.047, 0.067, 0.034][group] + 0.008 * Math.cos(index + group)))
      const annualLost = Math.round(annual * [0.025, 0.035, 0.02][group])
      const annualNew = Math.round(acquired * [0.31, 0.21, 0.44][group])
      monthly += acquired - annualNew - monthlyLost
      annual += annualNew - annualLost
      rows.push({
        month: date.toISOString().slice(0, 7), label: date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }), segment,
        exposed, opening, acquired, churned: monthlyLost + annualLost, monthly, annual, mrr: monthly * 9.99 + annual * 79.99 / 12,
      })
    }
  })
  return rows
}
export function summarizeHistory(rows: Month[], segment: string, from: string, to: string) {
  const monthly = new Map<string, Omit<Month, 'segment'>>()
  let exposed = 0, acquired = 0, opening = 0, churned = 0
  for (const row of rows) {
    if ((segment !== 'All channels' && row.segment !== segment) || row.month < from || row.month > to) continue
    const existing = monthly.get(row.month)
    monthly.set(row.month, {
      month: row.month, label: row.label,
      exposed: (existing?.exposed ?? 0) + row.exposed,
      opening: (existing?.opening ?? 0) + row.opening,
      acquired: (existing?.acquired ?? 0) + row.acquired,
      churned: (existing?.churned ?? 0) + row.churned,
      monthly: (existing?.monthly ?? 0) + row.monthly,
      annual: (existing?.annual ?? 0) + row.annual,
      mrr: (existing?.mrr ?? 0) + row.mrr,
    })
    exposed += row.exposed
    acquired += row.acquired
    opening += row.opening
    churned += row.churned
  }
  const points = [...monthly.values()].sort((a, b) => a.month.localeCompare(b.month))
  const last = points.at(-1)
  const active = (last?.monthly ?? 0) + (last?.annual ?? 0)
  const mrr = last?.mrr ?? 0
  const conversion = exposed ? acquired / exposed : 0
  const churn = opening ? churned / opening : 0
  const arpu = active ? mrr / active : 0
  return { points, last, active, mrr, arr: mrr * 12, conversion, churn, arpu, ltv: churn ? arpu / churn : null }
}

// Abramowitz–Stegun 26.2.17 approximation (absolute error below 7.5e-8).
export function normalCdf(z: number) {
  const x = Math.abs(z)
  const t = 1 / (1 + 0.2316419 * x)
  const tail = Math.exp(-(x ** 2) / 2) / Math.sqrt(2 * Math.PI) *
    t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
  return z >= 0 ? 1 - tail : tail
}
const alphaZ = 1.959963984540054
const powerZ = 0.8416212335729143
const variance = (p: number) => p * (1 - p)

export function experiment(nA: number, xA: number, nB: number, xB: number) {
  if (![nA, xA, nB, xB].every(Number.isSafeInteger) || nA <= 0 || nB <= 0 || xA < 0 || xB < 0 || xA > nA || xB > nB) return null
  const a = xA / nA, b = xB / nB, delta = b - a
  const pooled = (xA + xB) / (nA + nB)
  // Sparse outcomes use Wilson/Newcombe intervals and omit the unreliable z-test.
  const expected = [nA * pooled, nA * (1 - pooled), nB * pooled, nB * (1 - pooled)]
  const z = expected.every(count => count >= 5) ? delta / Math.sqrt(variance(pooled) * (1 / nA + 1 / nB)) : null
  const p = z === null ? null : Math.min(1, 2 * normalCdf(-Math.abs(z)))
  const wilson = (rate: number, n: number) => {
    const weight = 1 + alphaZ ** 2 / n
    const center = (rate + alphaZ ** 2 / (2 * n)) / weight
    const radius = alphaZ * Math.sqrt(variance(rate) / n + alphaZ ** 2 / (4 * n ** 2)) / weight
    return [center - radius, center + radius]
  }
  const [loA, hiA] = wilson(a, nA)
  const [loB, hiB] = wilson(b, nB)
  return { a, b, delta, z, p, lower: delta - Math.hypot(b - loB, hiA - a), upper: delta + Math.hypot(hiB - b, a - loA) }
}

export function powerAnalysis(baseline: number, target: number, perArm: number) {
  if (!Number.isFinite(baseline) || !Number.isFinite(target) || baseline <= 0 || baseline >= 1 || target <= 0 || target >= 1 || perArm < 1 || !Number.isSafeInteger(perArm)) return null
  const diff = Math.abs(target - baseline)
  if (diff === 0) return { requiredPerArm: null, power: 0.05 }
  const common = (baseline + target) / 2
  const nullSD = Math.sqrt(2 * variance(common))
  const altSD = Math.sqrt(variance(baseline) + variance(target))
  const required = ((alphaZ * nullSD + powerZ * altSD) / diff) ** 2
  const requiredPerArm = Number.isSafeInteger(Math.ceil(required)) ? Math.ceil(required) : null
  const signal = Math.sqrt(perArm) * diff
  const power = normalCdf((signal - alphaZ * nullSD) / altSD) + normalCdf((-signal - alphaZ * nullSD) / altSD)
  return { requiredPerArm, power }
}
export function experimentRevenue(visitors: number, monthlyRate: number, annualRate: number, monthlyPrice: number, annualPrice: number, churn: number) {
  let billedMonths = 0
  for (let month = 0; month < 12; month++) billedMonths += (1 - churn) ** month
  return { monthly: visitors * monthlyRate * monthlyPrice * billedMonths, annual: visitors * annualRate * annualPrice }
}
