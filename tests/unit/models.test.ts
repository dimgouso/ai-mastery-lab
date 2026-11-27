import { describe, expect, it } from 'vitest'
import { baseForecast, experiment, experimentRevenue, forecast, normalCdf, powerAnalysis, summarizeHistory, syntheticHistory } from '../../src/models'

describe('synthetic business analytics', () => {
  const history = syntheticHistory(new Date('2026-11-26T12:00:00Z'))
  it('builds coherent plan counts and dated segments', () => {
    expect(history).toHaveLength(36)
    expect(history[0].month).toBe('2025-11')
    expect(history.at(-1)?.month).toBe('2026-10')
    for (const row of history) {
      expect(row.monthly + row.annual).toBe(row.opening + row.acquired - row.churned)
    }
  })
  it('computes weighted KPIs and supports date and segment filters', () => {
    const row = history.find(item => item.month === '2025-11' && item.segment === 'Organic')!
    const result = summarizeHistory(history, 'Organic', row.month, row.month)
    expect(result.points).toHaveLength(1)
    expect(result.arr).toBeCloseTo(row.mrr * 12)
    expect(result.conversion).toBeCloseTo(row.acquired / row.exposed)
    expect(result.churn).toBeCloseTo(row.churned / row.opening)
    expect(result.ltv).toBeCloseTo(result.arpu / result.churn)
    const all = summarizeHistory(history, 'All channels', row.month, row.month)
    const month = history.filter(item => item.month === row.month)
    expect(all.conversion).toBeCloseTo(month.reduce((sum, item) => sum + item.acquired, 0) / month.reduce((sum, item) => sum + item.exposed, 0))
    expect(summarizeHistory(history, 'Referral', '2026-02', '2025-12').points).toHaveLength(0)
  })
})
describe('experiment math', () => {
  it('returns the expected pooled z-test and a positive Newcombe interval for 5% vs 7% among 2,000 users per arm', () => {
    const result = experiment(2000, 100, 2000, 140)!
    expect(result.delta).toBeCloseTo(0.02)
    expect(result.z).toBeCloseTo(2.663, 3)
    expect(result.p).toBeCloseTo(0.007745, 5)
    expect(result.lower).toBeGreaterThan(0)
    expect(result.upper).toBeGreaterThan(result.delta)
  })
  it('handles identical, sparse and invalid outcomes', () => {
    expect(normalCdf(0)).toBeCloseTo(0.5)
    expect(experiment(200, 40, 200, 40)?.p).toBe(1)
    expect(experiment(10, 0, 10, 2)?.p).toBeNull()
    expect(experiment(10, 0, 10, 2)?.lower).toBeLessThan(0)
    expect(experiment(10, 11, 10, 5)).toBeNull()
  })
  it('estimates sample sizes and achieved power', () => {
    const result = powerAnalysis(0.05, 0.06, 10000)!
    expect(result.requiredPerArm).toBe(8158)
    expect(result.power).toBeGreaterThan(0.8)
    expect(powerAnalysis(0.05, 0.05, 1000)?.requiredPerArm).toBeNull()
    expect(powerAnalysis(0, 0.05, 1000)).toBeNull()
  })
  it('handles total monthly churn and no monthly churn as extremes', () => {
    expect(experimentRevenue(1000, 0.1, 0.05, 10, 90, 0)).toEqual({ monthly: 12000, annual: 4500 })
    expect(experimentRevenue(1000, 0.1, 0.05, 10, 90, 1)).toEqual({ monthly: 1000, annual: 4500 })
  })
})
describe('revenue simulator', () => {
  it('does not convert retained users again and tracks monthly churn', () => {
    const result = forecast({ users: 100, growth: 0, conversion: 10, churn: 20, monthlyPrice: 10, annualPrice: 120, annualShare: 0 }, 2)
    expect(result[0]).toMatchObject({ subscribers: 10, mrr: 100, arr: 1200, revenue: 100, cash: 100 })
    expect(result[1].subscribers).toBeCloseTo(17.2)
    expect(result[1].revenue).toBeCloseTo(272)
  })
  it('recognizes annual revenue monthly and bills a surviving annual cohort at month 13', () => {
    const result = forecast({ users: 100, growth: 0, conversion: 100, churn: 0, monthlyPrice: 10, annualPrice: 120, annualShare: 100 }, 36)
    expect(result[0]).toMatchObject({ annual: 100, mrr: 1000, cash: 12000 })
    expect(result[11]).toMatchObject({ annual: 100, revenue: 12000, cash: 12000 })
    expect(result[12]).toMatchObject({ annual: 100, revenue: 13000, cash: 24000 })
    expect(result[35]).toMatchObject({ annual: 100, revenue: 36000, cash: 36000 })
  })
  it('applies annual churn only at renewals and handles no audience', () => {
    const result = forecast({ ...baseForecast, annualShare: 100, churn: 100 }, 13)
    const first = result[0].annual
    const additions = result[12].annual - result[11].annual + first
    expect(result[12].annual).toBeCloseTo(result[11].annual - first + additions)
    expect(result[12].cash - result[11].cash).toBeCloseTo(additions * baseForecast.annualPrice)
    const zero = forecast({ ...baseForecast, users: 0 }, 36)
    expect(zero.at(-1)).toMatchObject({ month: 36, subscribers: 0, mrr: 0, arr: 0, revenue: 0, cash: 0 })
  })
})
