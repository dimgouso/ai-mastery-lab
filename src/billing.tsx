import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { CustomerInfo, Offering, Package, PurchaseResult, Purchases } from '@revenuecat/purchases-js'
import { readLocal, writeLocal } from './storage'

const key = import.meta.env.VITE_REVENUECAT_TEST_API_KEY?.trim() ?? ''
export const testStoreEnabled = /^test_[a-zA-Z0-9_.-]+$/.test(key)
export const hostedPaywallEnabled = import.meta.env.VITE_REVENUECAT_HOSTED_PAYWALL === 'true'
export const entitlementId = import.meta.env.VITE_REVENUECAT_ENTITLEMENT_ID?.trim() || 'premium'

export interface SdkEvent {
  id: string
  at: string
  op: 'configure' | 'getOfferings' | 'getCustomerInfo' | 'changeUser' | 'purchase' | 'presentPaywall'
  status: 'ok' | 'info' | 'error'
  ms: number
  summary: string
}

export interface SavedIdentity {
  id: string
  lastStatus: 'Pro active' | 'Free' | 'Unverified'
  seenAt: string
}

export function activeTestEntitlement(info: CustomerInfo | null, id = entitlementId, now = Date.now()) {
  const entitlement = info?.entitlements.active[id]
  const grace = entitlement && info?.subscriptionsByProductIdentifier[entitlement.productIdentifier]?.gracePeriodExpiresDate
  return entitlement?.isActive && entitlement.isSandbox && entitlement.store === 'test_store' &&
    (entitlement.expirationDate === null || Math.max(entitlement.expirationDate.getTime(), grace?.getTime() ?? 0) > now)
    ? entitlement : null
}

function genericBillingError(operation: 'checkout' | 'lookup' | 'catalog') {
  if (operation === 'checkout') return { kind: 'error' as const, text: 'Checkout did not complete. You can try again or refresh subscription status.' }
  return { kind: 'error' as const, text: operation === 'lookup' ? 'Subscription status could not be verified. Try refreshing.' : 'RevenueCat could not load the current offering. Check the catalog or try again.' }
}

export async function billingError(error: unknown, operation: 'checkout' | 'lookup' | 'catalog') {
  if (!(error instanceof Error) || !('errorCode' in error)) return genericBillingError(operation)
  const { ErrorCode, PurchasesError } = await import('@revenuecat/purchases-js')
  const code = error instanceof PurchasesError ? error.errorCode : undefined
  if (code === ErrorCode.UserCancelledError) return { kind: 'info' as const, text: 'Checkout cancelled. Your subscription is unchanged.' }
  if (code === ErrorCode.NetworkError) return { kind: 'error' as const, text: 'RevenueCat could not be reached. Reconnect and try again.' }
  if (code === ErrorCode.InvalidCredentialsError || code === ErrorCode.ConfigurationError) {
    return { kind: 'error' as const, text: 'RevenueCat rejected the configuration. Check the public Test Store key and current offering.' }
  }
  if (code === ErrorCode.ProductAlreadyPurchasedError) {
    return { kind: 'info' as const, text: 'This product is already owned. Refresh subscription status to check access.' }
  }
  if (code === ErrorCode.PaymentPendingError) {
    return { kind: 'info' as const, text: 'The purchase is pending. Refresh subscription status when it is confirmed.' }
  }
  return genericBillingError(operation)
}

export async function checkout(action: () => Promise<Pick<PurchaseResult, 'customerInfo'>>) {
  try {
    const { customerInfo } = await action()
    return {
      customerInfo,
      notice: activeTestEntitlement(customerInfo)
        ? { kind: 'success' as const, text: 'Test purchase confirmed. Pro access is active.' }
        : { kind: 'error' as const, text: 'The checkout returned successfully, but the Test Store entitlement is inactive. Check product attachments and Sandbox Testing Access.' },
    }
  } catch (error) {
    return { customerInfo: null, notice: await billingError(error, 'checkout') }
  }
}

const idStorage = 'aml:test-customer:v1'
const savedIdsStorage = 'aml:saved-customers:v1'
const validDemoId = (value: unknown): value is string => typeof value === 'string' && /^aml-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)

function initialId() {
  const existing = readLocal<unknown>(idStorage, null)
  const id = validDemoId(existing) ? existing : 'aml-' + crypto.randomUUID()
  writeLocal(idStorage, id)
  return id
}

function nowTime() {
  return new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date())
}

function readSavedIdentities(currentId: string): SavedIdentity[] {
  const raw = readLocal<unknown>(savedIdsStorage, [])
  const list = Array.isArray(raw)
    ? raw.filter((item): item is SavedIdentity => Boolean(item && typeof item === 'object' && validDemoId((item as SavedIdentity).id)))
    : []
  if (list.some(item => item.id === currentId)) return list.slice(0, 5)
  const next: SavedIdentity[] = [{ id: currentId, lastStatus: 'Unverified' as const, seenAt: nowTime() }, ...list].slice(0, 5)
  writeLocal(savedIdsStorage, next)
  return next
}

let client: Promise<Purchases> | undefined
function getClient(id: string) {
  if (!client) {
    client = import('@revenuecat/purchases-js').then(({ Purchases: SDK }) =>
      SDK.isConfigured() ? SDK.getSharedInstance() : SDK.configure({ apiKey: key, appUserId: id }),
    ).catch(error => { client = undefined; throw error })
  }
  return client
}

type Notice = { kind: 'info' | 'error' | 'success'; text: string }
interface Billing {
  userId: string
  busy: 'refresh' | 'switch' | 'checkout' | null
  info: CustomerInfo | null
  active: boolean
  offering: Offering | null
  notice: Notice | null
  catalogError: string
  customerError: string
  events: SdkEvent[]
  savedIds: SavedIdentity[]
  clearEvents: () => void
  refresh: () => Promise<void>
  switchUser: (id: string) => Promise<void>
  buy: (pkg: Package) => Promise<void>
  showHosted: (target: HTMLElement) => Promise<void>
}
const BillingContext = createContext<Billing | null>(null)

export function BillingProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState(initialId)
  const initialUser = useRef(userId)
  const [info, setInfo] = useState<CustomerInfo | null>(null)
  const [offering, setOffering] = useState<Offering | null>(null)
  const [notice, setNotice] = useState<Notice | null>(null)
  const [catalogError, setCatalogError] = useState('')
  const [customerError, setCustomerError] = useState('')
  const [busy, setBusy] = useState<Billing['busy']>(null)
  const [clock, setClock] = useState(Date.now)
  const [events, setEvents] = useState<SdkEvent[]>([])
  const [savedIds, setSavedIds] = useState<SavedIdentity[]>(() => readSavedIdentities(initialUser.current))
  const operation = useRef(false)

  const recordEvent = useCallback((op: SdkEvent['op'], status: SdkEvent['status'], ms: number, summary: string) => {
    setEvents(prev => [{ id: crypto.randomUUID(), at: nowTime(), op, status, ms: Math.max(0, Math.round(ms)), summary }, ...prev].slice(0, 20))
  }, [])

  const rememberIdentity = useCallback((id: string, lastStatus: SavedIdentity['lastStatus']) => {
    setSavedIds(prev => {
      const next: SavedIdentity[] = [{ id, lastStatus, seenAt: nowTime() }, ...prev.filter(item => item.id !== id)].slice(0, 5)
      writeLocal(savedIdsStorage, next)
      return next
    })
  }, [])

  const synchronize = useCallback(async (id: string, switching = false, background = false) => {
    if (operation.current) return
    if (switching) {
      if (!validDemoId(id)) { setNotice({ kind: 'error', text: 'Enter an AI Mastery Lab demo ID beginning with aml-.' }); return }
      setUserId(id)
      writeLocal(idStorage, id)
      setInfo(null)
      setOffering(null)
      setCatalogError('')
      setCustomerError('')
      setNotice(null)
      rememberIdentity(id, 'Unverified')
    }
    if (!testStoreEnabled) {
      if (!background) recordEvent('configure', 'info', 0, 'Test Store SDK key not configured — running in offline demo mode.')
      return
    }
    operation.current = true
    if (!background) {
      setBusy(switching ? 'switch' : 'refresh')
      setNotice(null)
    }
    const t0 = performance.now()
    try {
      const sdk = await getClient(id)
      const isChange = sdk.getAppUserId() !== id
      let customer: Promise<CustomerInfo>
      if (isChange) {
        customer = sdk.changeUser(id)
        await customer.catch(() => undefined)
      } else {
        customer = sdk.getCustomerInfo()
      }
      if (!background) sdk.invalidateOfferingsCache()
      const [customerResult, catalogResult] = await Promise.allSettled([
        customer,
        background ? Promise.resolve(null) : sdk.getOfferings(),
      ])
      const elapsed = performance.now() - t0
      const resolvedInfo = customerResult.status === 'fulfilled' ? customerResult.value : null
      setInfo(resolvedInfo)
      setCustomerError(customerResult.status === 'rejected' ? (await billingError(customerResult.reason, 'lookup')).text : '')
      const entActive = Boolean(activeTestEntitlement(resolvedInfo, entitlementId))
      rememberIdentity(id, resolvedInfo ? (entActive ? 'Pro active' : 'Free') : 'Unverified')
      if (!background) {
        recordEvent(
          isChange ? 'changeUser' : 'getCustomerInfo',
          resolvedInfo ? 'ok' : 'error',
          elapsed,
          resolvedInfo
            ? `${id.slice(0, 12)}… · ${entitlementId}: ${entActive ? 'active' : 'inactive'}`
            : 'CustomerInfo lookup failed',
        )
        const currentOffering = catalogResult.status === 'fulfilled' ? catalogResult.value?.current ?? null : null
        setOffering(currentOffering)
        setCatalogError(catalogResult.status === 'rejected'
          ? (await billingError(catalogResult.reason, 'catalog')).text
          : currentOffering ? '' : 'No current offering is available. Make an offering current and attach Test Store products to its packages.')
        recordEvent(
          'getOfferings',
          currentOffering ? 'ok' : 'error',
          elapsed,
          currentOffering
            ? `Offering “${currentOffering.identifier}” (${currentOffering.availablePackages.length} packages)`
            : 'No current offering returned',
        )
      }
      setClock(Date.now())
    } catch (error) {
      const elapsed = performance.now() - t0
      setInfo(null)
      setOffering(null)
      setCustomerError((await billingError(error, 'lookup')).text)
      setCatalogError((await billingError(error, 'catalog')).text)
      if (!background) recordEvent('configure', 'error', elapsed, 'SDK initialization or network request failed')
    } finally {
      operation.current = false
      setBusy(null)
    }
  }, [recordEvent, rememberIdentity])

  useEffect(() => {
    void synchronize(initialUser.current)
  }, [synchronize])

  useEffect(() => {
    if (!testStoreEnabled) return
    const refreshVisible = () => {
      setClock(Date.now())
      if (document.visibilityState === 'visible') void synchronize(userId, false, true)
    }
    document.addEventListener('visibilitychange', refreshVisible)
    const poll = window.setInterval(refreshVisible, 30_000)
    return () => { document.removeEventListener('visibilitychange', refreshVisible); window.clearInterval(poll) }
  }, [synchronize, userId])

  const active = activeTestEntitlement(info, entitlementId, clock)
  useEffect(() => {
    if (!active?.expirationDate) return
    const grace = info?.subscriptionsByProductIdentifier[active.productIdentifier]?.gracePeriodExpiresDate?.getTime() ?? 0
    const remaining = Math.max(active.expirationDate.getTime(), grace) - Date.now()
    const timer = window.setTimeout(() => {
      setClock(Date.now())
      void synchronize(userId, false, true)
    }, Math.min(Math.max(remaining + 20, 0), 2_147_483_647))
    return () => window.clearTimeout(timer)
  }, [active, info, userId, synchronize])

  async function runCheckout(action: (sdk: Purchases) => Promise<PurchaseResult>, op: 'purchase' | 'presentPaywall') {
    if (!testStoreEnabled || operation.current || active || customerError || !info || !offering) return
    operation.current = true
    setBusy('checkout')
    setNotice(null)
    const t0 = performance.now()
    try {
      const sdk = await getClient(userId)
      const result = await checkout(() => action(sdk))
      const elapsed = performance.now() - t0
      if (result.customerInfo) {
        setInfo(result.customerInfo)
        setCustomerError('')
        setClock(Date.now())
        const entActive = Boolean(activeTestEntitlement(result.customerInfo, entitlementId))
        rememberIdentity(userId, entActive ? 'Pro active' : 'Free')
      }
      recordEvent(op, result.notice.kind === 'success' ? 'ok' : result.notice.kind, elapsed, result.notice.text)
      setNotice(result.notice)
    } catch (error) {
      const err = await billingError(error, 'checkout')
      recordEvent(op, err.kind === 'info' ? 'info' : 'error', performance.now() - t0, err.text)
      setNotice(err)
    } finally {
      operation.current = false
      setBusy(null)
    }
  }

  return <BillingContext.Provider value={{
    userId, info, offering, active: Boolean(active), busy, notice, catalogError, customerError,
    events, savedIds,
    clearEvents: () => setEvents([]),
    refresh: () => synchronize(userId),
    switchUser: id => id === userId ? synchronize(userId) : synchronize(id, true),
    buy: pkg => runCheckout(sdk => sdk.purchase({ rcPackage: pkg }), 'purchase'),
    showHosted: target => hostedPaywallEnabled && offering?.hasPaywall
      ? runCheckout(sdk => sdk.presentPaywall({ offering, htmlTarget: target, onBack: close => close() }), 'presentPaywall')
      : Promise.resolve(),
  }}>{children}</BillingContext.Provider>
}

export function useBilling() {
  const billing = useContext(BillingContext)
  if (!billing) throw new Error('BillingProvider is required')
  return billing
}
