import { ArrowRight, Check, CheckCircle2, Clipboard, Globe, KeyRound, Layers, LifeBuoy, Repeat, ShieldCheck, Sliders, Smartphone, Sparkles, Terminal } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { entitlementId, useBilling } from './billing'

/* ============================================================================
   1. 2-Minute Reviewer Guided Walkthrough Banner (Obsidian Rundown Hero Style)
   ============================================================================ */
const tourSteps = [
  {
    id: 'checkout',
    num: '01',
    title: 'Run Test Store checkout',
    detail: 'Complete a sandbox purchase on /product/plans and inspect live CustomerInfo.',
    to: '/product/plans',
    external: false,
  },
  {
    id: 'identity',
    num: '02',
    title: 'Switch App User ID',
    detail: 'Create a fresh demo customer in Customer Inspector and recover the paid ID in 1 click.',
    to: '#customer',
    external: true,
  },
  {
    id: 'targeting',
    num: '03',
    title: 'Test Targeting & Customer Center',
    detail: 'Simulate Placement rules, Paywalls v2 routing, and pre-emptive churn deflection.',
    to: '#targeting',
    external: true,
  },
  {
    id: 'api',
    num: '04',
    title: 'Inspect Identity, Webhooks & API v2',
    detail: 'Walk through Web-to-App transfers, server webhook lifecycles, and REST API v2.',
    to: '#api-v2',
    external: true,
  },
]

export function ReviewerGuidedTour() {
  const billing = useBilling()
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const toggle = (id: string) => setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  const completedCount = tourSteps.filter(step => checked[step.id] || (step.id === 'checkout' && billing.active)).length

  return (
    <section className="demo-hero-banner" aria-labelledby="demo-tour-title">
      <div className="demo-hero-head">
        <div>
          <p className="rundown-kicker">
            <Sparkles size={13} aria-hidden="true" /> REVENUECAT SOLUTIONS SHOWCASE · 2-MINUTE REVIEWER TOUR
          </p>
          <h2 id="demo-tour-title">Full-stack subscription lifecycle, live in one sandbox.</h2>
          <p className="demo-hero-sub">
            Built on the real <code>@revenuecat/purchases-js</code> Web SDK plus interactive simulations of Targeting, Paywalls v2, Customer Center, Web-to-App Identity, Webhooks, and REST API v2.
          </p>
        </div>
        <div className="demo-tour-meter" aria-live="polite">
          <strong>{completedCount} / {tourSteps.length}</strong>
          <span>Tour checks</span>
        </div>
      </div>

      <div className="demo-tour-grid">
        {tourSteps.map(step => {
          const isDone = Boolean(checked[step.id] || (step.id === 'checkout' && billing.active))
          return (
            <div className={'demo-tour-card' + (isDone ? ' is-done' : '')} key={step.id}>
              <div className="demo-tour-top">
                <button
                  type="button"
                  className="demo-tour-check"
                  aria-pressed={isDone}
                  onClick={() => toggle(step.id)}
                >
                  {isDone ? <Check size={14} aria-hidden="true" /> : <span>{step.num}</span>}
                  <span className="visually-hidden">Mark step {step.num} complete</span>
                </button>
                <strong>{step.title}</strong>
              </div>
              <p>{step.detail}</p>
              {step.external ? (
                <a className="demo-tour-link" href={step.to}>
                  Jump to section <ArrowRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <Link className="demo-tour-link" to={step.to}>
                  Open checkout <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ============================================================================
   2. Targeting & Placements Rule Simulator (RevenueCat Targeting + Offerings)
   ============================================================================ */
type PlacementId = 'onboarding' | 'pro_course_gate' | 'exit_offer'
type PlatformId = 'web_billing' | 'ios' | 'android'
type CountryId = 'US' | 'GR' | 'JP'
type GoalAttr = 'work' | 'everyday' | 'business'

interface RuleEval {
  priority: number
  name: string
  condition: string
  matches: boolean
  offering: string
  paywall: string
  experiment: string
  reason: string
}

export function TargetingSimulator() {
  const [placement, setPlacement] = useState<PlacementId>('pro_course_gate')
  const [platform, setPlatform] = useState<PlatformId>('web_billing')
  const [country, setCountry] = useState<CountryId>('US')
  const [goal, setGoal] = useState<GoalAttr>('work')

  const rules: RuleEval[] = [
    {
      priority: 1,
      name: 'Exit-Intent Winback Rule',
      condition: 'Placement = exit_offer',
      matches: placement === 'exit_offer',
      offering: 'ofr_winback_annual_30',
      paywall: 'Paywalls v2 · Exit Offer Sheet (Annual 30% Intro)',
      experiment: 'No active experiment (direct targeting override)',
      reason: 'High-priority placement override serves a single-screen winback offer before the learner leaves checkout.',
    },
    {
      priority: 2,
      name: 'EU / Web Billing Direct Funnel',
      condition: 'Platform = Web Billing AND Country = GR/EU',
      matches: platform === 'web_billing' && country === 'GR',
      offering: 'ofr_web_eu_eur_localized',
      paywall: 'Web Paywall (purchases-js) · Localized EUR VAT-inclusive',
      experiment: 'Web Checkout Copy Test · Variant B (50/50 split)',
      reason: 'Serves localized EUR pricing via RevenueCat Web Billing with lower payment processing overhead and instant web-to-app sync.',
    },
    {
      priority: 3,
      name: 'Work & Career High-Intent Segment',
      condition: 'Placement = pro_course_gate AND $learnerGoal = work',
      matches: placement === 'pro_course_gate' && goal === 'work',
      offering: 'ofr_pro_career_annual_first',
      paywall: 'Paywalls v2 · Career ROI Matrix (Annual pre-selected)',
      experiment: 'Annual-First Pricing Test · Enrolled (Variant B)',
      reason: 'Users hitting a Pro Office/Career module convert strongly on annual ROI framing without needing an app update.',
    },
    {
      priority: 4,
      name: 'Japan Localized Onboarding',
      condition: 'Country = JP AND Placement = onboarding',
      matches: country === 'JP' && placement === 'onboarding',
      offering: 'ofr_jp_localized_trial',
      paywall: 'Paywalls v2 · Localized JP Copy + 7-Day Free Trial',
      experiment: 'No active experiment',
      reason: 'Matches regional purchasing expectations with localized Japanese paywall assets and a 7-day introductory trial.',
    },
  ]

  const matchedRule = rules.find(r => r.matches)
  const resolved = matchedRule ?? {
    priority: 99,
    name: 'Fallback · Current Offering',
    condition: 'No higher-priority rule matched',
    matches: true,
    offering: 'default',
    paywall: 'Paywalls v2 · Standard Monthly + Annual Picker',
    experiment: 'Default Offering Experiment · Control (50%)',
    reason: 'RevenueCat safely falls back to the project’s Current Offering so the client app never renders an empty paywall.',
  }

  const sdkSnippet = JSON.stringify(
    {
      sdk_call: `purchases.getCurrentOfferingForPlacement("${placement}")`,
      evaluated_context: {
        placement,
        platform,
        country,
        custom_attributes: { $learnerGoal: goal },
      },
      matched_rule: resolved.name,
      returned_offering: resolved.offering,
      paywall_template: resolved.paywall,
      experiment_enrollment: resolved.experiment,
    },
    null,
    2,
  )

  return (
    <section className="panel compact-panel" id="targeting" aria-labelledby="targeting-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">REVENUECAT TARGETING &amp; PLACEMENTS</p>
          <h2 id="targeting-title">Dynamic Offering &amp; Paywall v2 Router</h2>
          <p>Simulate how RevenueCat evaluates priority targeting rules at runtime to serve the right Offering, Paywall v2, or Experiment — with zero app release.</p>
        </div>
        <span className="badge positive">
          <Sliders size={13} aria-hidden="true" /> Live rule engine
        </span>
      </div>

      <div className="targeting-controls">
        <div className="targeting-group">
          <span className="targeting-label">Placement</span>
          <div className="webhook-pills" role="group" aria-label="Select RevenueCat placement">
            {(
              [
                ['onboarding', 'onboarding'],
                ['pro_course_gate', 'pro_course_gate'],
                ['exit_offer', 'exit_offer'],
              ] as const
            ).map(([id, label]) => (
              <button key={id} type="button" aria-pressed={placement === id} onClick={() => setPlacement(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="targeting-group">
          <span className="targeting-label">Platform</span>
          <div className="webhook-pills" role="group" aria-label="Select store platform">
            {(
              [
                ['web_billing', 'Web Billing'],
                ['ios', 'iOS (App Store)'],
                ['android', 'Android (Play)'],
              ] as const
            ).map(([id, label]) => (
              <button key={id} type="button" aria-pressed={platform === id} onClick={() => setPlatform(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="targeting-group">
          <span className="targeting-label">Country</span>
          <div className="webhook-pills" role="group" aria-label="Select user country">
            {(
              [
                ['US', 'United States'],
                ['GR', 'Greece / EU'],
                ['JP', 'Japan'],
              ] as const
            ).map(([id, label]) => (
              <button key={id} type="button" aria-pressed={country === id} onClick={() => setCountry(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="targeting-group">
          <span className="targeting-label">Custom attribute ($learnerGoal)</span>
          <div className="webhook-pills" role="group" aria-label="Select learner goal attribute">
            {(
              [
                ['work', 'work'],
                ['everyday', 'everyday'],
                ['business', 'business'],
              ] as const
            ).map(([id, label]) => (
              <button key={id} type="button" aria-pressed={goal === id} onClick={() => setGoal(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="webhook-grid" aria-live="polite">
        <div className="rule-stack">
          <p className="targeting-label">Priority evaluation order (first match wins)</p>
          {rules.map(rule => {
            const isWinner = matchedRule?.priority === rule.priority
            return (
              <div key={rule.priority} className={'rule-row' + (isWinner ? ' is-matched' : '')}>
                <span className="rule-prio">#{rule.priority}</span>
                <div>
                  <strong>{rule.name}</strong>
                  <small>{rule.condition}</small>
                </div>
                <span className={'sdk-status ' + (isWinner ? 'is-ok' : 'is-info')}>
                  {isWinner ? 'MATCHED' : 'SKIPPED'}
                </span>
              </div>
            )
          })}
          <div className={'rule-row' + (!matchedRule ? ' is-matched' : '')}>
            <span className="rule-prio">FB</span>
            <div>
              <strong>Current Offering (Fallback)</strong>
              <small>Guaranteed default if no targeting rule matches</small>
            </div>
            <span className={'sdk-status ' + (!matchedRule ? 'is-ok' : 'is-info')}>
              {!matchedRule ? 'MATCHED' : 'STANDBY'}
            </span>
          </div>
        </div>

        <div className="webhook-explain">
          <div className="webhook-action-box">
            <strong>Resolved Offering · {resolved.offering}</strong>
            <p>{resolved.reason}</p>
          </div>
          <div className="webhook-json-card">
            <div className="webhook-json-top">
              <span>Placement resolution trace</span>
              <code>Paywalls v2 + Experiments</code>
            </div>
            <pre className="demo-code-block">{sdkSnippet}</pre>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================================
   3. Interactive Customer Center & Churn Deflection Preview
   ============================================================================ */
type CenterAction = 'cancel' | 'change_plan' | 'billing_help' | 'restore'
type CancelReason = 'too_expensive' | 'not_using' | 'missing_feature'

const cancelOffers: Record<
  CancelReason,
  {
    label: string
    offerTitle: string
    offerDetail: string
    cta: string
    deflectionImpact: string
  }
> = {
  too_expensive: {
    label: 'Too expensive right now',
    offerTitle: 'Pre-emptive Retention Offer: 50% off for 2 months',
    offerDetail:
      'Customer Center automatically presents a configured promotional offer (App Store / Play / Web Billing coupon) right inside the cancel flow.',
    cta: 'Apply 50% off (Stay subscribed)',
    deflectionImpact: 'Voluntary churn saved · RevenueCat logs CUSTOMER_CENTER_PROMO_ACCEPTED and preserves LTV.',
  },
  not_using: {
    label: 'Not finding enough time to study',
    offerTitle: 'Offer Alternative: Switch to Annual Saver or Weekly 5-min Digest',
    offerDetail:
      'Deflects impulse cancellations by offering a lower effective rate or pausing billing until the learner returns.',
    cta: 'Switch to flexible plan (Stay subscribed)',
    deflectionImpact: 'Downsell retained · Keeps active entitlement instead of losing the subscriber completely.',
  },
  missing_feature: {
    label: 'Missing a topic or hit a technical issue',
    offerTitle: 'Self-Service Support Deflection with Auto-Attached App User ID',
    offerDetail:
      'Opens a pre-filled support ticket carrying App User ID, active entitlement, store platform, and SDK version — cutting triage from 4 emails to 1.',
    cta: 'Send diagnostic ticket to support',
    deflectionImpact: 'Support cost reduced · Zero back-and-forth asking “What email or receipt did you buy with?”',
  },
}

export function CustomerCenterSimulator() {
  const billing = useBilling()
  const [action, setAction] = useState<CenterAction>('cancel')
  const [reason, setReason] = useState<CancelReason>('too_expensive')
  const [outcome, setOutcome] = useState<'pending' | 'saved' | 'cancelled'>('pending')

  const offer = cancelOffers[reason]

  const telemetry = JSON.stringify(
    {
      component: 'RevenueCat Customer Center',
      app_user_id: billing.userId,
      selected_action: action,
      ...(action === 'cancel'
        ? {
            exit_survey_reason: reason,
            offer_shown: offer.offerTitle,
            resolution:
              outcome === 'saved'
                ? 'CHURN_DEFLECTED_OFFER_ACCEPTED'
                : outcome === 'cancelled'
                  ? 'CANCELLED_ACTIVE_UNTIL_PERIOD_END'
                  : 'AWAITING_SUBSCRIBER_CHOICE',
          }
        : {
            resolution:
              action === 'change_plan'
                ? 'UPGRADE_TO_ANNUAL_INITIATED'
                : action === 'billing_help'
                  ? 'PORTAL_PAYMENT_METHOD_UPDATE'
                  : 'RESTORE_PURCHASES_SYNCED',
          }),
    },
    null,
    2,
  )

  return (
    <section className="panel compact-panel" id="customer-center" aria-labelledby="cc-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CHURN &amp; SUPPORT DEFLECTION</p>
          <h2 id="cc-title">Customer Center Interactive Preview</h2>
          <p>Experience RevenueCat’s drop-in self-service UI: capture exit-survey feedback, serve targeted retention offers before cancellation, and attach diagnostic IDs automatically.</p>
        </div>
        <span className="badge positive">
          <LifeBuoy size={13} aria-hidden="true" /> Retention flow
        </span>
      </div>

      <div className="webhook-pills" role="group" aria-label="Choose Customer Center self-service action">
        {(
          [
            ['cancel', 'Cancel subscription (Churn deflection)'],
            ['change_plan', 'Upgrade Monthly → Annual'],
            ['billing_help', 'Fix payment / billing issue'],
            ['restore', 'Restore purchases'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={action === id}
            onClick={() => {
              setAction(id)
              setOutcome('pending')
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="webhook-grid" aria-live="polite">
        <div className="cc-sheet">
          <div className="cc-sheet-head">
            <strong>Manage Subscription</strong>
            <span className="cc-plan-chip">{entitlementId} · Monthly</span>
          </div>

          {action === 'cancel' ? (
            <div className="cc-flow">
              <p className="cc-prompt">Step 1 · Exit survey: Why are you thinking of cancelling?</p>
              <div className="clickable-lines" role="group" aria-label="Select cancellation reason">
                {(Object.keys(cancelOffers) as CancelReason[]).map(key => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={reason === key}
                    className={reason === key ? 'is-good' : ''}
                    onClick={() => {
                      setReason(key)
                      setOutcome('pending')
                    }}
                  >
                    {cancelOffers[key].label}
                  </button>
                ))}
              </div>

              <div className="cc-offer-box">
                <span className="cc-offer-badge">AUTOMATED RETENTION OFFER</span>
                <strong>{offer.offerTitle}</strong>
                <p>{offer.offerDetail}</p>
                <div className="actions">
                  <button type="button" className="button primary" onClick={() => setOutcome('saved')}>
                    <CheckCircle2 size={15} aria-hidden="true" /> {offer.cta}
                  </button>
                  <button type="button" className="button secondary" onClick={() => setOutcome('cancelled')}>
                    Continue cancelling
                  </button>
                </div>
              </div>

              {outcome !== 'pending' && (
                <p className={'triage-feedback ' + (outcome === 'saved' ? 'is-good' : 'is-warn')} role="status">
                  <strong>{outcome === 'saved' ? 'Retention win:' : 'Graceful cancellation:'}</strong>{' '}
                  {outcome === 'saved'
                    ? offer.deflectionImpact
                    : 'Auto-renewal turned off (willRenew = false). Subscriber keeps Pro access through the end of their paid billing cycle, and exit reason is logged in RevenueCat Charts.'}
                </p>
              )}
            </div>
          ) : action === 'change_plan' ? (
            <div className="cc-offer-box">
              <span className="cc-offer-badge">SELF-SERVICE UPGRADE</span>
              <strong>Switch from Pro Monthly to Pro Annual (Save 33%)</strong>
              <p>Customer Center invokes the native store upgrade/proration sheet (or RevenueCat Billing portal on web), boosting LTV and cash flow with zero support involvement.</p>
            </div>
          ) : action === 'billing_help' ? (
            <div className="cc-offer-box">
              <span className="cc-offer-badge">INVOLUNTARY CHURN RECOVERY</span>
              <strong>Direct Payment Method Update</strong>
              <p>Deep-links directly to Apple Subscriptions, Google Play Billing, or Stripe/RevenueCat Billing Portal during a Billing Retry / Grace Period to recover failed renewals.</p>
            </div>
          ) : (
            <div className="cc-offer-box">
              <span className="cc-offer-badge">ONE-TAP RESTORE</span>
              <strong>Sync Receipts Across Devices</strong>
              <p>Calls <code>restorePurchases()</code>, reconciles active receipts with the user’s App User ID under your configured Transfer Behavior, and refreshes entitlement state immediately.</p>
            </div>
          )}
        </div>

        <div className="webhook-json-card">
          <div className="webhook-json-top">
            <span>Customer Center telemetry &amp; survey event</span>
            <code>Zero-code dashboard config</code>
          </div>
          <pre className="demo-code-block">{telemetry}</pre>
        </div>
      </div>
    </section>
  )
}

/* ============================================================================
   4. Cross-Platform Identity (Web-to-App) & REST API v2 Explorer
   ============================================================================ */
const transferPolicies = [
  {
    id: 'transfer',
    label: 'Transfer to new App User ID (Default)',
    when: 'Most B2C apps where one store account belongs to one person.',
    behavior:
      'If a learner buys on Web or anonymously, then calls logIn("user_42") or Restore on iOS, RevenueCat moves the entitlement to user_42 and removes it from the previous ID.',
    watchOut: 'On shared family devices, logging into a second account and tapping Restore can transfer the subscription away from the first account.',
  },
  {
    id: 'transfer_if_none',
    label: 'Transfer if no active subscriptions',
    when: 'Apps wanting safe restore without accidentally hijacking another active account.',
    behavior:
      'Allows transfer only when the original App User ID no longer holds an active entitlement; blocks transfer if the original account is still actively using it.',
    watchOut: 'Users who genuinely want to move an active subscription to a new email must contact support or sign into their original account.',
  },
  {
    id: 'keep_original',
    label: 'Keep with original App User ID',
    when: 'Strict B2B / multi-seat / education apps enforcing 1:1 account ownership.',
    behavior:
      'Never transfers purchases between App User IDs. Restore succeeds only for the exact original account that purchased.',
    watchOut: 'Requires clear UI guidance reminding learners to sign in with the exact account used at checkout.',
  },
  {
    id: 'share',
    label: 'Share between App User IDs',
    when: 'Apps intentionally allowing multiple login profiles on one store receipt.',
    behavior:
      'Grants the entitlement to both App User IDs (similar to legacy aliasing) so both accounts remain unlocked simultaneously.',
    watchOut: 'Can inflate active subscriber counts or enable credential sharing if left unrestricted.',
  },
]

export function CrossPlatformApiExplorer() {
  const billing = useBilling()
  const [tab, setTab] = useState<'identity' | 'api'>('identity')
  const [policyId, setPolicyId] = useState(transferPolicies[0].id)
  const [endpoint, setEndpoint] = useState<'get_customer' | 'grant_entitlement' | 'charts_mrr'>('get_customer')
  const [copiedCurl, setCopiedCurl] = useState(false)

  const policy = transferPolicies.find(item => item.id === policyId) ?? transferPolicies[0]

  const endpoints = {
    get_customer: {
      label: 'GET Customer & Entitlements',
      method: 'GET',
      path: `/v2/projects/proj_aml_01/customers/${billing.userId}`,
      curl: `curl -sS "https://api.revenuecat.com/v2/projects/proj_aml_01/customers/${billing.userId}" \\\n  -H "Authorization: Bearer sk_live_REDACTED_SERVER_ONLY"`,
      response: JSON.stringify(
        {
          object: 'customer',
          id: billing.userId,
          project_id: 'proj_aml_01',
          active_entitlements: {
            items: [
              {
                entitlement_id: entitlementId,
                expires_at: 1798761600000,
              },
            ],
          },
          first_seen_at: 1796000000000,
        },
        null,
        2,
      ),
      note: 'Server-side source of truth: verify entitlements on your backend using REST API v2 before serving sensitive Pro content or API credits.',
    },
    grant_entitlement: {
      label: 'POST Grant Promotional Access',
      method: 'POST',
      path: `/v2/projects/proj_aml_01/customers/${billing.userId}/actions/grant_entitlement`,
      curl: `curl -sS -X POST "https://api.revenuecat.com/v2/projects/proj_aml_01/customers/${billing.userId}/actions/grant_entitlement" \\\n  -H "Authorization: Bearer sk_live_REDACTED_SERVER_ONLY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"entitlement_id":"${entitlementId}","expires_at":1798761600000}'`,
      response: JSON.stringify(
        {
          object: 'customer',
          id: billing.userId,
          active_entitlements: {
            items: [
              {
                entitlement_id: entitlementId,
                grant_type: 'promotional',
                expires_at: 1798761600000,
              },
            ],
          },
        },
        null,
        2,
      ),
      note: 'Ideal for B2B seat provisioning, scholarship comps, or support goodwill extensions — syncs across Web, iOS, and Android automatically.',
    },
    charts_mrr: {
      label: 'GET Charts Overview (MRR)',
      method: 'GET',
      path: '/v2/projects/proj_aml_01/metrics/overview',
      curl: `curl -sS "https://api.revenuecat.com/v2/projects/proj_aml_01/metrics/overview" \\\n  -H "Authorization: Bearer sk_live_REDACTED_SERVER_ONLY"`,
      response: JSON.stringify(
        {
          object: 'overview_metrics',
          metrics: [
            { id: 'mrr', name: 'MRR', unit: '$', value: 18420.5, period: 'P28D' },
            { id: 'active_subscriptions', name: 'Active Subscriptions', value: 1492 },
            { id: 'active_trials', name: 'Active Trials', value: 184 },
          ],
        },
        null,
        2,
      ),
      note: 'Feed unified App Store + Google Play + Web Billing KPIs directly into executive BI tools, Slack digests, or investor dashboards.',
    },
  }[endpoint]

  return (
    <section className="panel compact-panel" id="api-v2" aria-labelledby="api-v2-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CROSS-PLATFORM ARCHITECTURE &amp; SERVER API</p>
          <h2 id="api-v2-title">Web-to-App Identity &amp; REST API v2 Explorer</h2>
          <p>Inspect how RevenueCat unifies Web Billing with iOS/Android entitlements, handles restore transfers, and exposes server-side REST API v2 controls.</p>
        </div>
        <div className="segmented" role="group" aria-label="Switch architecture view">
          <button type="button" aria-pressed={tab === 'identity'} onClick={() => setTab('identity')}>
            <Repeat size={14} aria-hidden="true" /> Web-to-App &amp; Transfers
          </button>
          <button type="button" aria-pressed={tab === 'api'} onClick={() => setTab('api')}>
            <Terminal size={14} aria-hidden="true" /> REST API v2
          </button>
        </div>
      </div>

      {tab === 'identity' ? (
        <div className="identity-stack" aria-live="polite">
          <div className="cross-flow-strip">
            <div className="cross-node">
              <Globe size={18} aria-hidden="true" />
              <strong>1. Web Checkout</strong>
              <small>purchases-js or Web Purchase Link</small>
            </div>
            <ArrowRight size={16} aria-hidden="true" className="cross-arrow" />
            <div className="cross-node">
              <KeyRound size={18} aria-hidden="true" />
              <strong>2. Unified Identity</strong>
              <small>Stable app_user_id or Redemption Link</small>
            </div>
            <ArrowRight size={16} aria-hidden="true" className="cross-arrow" />
            <div className="cross-node is-accent">
              <Smartphone size={18} aria-hidden="true" />
              <strong>3. Unlocked Everywhere</strong>
              <small>Same <code>{entitlementId}</code> on Web, iOS &amp; Android</small>
            </div>
          </div>

          <div>
            <p className="targeting-label">Project Restore / Transfer Behavior Policy</p>
            <div className="webhook-pills" role="group" aria-label="Choose RevenueCat transfer behavior">
              {transferPolicies.map(item => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={policyId === item.id}
                  onClick={() => setPolicyId(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="two-col">
            <div className="webhook-action-box">
              <strong>How RevenueCat behaves</strong>
              <p>{policy.behavior}</p>
            </div>
            <div className="webhook-action-box is-guard">
              <strong>Best fit &amp; edge case to watch</strong>
              <p><strong>Best for:</strong> {policy.when}</p>
              <p><strong>Watch out:</strong> {policy.watchOut}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="identity-stack" aria-live="polite">
          <div className="api-key-boundary" role="note">
            <ShieldCheck size={18} aria-hidden="true" />
            <p>
              <strong>Key Security Boundary:</strong> Client apps use public keys (<code>rcb_</code> / <code>test_</code> / <code>appl_</code> / <code>goog_</code>). REST API v2 requires a scoped <strong>Secret Key (<code>sk_</code>)</strong> stored strictly on your backend — never bundled in frontend JavaScript.
            </p>
          </div>

          <div className="webhook-pills" role="group" aria-label="Choose REST API v2 endpoint">
            {(
              [
                ['get_customer', 'GET Customer'],
                ['grant_entitlement', 'POST Grant Entitlement'],
                ['charts_mrr', 'GET Overview Metrics'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={endpoint === id}
                onClick={() => {
                  setEndpoint(id)
                  setCopiedCurl(false)
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="webhook-grid">
            <div className="webhook-json-card">
              <div className="webhook-json-top">
                <span><Layers size={13} aria-hidden="true" /> {endpoints.method} {endpoints.path}</span>
                <button
                  type="button"
                  className="button secondary sdk-clear-btn"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(endpoints.curl)
                      setCopiedCurl(true)
                    } catch {
                      setCopiedCurl(false)
                    }
                  }}
                >
                  <Clipboard size={13} aria-hidden="true" /> {copiedCurl ? 'Copied cURL' : 'Copy cURL'}
                  <span className="visually-hidden"> for {endpoints.label}</span>
                </button>
              </div>
              <pre className="demo-code-block">{endpoints.curl}</pre>
              <p className="api-note">{endpoints.note}</p>
            </div>

            <div className="webhook-json-card">
              <div className="webhook-json-top">
                <span>200 OK · API v2 JSON response</span>
                <code>api.revenuecat.com/v2</code>
              </div>
              <pre className="demo-code-block">{endpoints.response}</pre>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
