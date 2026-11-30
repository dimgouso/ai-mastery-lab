import { Briefcase, CalendarClock, CheckCircle2, FileSearch, Lock, Mail, MessageSquare, ShieldAlert, ShieldCheck, Sparkles, UserCheck } from 'lucide-react'
import { useState } from 'react'

export type ExtraLabId =
  | 'life-organizer'
  | 'bill-decoder'
  | 'travel-email'
  | 'creative-daily'
  | 'training-off'
  | 'account-audit'
  | 'dual-accounts'
  | 'family-shield'
  | 'resume-polish'
  | 'interview-coach'
  | 'meeting-actions'
  | 'calm-email'

function LifeOrganizerVisual() {
  const [mode, setMode] = useState<'messy' | 'structured'>('structured')
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE PLANNER PREVIEW</span>
          <figcaption>Turn mental clutter into a calm, realistic weekly plan</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Compare weekly planning style">
        <button type="button" aria-pressed={mode === 'messy'} onClick={() => setMode('messy')}>
          Mental overload (no system)
        </button>
        <button type="button" aria-pressed={mode === 'structured'} onClick={() => setMode('structured')}>
          AI 3-block weekly reset
        </button>
      </div>
      <div className="viz-split" aria-live="polite">
        <div className="viz-card-box">
          <div className="viz-pipe-head">
            <strong><CalendarClock size={15} aria-hidden="true" /> What you feed in</strong>
            <span className="viz-badge-good">2 min voice dump</span>
          </div>
          <p className="viz-foot">
            “Dentist Tue 4pm, 2 busy work nights, €70 grocery budget, kid’s football Thu, want 20-min dinners and 1 free evening.”
          </p>
        </div>
        <div className="viz-card-box">
          <div className="viz-pipe-head">
            <strong>{mode === 'structured' ? 'Structured calm output' : 'Unstructured stress'}</strong>
            <span className={mode === 'structured' ? 'viz-badge-good' : 'viz-badge-warn'}>
              {mode === 'structured' ? 'Actionable' : 'Scattered'}
            </span>
          </div>
          <p className="viz-foot">
            {mode === 'structured'
              ? '1) 4-dinner plan + single aisle-grouped shopping list · 2) Tue/Thu prep shortcuts · 3) Protected Friday evening.'
              : 'Random grocery trips, forgotten appointments, and last-minute takeaway spending twice your weekly budget.'}
          </p>
        </div>
      </div>
    </figure>
  )
}

function BillDecoderVisual() {
  const [redacted, setRedacted] = useState(true)
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">SAFE DOCUMENT DECODER</span>
          <figcaption>Mask private numbers first, then extract plain-English answers</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Toggle privacy masking">
        <button type="button" aria-pressed={redacted} onClick={() => setRedacted(true)}>
          Masked &amp; safe (recommended)
        </button>
        <button type="button" aria-pressed={!redacted} onClick={() => setRedacted(false)}>
          Raw unedited document
        </button>
      </div>
      <div className="scan-doc" aria-live="polite">
        <div className={'scan-header ' + (redacted ? 'is-masked' : 'is-exposed')}>
          {redacted ? 'Account # [MASKED] · Address [MASKED] · Tax ID [MASKED]' : 'Account # 4891-0029 · 14 Oak St · Tax ID 098-44-2190'}
        </div>
        <p className="scan-body-line">
          <strong>Clause 14.2:</strong> Automatic annual renewal applies unless written cancellation is received 30 days prior to the renewal date, with an administrative adjustment up to 8%.
        </p>
        <p className="viz-foot">
          <strong>Plain-English translation:</strong> Set a reminder 35 days before renewal — otherwise the contract auto-renews for a year and may rise up to 8%.
        </p>
      </div>
    </figure>
  )
}

function TravelEmailVisual() {
  const [tone, setTone] = useState<'angry' | 'firm'>('firm')
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">DIFFICULT EMAIL REWRITER</span>
          <figcaption>Keep your firmness, drop the stress — get faster results</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Compare email tones">
        <button type="button" aria-pressed={tone === 'angry'} onClick={() => setTone('angry')}>
          Venting draft (gets ignored)
        </button>
        <button type="button" aria-pressed={tone === 'firm'} onClick={() => setTone('firm')}>
          Calm &amp; firm AI rewrite
        </button>
      </div>
      <div className="viz-card-box" aria-live="polite">
        <div className="viz-pipe-head">
          <strong><Mail size={15} aria-hidden="true" /> Message to airline / landlord</strong>
          <span className={tone === 'firm' ? 'viz-badge-good' : 'viz-badge-warn'}>
            {tone === 'firm' ? 'High resolution rate' : 'Escalates conflict'}
          </span>
        </div>
        <p className="viz-foot">
          {tone === 'firm'
            ? '“Hello Support Team — Booking #4921 was delayed 5 hours on 12 May. Under EU261, please confirm refund or compensation processing within 7 business days. Receipts attached.”'
            : '“This is UNACCEPTABLE!! You ruined our entire trip and wasted my day, I demand money back immediately!!”'}
        </p>
      </div>
    </figure>
  )
}

function CreativeDailyVisual() {
  const [detail, setDetail] = useState<'basic' | 'styled'>('styled')
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">VISUAL PROMPT FORMULA</span>
          <figcaption>Subject + Style + Background = crisp stickers &amp; family graphics</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Compare image prompt detail">
        <button type="button" aria-pressed={detail === 'basic'} onClick={() => setDetail('basic')}>
          Vague prompt (“draw a dog”)
        </button>
        <button type="button" aria-pressed={detail === 'styled'} onClick={() => setDetail('styled')}>
          3-part sticker formula
        </button>
      </div>
      <div className="viz-card-box" aria-live="polite">
        <div className="viz-pipe-head">
          <strong><Sparkles size={15} aria-hidden="true" /> Prompt preview</strong>
          <span className={detail === 'styled' ? 'viz-badge-good' : 'viz-badge-warn'}>
            {detail === 'styled' ? 'Clean cut-out ready' : 'Cluttered background'}
          </span>
        </div>
        <p className="viz-foot">
          {detail === 'styled'
            ? '“Cute golden retriever wearing sunglasses holding an iced coffee · bold vector sticker style with thick white border · solid plain background, no text.”'
            : '“Draw a dog with coffee.” — produces random busy scenery that looks messy as a sticker or card.'}
        </p>
      </div>
    </figure>
  )
}

function TrainingOffVisual() {
  const [trainingOff, setTrainingOff] = useState(true)
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">DATA CONTROLS SIMULATOR</span>
          <figcaption>See what changes when you switch off model training</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Toggle model training setting">
        <button type="button" aria-pressed={!trainingOff} onClick={() => setTrainingOff(false)}>
          Default: Improve model ON
        </button>
        <button type="button" aria-pressed={trainingOff} onClick={() => setTrainingOff(true)}>
          Hardened: Improve model OFF
        </button>
      </div>
      <div className="viz-split" aria-live="polite">
        <div className="viz-card-box">
          <div className="viz-pipe-head">
            <strong><Lock size={15} aria-hidden="true" /> Future model training</strong>
            <span className={trainingOff ? 'viz-badge-good' : 'viz-badge-warn'}>
              {trainingOff ? 'Excluded' : 'May be sampled'}
            </span>
          </div>
          <p className="viz-foot">
            {trainingOff
              ? 'Your new chats stay in your sidebar for convenience without being fed into future public training runs.'
              : 'Conversations may be reviewed or sampled to improve future models unless you opt out.'}
          </p>
        </div>
        <div className="viz-card-box">
          <div className="viz-pipe-head">
            <strong>Golden rule still applies</strong>
            <span className="viz-badge-good">Always mask secrets</span>
          </div>
          <p className="viz-foot">
            Never paste passwords, bank PINs, passport numbers, or confidential client contracts into any consumer chat.
          </p>
        </div>
      </div>
    </figure>
  )
}

function AccountAuditVisual() {
  const [step, setStep] = useState(0)
  const checks = [
    { label: '1. Active devices', detail: 'Settings → Security → Active sessions. Spot any unknown city or old laptop and click Log out all.' },
    { label: '2. Shared links', detail: 'Settings → Data controls → Shared links. Revoke old public URLs you once sent to colleagues or friends.' },
    { label: '3. Export backup', detail: 'Settings → Data controls → Export data. Keep an offline copy of your best prompts and notes.' },
  ]
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">2-MINUTE MONTHLY AUDIT</span>
          <figcaption>Three settings checks that protect your AI account</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Select security audit step">
        {checks.map((item, idx) => (
          <button key={item.label} type="button" aria-pressed={step === idx} onClick={() => setStep(idx)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="viz-card-box" aria-live="polite">
        <div className="viz-pipe-head">
          <strong><ShieldCheck size={15} aria-hidden="true" /> {checks[step].label}</strong>
          <span className="viz-badge-good">Takes 30 seconds</span>
        </div>
        <p className="viz-foot">{checks[step].detail}</p>
      </div>
    </figure>
  )
}

function DualAccountsVisual() {
  const [zone, setZone] = useState<'personal' | 'work' | 'incognito'>('work')
  const details = {
    personal: {
      title: 'Personal account',
      badge: 'Family & life',
      text: 'Travel plans, household budgets, language practice, and personal hobbies stay strictly on your private email.',
    },
    work: {
      title: 'Work-approved workspace',
      badge: 'Company policy',
      text: 'Client drafts, internal SOPs, and team docs stay inside your employer’s business/enterprise workspace with zero personal bleed.',
    },
    incognito: {
      title: 'Temporary / Incognito chat',
      badge: 'Zero history',
      text: 'One-off sensitive checks, gift surprises, or quick sanity checks that never touch saved memory or sidebar history.',
    },
  }[zone]

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">CLEAN BOUNDARY ARCHITECTURE</span>
          <figcaption>Three separate lanes keep personal life and employer data apart</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Inspect account boundary lane">
        <button type="button" aria-pressed={zone === 'personal'} onClick={() => setZone('personal')}>Personal account</button>
        <button type="button" aria-pressed={zone === 'work'} onClick={() => setZone('work')}>Work workspace</button>
        <button type="button" aria-pressed={zone === 'incognito'} onClick={() => setZone('incognito')}>Temporary / Incognito</button>
      </div>
      <div className="viz-card-box" aria-live="polite">
        <div className="viz-pipe-head">
          <strong><UserCheck size={15} aria-hidden="true" /> {details.title}</strong>
          <span className="viz-badge-good">{details.badge}</span>
        </div>
        <p className="viz-foot">{details.text}</p>
      </div>
    </figure>
  )
}

function FamilyShieldVisual() {
  const [step, setStep] = useState(0)
  const rules = [
    { label: '1. Pause the panic', note: 'Scammers manufacture a 5-minute emergency (“hospital”, “arrested”, “account locked”) so you stop thinking clearly.' },
    { label: '2. Hang up & call back', note: 'Never trust Caller ID or a cloned voice. Hang up and dial the real person’s saved number yourself.' },
    { label: '3. Family safe word', note: 'Agree on one private family phrase (never posted online). A 3-second voice clone cannot guess it.' },
  ]
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">3-STEP FAMILY SCAM PROTOCOL</span>
          <figcaption>How to stop AI voice-clone and phishing scams cold</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Select family scam defense rule">
        {rules.map((r, i) => (
          <button key={r.label} type="button" aria-pressed={step === i} onClick={() => setStep(i)}>
            {r.label}
          </button>
        ))}
      </div>
      <div className="viz-card-box scam-box-safe" aria-live="polite">
        <div className="viz-pipe-head">
          <strong><ShieldAlert size={15} aria-hidden="true" /> {rules[step].label}</strong>
          <span className="viz-badge-good">Zero tech required</span>
        </div>
        <p className="viz-foot">{rules[step].note}</p>
      </div>
    </figure>
  )
}

function ResumePolishVisual() {
  const [style, setStyle] = useState<'robotic' | 'human'>('human')
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">RESUME BULLET TRANSFORMATION</span>
          <figcaption>Replace generic AI buzzwords with concrete human impact</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Compare resume bullet style">
        <button type="button" aria-pressed={style === 'robotic'} onClick={() => setStyle('robotic')}>
          Generic AI clichés
        </button>
        <button type="button" aria-pressed={style === 'human'} onClick={() => setStyle('human')}>
          Evidence-first human bullet
        </button>
      </div>
      <div className="viz-card-box" aria-live="polite">
        <div className="viz-pipe-head">
          <strong><Briefcase size={15} aria-hidden="true" /> Resume experience line</strong>
          <span className={style === 'human' ? 'viz-badge-good' : 'viz-badge-warn'}>
            {style === 'human' ? 'Recruiter favourite' : 'Spotted as AI immediately'}
          </span>
        </div>
        <p className="viz-foot">
          {style === 'human'
            ? '“Rebuilt our onboarding checklist for 140 monthly customers, cutting average support handoff time from 3 days to 6 hours.”'
            : '“Spearheaded transformative synergies and leveraged dynamic cross-functional paradigms to elevate customer excellence.”'}
        </p>
      </div>
    </figure>
  )
}

function InterviewCoachVisual() {
  const [round, setRound] = useState<'prep' | 'star' | 'feedback'>('star')
  const map = {
    prep: { title: 'Paste job description + your real resume', note: 'Ask the AI for the 5 hardest role-specific questions a hiring manager will actually ask.' },
    star: { title: 'Answer aloud with Voice Mode (STAR structure)', note: 'Practise Situation → Task → Action → Result in 90-second answers instead of memorising scripts.' },
    feedback: { title: 'Request 1 strength + 1 concrete sharpen-up', note: 'Ask: “Where did my answer sound vague, and what follow-up question would you probe next?”' },
  }[round]
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">3-STAGE INTERVIEW REHEARSAL</span>
          <figcaption>Turn any AI assistant into a private, realistic hiring manager</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Select interview rehearsal stage">
        <button type="button" aria-pressed={round === 'prep'} onClick={() => setRound('prep')}>1. Predict questions</button>
        <button type="button" aria-pressed={round === 'star'} onClick={() => setRound('star')}>2. Voice rehearsal</button>
        <button type="button" aria-pressed={round === 'feedback'} onClick={() => setRound('feedback')}>3. Tough critique</button>
      </div>
      <div className="viz-card-box" aria-live="polite">
        <div className="viz-pipe-head">
          <strong><MessageSquare size={15} aria-hidden="true" /> {map.title}</strong>
          <span className="viz-badge-good">10 min practice</span>
        </div>
        <p className="viz-foot">{map.note}</p>
      </div>
    </figure>
  )
}

function MeetingActionsVisual() {
  const [view, setView] = useState<'raw' | 'actions'>('actions')
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">MEETING NOTES → EXECUTION</span>
          <figcaption>Extract Decisions, Owners &amp; Open Questions in 20 seconds</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Compare meeting output">
        <button type="button" aria-pressed={view === 'raw'} onClick={() => setView('raw')}>Raw messy notes</button>
        <button type="button" aria-pressed={view === 'actions'} onClick={() => setView('actions')}>Structured action recap</button>
      </div>
      <div className="viz-card-box" aria-live="polite">
        <div className="viz-pipe-head">
          <strong><FileSearch size={15} aria-hidden="true" /> {view === 'actions' ? 'Ready-to-send team recap' : 'Unusable scratchpad'}</strong>
          <span className={view === 'actions' ? 'viz-badge-good' : 'viz-badge-warn'}>
            {view === 'actions' ? 'Zero dropped balls' : 'Tasks get forgotten'}
          </span>
        </div>
        <p className="viz-foot">
          {view === 'actions'
            ? 'Decisions: Launch beta May 12 · Owners: Elena (pricing FAQ by Thu), Nikos (test checkout by Fri) · Open Question: Confirm final VAT line with Finance.'
            : '“talked about launch maybe may 12? elena said faq, nikos checking stripe or rc, also vat thing someone needs to ask finance”'}
        </p>
      </div>
    </figure>
  )
}

function CalmEmailVisual() {
  const [goal, setGoal] = useState<'boundary' | 'decline' | 'followup'>('boundary')
  const drafts = {
    boundary: '“I want to make sure this gets full quality. Given our Thursday release, I can deliver the analysis on Tuesday — or swap it with Task B if you prefer it earlier.”',
    decline: '“Thank you for thinking of me for this committee. My Q2 focus is locked on the product rollout, so I need to pass for now so I do not overcommit.”',
    followup: '“Hi Maria — bumping this up in case it slipped past a busy week. If we confirm the dates by Wednesday noon, we stay right on track for Friday.”',
  }[goal]
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">DIPLOMATIC MESSAGE STUDIO</span>
          <figcaption>Say no, protect deadlines, and follow up without awkwardness</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label="Choose workplace email scenario">
        <button type="button" aria-pressed={goal === 'boundary'} onClick={() => setGoal('boundary')}>Push back on deadline</button>
        <button type="button" aria-pressed={goal === 'decline'} onClick={() => setGoal('decline')}>Polite no</button>
        <button type="button" aria-pressed={goal === 'followup'} onClick={() => setGoal('followup')}>Gentle follow-up</button>
      </div>
      <div className="viz-card-box" aria-live="polite">
        <div className="viz-pipe-head">
          <strong><CheckCircle2 size={15} aria-hidden="true" /> Calm, respectful wording</strong>
          <span className="viz-badge-good">3 sentences</span>
        </div>
        <p className="viz-foot">{drafts}</p>
      </div>
    </figure>
  )
}

export function ExtraLessonVisual({ labId }: { labId: ExtraLabId }) {
  switch (labId) {
    case 'life-organizer': return <LifeOrganizerVisual />
    case 'bill-decoder': return <BillDecoderVisual />
    case 'travel-email': return <TravelEmailVisual />
    case 'creative-daily': return <CreativeDailyVisual />
    case 'training-off': return <TrainingOffVisual />
    case 'account-audit': return <AccountAuditVisual />
    case 'dual-accounts': return <DualAccountsVisual />
    case 'family-shield': return <FamilyShieldVisual />
    case 'resume-polish': return <ResumePolishVisual />
    case 'interview-coach': return <InterviewCoachVisual />
    case 'meeting-actions': return <MeetingActionsVisual />
    case 'calm-email': return <CalmEmailVisual />
  }
}
