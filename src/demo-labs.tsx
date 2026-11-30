import { Activity, AlertCircle, Check, CheckCircle2, Copy, ShieldAlert, Terminal, Trash2, Webhook, Wrench } from 'lucide-react'
import { useState } from 'react'
import { entitlementId, testStoreEnabled, useBilling } from './billing'
import './demo-labs.css'

/* --------------------------------------------------------------------------
   1. Live Configuration Health Check
   -------------------------------------------------------------------------- */
export function LiveHealthCheck() {
  const billing = useBilling()
  const hasPackages = Boolean(billing.offering?.monthly && billing.offering?.annual)

  const checks: Array<{ label: string; state: 'ok' | 'warn' | 'idle'; value: string }> = [
    {
      label: 'Test Store SDK key',
      state: testStoreEnabled ? 'ok' : 'warn',
      value: testStoreEnabled ? 'Configured (test_…)' : 'Offline / missing key',
    },
    {
      label: 'Current offering',
      state: billing.offering ? 'ok' : testStoreEnabled ? 'warn' : 'idle',
      value: billing.offering ? billing.offering.identifier : testStoreEnabled ? 'Not resolved' : 'Offline mode',
    },
    {
      label: 'Catalog packages',
      state: hasPackages ? 'ok' : testStoreEnabled ? 'warn' : 'idle',
      value: hasPackages ? 'Monthly + Annual attached' : billing.offering ? `${billing.offering.availablePackages.length} attached` : '—',
    },
    {
      label: 'CustomerInfo',
      state: billing.info ? 'ok' : billing.customerError ? 'warn' : 'idle',
      value: billing.info ? 'Verified' : billing.customerError ? 'Lookup error' : 'Pending',
    },
    {
      label: `Entitlement (${entitlementId})`,
      state: billing.active ? 'ok' : 'idle',
      value: billing.active ? 'Active · Pro unlocked' : 'Inactive · Free tier',
    },
  ]

  return (
    <section className="health-strip" aria-label="Live RevenueCat configuration health check">
      {checks.map(item => (
        <div className={'health-cell is-' + item.state} key={item.label}>
          <span className="health-top">
            {item.state === 'ok' ? (
              <CheckCircle2 size={14} aria-hidden="true" />
            ) : item.state === 'warn' ? (
              <AlertCircle size={14} aria-hidden="true" />
            ) : (
              <Activity size={14} aria-hidden="true" />
            )}
            <small>{item.label}</small>
          </span>
          <strong>{item.value}</strong>
        </div>
      ))}
    </section>
  )
}

/* --------------------------------------------------------------------------
   2. Live SDK Event Console & Raw CustomerInfo Inspector
   -------------------------------------------------------------------------- */
export function SdkEventConsole() {
  const billing = useBilling()
  const snapshot = {
    appUserId: billing.userId,
    activeEntitlement: billing.active ? entitlementId : null,
    currentOffering: billing.offering?.identifier ?? null,
    packages: billing.offering?.availablePackages.map(pkg => ({
      identifier: pkg.identifier,
      product: pkg.rcBillingProduct.identifier,
      price: pkg.rcBillingProduct.currentPrice.formattedPrice,
    })) ?? [],
    requestDate: billing.info?.requestDate ?? null,
  }

  return (
    <section className="panel compact-panel sdk-console" aria-labelledby="sdk-console-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">LIVE TELEMETRY</p>
          <h2 id="sdk-console-title"><Terminal size={19} aria-hidden="true" /> Live SDK event log</h2>
          <p>Real-time record of Web SDK calls, round-trip timings, and entitlement checks during this session.</p>
        </div>
        {billing.events.length > 0 && (
          <button type="button" className="button secondary sdk-clear-btn" onClick={billing.clearEvents}>
            <Trash2 size={14} aria-hidden="true" /> Clear log
          </button>
        )}
      </div>

      {billing.events.length === 0 ? (
        <p className="sdk-empty">No SDK events recorded yet. Click “Refresh customer” or run a Test Store checkout to inspect live calls.</p>
      ) : (
        <ol className="sdk-log-list" aria-live="polite">
          {billing.events.map(ev => (
            <li key={ev.id} className={'sdk-log-row is-' + ev.status}>
              <span className="sdk-time">{ev.at}</span>
              <span className={'sdk-status is-' + ev.status}>{ev.status.toUpperCase()}</span>
              <code className="sdk-op">{ev.op}()</code>
              <span className="sdk-summary">{ev.summary}</span>
              <span className="sdk-ms">{ev.ms} ms</span>
            </li>
          ))}
        </ol>
      )}

      <details className="lesson-deeper sdk-json-details">
        <summary>Inspect live CustomerInfo &amp; Offering summary (JSON)</summary>
        <pre className="demo-code-block">{JSON.stringify(snapshot, null, 2)}</pre>
      </details>
    </section>
  )
}

/* --------------------------------------------------------------------------
   3. Interactive RevenueCat Server Webhook Lifecycle Simulator
   -------------------------------------------------------------------------- */
const webhookEvents = [
  {
    type: 'INITIAL_PURCHASE',
    label: '1. Initial purchase',
    entitlementActive: true,
    accessBadge: 'Entitlement ACTIVE',
    summary: 'Customer completes their first subscription checkout. RevenueCat creates the subscriber record and grants the entitlement.',
    backendAction: 'Store event.id for idempotency, verify active entitlement, provision Pro access, and attribute acquisition channel.',
    extra: { price_in_purchased_currency: 9.99, currency: 'USD', period_type: 'NORMAL', is_trial_conversion: false },
  },
  {
    type: 'RENEWAL',
    label: '2. Renewal',
    entitlementActive: true,
    accessBadge: 'Entitlement ACTIVE',
    summary: 'Subscription renews automatically for the next billing cycle and updates expiration_at_ms.',
    backendAction: 'Extend stored expiration timestamp, log retained MRR cohort event, and keep access uninterrupted.',
    extra: { price_in_purchased_currency: 9.99, currency: 'USD', renewal_number: 2, period_type: 'NORMAL' },
  },
  {
    type: 'BILLING_ISSUE',
    label: '3. Billing issue (Grace)',
    entitlementActive: true,
    accessBadge: 'ACTIVE during Grace Period',
    summary: 'Renewal charge failed (e.g. expired card), but store grace period keeps the customer unlocked while payment retries run.',
    backendAction: 'Keep Pro access active until grace_period_expiration_at_ms! Trigger a gentle update-payment banner instead of a hard lock.',
    extra: { grace_period_expiration_at_ms: 1798761600000, store_billing_retry: true },
  },
  {
    type: 'CANCELLATION',
    label: '4. Cancellation',
    entitlementActive: true,
    accessBadge: 'ACTIVE until period ends',
    summary: 'Customer turned off auto-renew. Common misconception: cancellation does NOT immediately revoke paid access.',
    backendAction: 'Do NOT lock the user out yet! Mark will_renew = false, keep access until expiration_at_ms, and optionally show a win-back offer.',
    extra: { cancel_reason: 'UNSUBSCRIBE', will_renew: false },
  },
  {
    type: 'EXPIRATION',
    label: '5. Expiration',
    entitlementActive: false,
    accessBadge: 'Entitlement INACTIVE',
    summary: 'The paid period (or grace period) has ended without renewal. Access should now cleanly revert to Free.',
    backendAction: 'Revoke Pro entitlement on the server, preserve all free learning progress, and return the user to the Free tier.',
    extra: { expiration_reason: 'UNSUBSCRIBE', will_renew: false },
  },
] as const

export function WebhookSimulator() {
  const billing = useBilling()
  const [selected, setSelected] = useState(0)
  const [copied, setCopied] = useState(false)
  const current = webhookEvents[selected]

  const payload = {
    api_version: '1.0',
    event: {
      id: `evt_rc_${current.type.toLowerCase()}_01`,
      type: current.type,
      app_user_id: billing.userId,
      entitlement_ids: [entitlementId],
      product_id: 'aml_pro_monthly',
      store: 'TEST_STORE',
      environment: 'SANDBOX',
      ...current.extra,
    },
  }
  const payloadJson = JSON.stringify(payload, null, 2)

  async function copyPayload() {
    try {
      await navigator.clipboard?.writeText(payloadJson)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="panel compact-panel" aria-labelledby="webhook-sim-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SERVER-SIDE ARCHITECTURE</p>
          <h2 id="webhook-sim-title"><Webhook size={19} aria-hidden="true" /> Interactive webhook lifecycle simulator</h2>
          <p>Step through the five core RevenueCat webhook events to see how a production backend handles grace periods, cancellations, and idempotency.</p>
        </div>
      </div>

      <div className="webhook-pills" role="group" aria-label="Select RevenueCat webhook event">
        {webhookEvents.map((ev, idx) => (
          <button
            key={ev.type}
            type="button"
            aria-pressed={selected === idx}
            onClick={() => {
              setSelected(idx)
              setCopied(false)
            }}
          >
            {ev.label}
          </button>
        ))}
      </div>

      <div className="webhook-grid" aria-live="polite">
        <div className="webhook-explain">
          <div className="webhook-head-row">
            <code>{current.type}</code>
            <span className={'webhook-badge ' + (current.entitlementActive ? 'is-active' : 'is-inactive')}>
              {current.accessBadge}
            </span>
          </div>
          <p className="webhook-summary">{current.summary}</p>
          <div className="webhook-action-box">
            <strong>Idempotent backend action</strong>
            <p>{current.backendAction}</p>
          </div>
        </div>

        <div className="webhook-json-card">
          <div className="webhook-json-top">
            <span>Simulated webhook JSON (uses your live App User ID)</span>
            <button type="button" className="button secondary sdk-clear-btn" onClick={() => void copyPayload()}>
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>
                {copied ? 'Copied' : 'Copy JSON'}
                <span className="visually-hidden"> ({current.type} webhook payload)</span>
              </span>
            </button>
          </div>
          <pre className="demo-code-block">{payloadJson}</pre>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   4. Interactive Support Triage ("Debug a Real RevenueCat Ticket")
   -------------------------------------------------------------------------- */
const tickets = [
  {
    id: 'locked-after-pay',
    title: 'Ticket #104 · “Checkout succeeded, but Pro modules stayed locked!”',
    clue: 'Clue: Test Store purchase returned a valid transaction for aml_pro_monthly, yet CustomerInfo.entitlements.active["premium"] is empty.',
    choices: [
      {
        label: 'The product aml_pro_monthly is not attached to the “premium” entitlement in RevenueCat.',
        correct: true,
        feedback: 'Spot on! A purchase succeeds against a product SKU, but access is gated by the entitlement. Always verify Product → Entitlement attachment and Sandbox Testing Access.',
      },
      {
        label: 'The customer needs to buy Pro Annual twice to activate Monthly.',
        correct: false,
        feedback: 'No — either Monthly or Annual should unlock the same shared “premium” entitlement on the first purchase.',
      },
      {
        label: 'The browser’s dark mode CSS is hiding the entitlement.',
        correct: false,
        feedback: 'Entitlement access comes strictly from CustomerInfo returned by the SDK, never from CSS themes.',
      },
    ],
  },
  {
    id: 'cancelled-still-active',
    title: 'Ticket #118 · “Customer cancelled 5 minutes ago, why do they still have Pro?”',
    clue: 'Clue: Webhook log shows CANCELLATION with will_renew: false, and expiration_at_ms is still 26 days in the future.',
    choices: [
      {
        label: 'RevenueCat failed to process the cancellation.',
        correct: false,
        feedback: 'The cancellation was recorded (will_renew is already false). Look at the expiration timestamp!',
      },
      {
        label: 'Expected behavior: cancelling turns off renewal, while paid access continues until expiration_at_ms.',
        correct: true,
        feedback: 'Exactly right! Never revoke access on CANCELLATION — wait for EXPIRATION (or a refund/revocation) so customers receive the period they paid for.',
      },
      {
        label: 'You should delete the App User ID immediately upon cancellation.',
        correct: false,
        feedback: 'Deleting the user loses subscription history and breaks restore/re-subscription attribution.',
      },
    ],
  },
  {
    id: 'empty-offering',
    title: 'Ticket #129 · “getOfferings().current returned null in staging!”',
    clue: 'Clue: The SDK initialized without invalid-key errors, and two products exist in the dashboard.',
    choices: [
      {
        label: 'No offering is marked as “Current”, or its packages have no products attached for this app.',
        correct: true,
        feedback: 'Correct! Products alone do not appear in getOfferings().current — you must attach them to packages inside an offering marked Current for that specific app.',
      },
      {
        label: 'The user has not purchased a subscription yet.',
        correct: false,
        feedback: 'Offerings represent the catalog of plans available to buy — they must load BEFORE any purchase happens.',
      },
      {
        label: 'Webhooks are required before offerings can load.',
        correct: false,
        feedback: 'Offerings are fetched directly by the SDK from RevenueCat’s API regardless of webhook configuration.',
      },
    ],
  },
]

export function SupportTriageLab() {
  const [picks, setPicks] = useState<Record<string, number>>({})

  return (
    <section className="panel compact-panel" aria-labelledby="triage-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SOLUTIONS ENGINEERING PRACTICE</p>
          <h2 id="triage-title"><Wrench size={19} aria-hidden="true" /> Debug a real support ticket</h2>
          <p>Diagnose three classic subscription incidents using RevenueCat’s entitlement and offering model.</p>
        </div>
      </div>

      <div className="triage-list">
        {tickets.map(ticket => {
          const picked = picks[ticket.id]
          const chosen = picked !== undefined ? ticket.choices[picked] : null
          return (
            <div className="triage-card" key={ticket.id}>
              <p className="triage-title">
                <ShieldAlert size={16} aria-hidden="true" /> <strong>{ticket.title}</strong>
              </p>
              <p className="triage-clue">{ticket.clue}</p>
              <div className="triage-choices" role="group" aria-label={`Diagnose ${ticket.title}`}>
                {ticket.choices.map((choice, idx) => (
                  <button
                    key={choice.label}
                    type="button"
                    aria-pressed={picked === idx}
                    className={picked === idx ? (choice.correct ? 'is-good' : 'is-warn') : ''}
                    onClick={() => setPicks(prev => ({ ...prev, [ticket.id]: idx }))}
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
              {chosen && (
                <p className={'triage-feedback ' + (chosen.correct ? 'is-good' : 'is-warn')} role="status">
                  <strong>{chosen.correct ? 'Root cause confirmed:' : 'Check again:'}</strong> {chosen.feedback}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
