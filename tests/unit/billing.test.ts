import { ErrorCode, PurchasesError, type CustomerInfo, type EntitlementInfo } from '@revenuecat/purchases-js'
import { describe, expect, it, vi } from 'vitest'
import { activeTestEntitlement, billingError, checkout, entitlementId } from '../../src/billing'

const base = { identifier: entitlementId, isActive: true, store: 'test_store', isSandbox: true, productIdentifier: 'aml_pro_monthly', expirationDate: new Date('2100-01-01') } as const
function info(patch: Partial<EntitlementInfo> = {}, active = true): CustomerInfo {
  const entitlement = { ...base, ...patch }
  return {
    entitlements: { active: active ? { [entitlementId]: entitlement } : {}, all: { [entitlementId]: entitlement } },
    subscriptionsByProductIdentifier: {},
  } as unknown as CustomerInfo
}

describe('entitlement verification with constructed SDK responses', () => {
  it('honors only the configured active Test Store entitlement', () => {
    expect(activeTestEntitlement(info())).toMatchObject(base)
    expect(activeTestEntitlement(null)).toBeNull()
    expect(activeTestEntitlement(info(), 'other-entitlement')).toBeNull()
    expect(activeTestEntitlement(info({}, false))).toBeNull()
    expect(activeTestEntitlement(info({ isActive: false }))).toBeNull()
    expect(activeTestEntitlement(info({ isSandbox: false }))).toBeNull()
    expect(activeTestEntitlement(info({ store: 'stripe' }))).toBeNull()
  })
  it('closes a stale expired grant and respects a confirmed grace period', () => {
    const cutoff = new Date('2025-01-01')
    const expired = info({ expirationDate: cutoff })
    expect(activeTestEntitlement(expired, entitlementId, +cutoff)).toBeNull()
    const grace = { ...expired, subscriptionsByProductIdentifier: { aml_pro_monthly: { gracePeriodExpiresDate: new Date('2025-01-02') } } } as unknown as CustomerInfo
    expect(activeTestEntitlement(grace, entitlementId, +cutoff)).not.toBeNull()
    expect(activeTestEntitlement(grace, entitlementId, +new Date('2025-01-02'))).toBeNull()
  })
})
describe('checkout behavior with mocked SDK actions', () => {
  it('unlocks only when the returned entitlement is verified', async () => {
    const action = vi.fn().mockResolvedValue({ customerInfo: info() })
    await expect(checkout(action)).resolves.toMatchObject({ notice: { kind: 'success' } })
    expect(action).toHaveBeenCalledOnce()
    await expect(checkout(async () => ({ customerInfo: info({}, false) }))).resolves.toMatchObject({ notice: { kind: 'error' } })
  })
  it('surfaces failure, cancellation, and network errors separately', async () => {
    for (const [code, kind, text] of [
      [ErrorCode.StoreProblemError, 'error', /did not complete/],
      [ErrorCode.UserCancelledError, 'info', /cancelled/],
      [ErrorCode.NetworkError, 'error', /could not be reached/],
    ] as const) {
      const action = vi.fn().mockRejectedValue(new PurchasesError(code))
      const result = await checkout(action)
      expect(result.customerInfo).toBeNull()
      expect(result.notice.kind).toBe(kind)
      expect(result.notice.text).toMatch(text)
    }
  })
  it('shows a recoverable error when the SDK bundle or a generic lookup fails', async () => {
    await expect(billingError(new TypeError('Failed to fetch dynamically imported module'), 'lookup')).resolves.toMatchObject({ kind: 'error', text: expect.stringContaining('could not be verified') })
    await expect(checkout(async () => { throw new Error('Unexpected failure') })).resolves.toMatchObject({ customerInfo: null, notice: { kind: 'error' } })
  })
  it('distinguishes configuration, purchase already owned, and pending', async () => {
    await expect(billingError(new PurchasesError(ErrorCode.InvalidCredentialsError), 'lookup')).resolves.toMatchObject({ text: expect.stringContaining('configuration') })
    await expect(billingError(new PurchasesError(ErrorCode.ProductAlreadyPurchasedError), 'checkout')).resolves.toMatchObject({ text: expect.stringContaining('already owned') })
    await expect(billingError(new PurchasesError(ErrorCode.PaymentPendingError), 'checkout')).resolves.toMatchObject({ text: expect.stringContaining('pending') })
  })
})
