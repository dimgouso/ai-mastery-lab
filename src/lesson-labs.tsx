import {
  AlertTriangle,
  Briefcase,
  Check,
  Copy,
  GraduationCap,
  Home,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Store,
  Wand2,
} from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { AudienceExample, AudienceId, LabId } from './curriculum'
import { ExtraLessonLab } from './extra-labs'
import type { ExtraLabId } from './extra-visuals'
import { ProLessonLab, proLabIds, type ProLabId } from './pro-interactive'
import { readSavedGoal } from './growth'

const audienceIcons: Record<AudienceId, typeof Home> = {
  everyday: Home,
  work: Briefcase,
  study: GraduationCap,
  business: Store,
}

function CopyButton({ text, context }: { text: string; context: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard?.writeText(text)
    } catch {
      // Fallback when clipboard permission is unavailable
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <span className="copy-wrap">
      <button type="button" className="button secondary copy-button" onClick={handleCopy}>
        {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        <span>
          {copied ? 'Copied' : 'Copy prompt'}
          <span className="visually-hidden"> ({context})</span>
        </span>
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? `Prompt copied to clipboard (${context}).` : ''}
      </span>
    </span>
  )
}

export function AudienceExamples({ examples }: { examples: AudienceExample[] }) {
  const baseId = useId()
  const [active, setActive] = useState(() => {
    const saved = readSavedGoal()
    const match = examples.findIndex(item => item.audience === saved)
    return match >= 0 ? match : 0
  })
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const panelRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const cleanups: Array<() => void> = []
    panelRefs.current.forEach((panel, index) => {
      if (!panel) return
      const onBeforeMatch = () => setActive(index)
      panel.addEventListener('beforematch', onBeforeMatch)
      cleanups.push(() => panel.removeEventListener('beforematch', onBeforeMatch))
    })
    return () => cleanups.forEach(fn => fn())
  }, [examples])

  function selectTab(nextIndex: number, focusTab = false) {
    const wrapped = (nextIndex + examples.length) % examples.length
    setActive(wrapped)
    const target = tabRefs.current[wrapped]
    if (target) {
      target.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      if (focusTab) target.focus()
    }
  }

  return (
    <section className="rich-block role-examples" aria-labelledby={baseId + '-heading'}>
      <div className="rich-block-head">
        <p className="eyebrow">REAL-LIFE EXAMPLES</p>
        <h3 id={baseId + '-heading'}>Choose your world to see a ready-to-use prompt</h3>
        <p className="rich-sub">Switch tabs to see how the same idea works in everyday life, work, study, or a small business.</p>
      </div>

      <div className="role-tablist" role="tablist" aria-label="Choose example perspective">
        {examples.map((item, index) => {
          const Icon = audienceIcons[item.audience]
          const isSelected = active === index
          return (
            <button
              key={item.audience}
              ref={el => {
                tabRefs.current[index] = el
              }}
              id={`${baseId}-tab-${item.audience}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(index)}
              onKeyDown={event => {
                if (event.key === 'ArrowRight') {
                  event.preventDefault()
                  selectTab(index + 1, true)
                } else if (event.key === 'ArrowLeft') {
                  event.preventDefault()
                  selectTab(index - 1, true)
                } else if (event.key === 'Home') {
                  event.preventDefault()
                  selectTab(0, true)
                } else if (event.key === 'End') {
                  event.preventDefault()
                  selectTab(examples.length - 1, true)
                }
              }}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>

      <div className="role-panels">
        {examples.map((item, index) => {
          const isSelected = active === index
          return (
            <div
              key={item.audience}
              ref={el => {
                panelRefs.current[index] = el
              }}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${item.audience}`}
              hidden={isSelected ? undefined : ('until-found' as unknown as boolean)}
            >
              <div className="role-panel-card">
                <p className="role-scenario">
                  <strong>Goal:</strong> {item.scenario}
                </p>
                <div className="prompt-card">
                  <div className="prompt-card-top">
                    <span>Try pasting this prompt</span>
                    <CopyButton text={item.prompt} context={item.label} />
                  </div>
                  <blockquote>{item.prompt}</blockquote>
                </div>
                <p className="role-why">
                  <strong>Why it works:</strong> {item.whyItWorks}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab 1: AI or Regular Software? (Course 1, Lesson 1)
   -------------------------------------------------------------------------- */
const spotItems = [
  {
    id: 'timer',
    title: 'Kitchen countdown timer',
    detail: 'Rings after exactly 5 minutes every time.',
    answer: 'rules' as const,
    explanation: 'Fixed rule: count down the exact number you typed. No learning from examples needed.',
  },
  {
    id: 'dictation',
    title: 'Voice-to-text dictation',
    detail: 'Turns spoken words into text across different accents.',
    answer: 'ai' as const,
    explanation: 'Learned AI: studies millions of voice recordings so it handles speed, accents, and background noise.',
  },
  {
    id: 'calculator',
    title: 'Pocket calculator',
    detail: 'Always returns 144 when you enter 12 × 12.',
    answer: 'rules' as const,
    explanation: 'Fixed rule: pure arithmetic formulas written by humans.',
  },
  {
    id: 'photos',
    title: 'Searching “beach” in your phone photos',
    detail: 'Finds holiday pictures even when you never typed a label.',
    answer: 'ai' as const,
    explanation: 'Learned AI: recognises visual patterns like sand, waves, and sky from labelled training photos.',
  },
]

function SpotAiLab() {
  const [picks, setPicks] = useState<Record<string, 'rules' | 'ai'>>({})
  const answeredCount = Object.keys(picks).length
  const score = spotItems.filter(item => picks[item.id] === item.answer).length

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-spot-ai">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-spot-ai">AI or regular software?</h3>
        <p className="rich-sub">Decide whether each everyday tool uses fixed rules or patterns learned from examples.</p>
      </div>
      <div className="lab-grid-list">
        {spotItems.map(item => {
          const picked = picks[item.id]
          const isCorrect = picked === item.answer
          return (
            <div className="mini-lab-row" key={item.id}>
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
              <div className="mini-lab-actions" role="group" aria-label={`Classify ${item.title}`}>
                <button
                  type="button"
                  aria-pressed={picked === 'rules'}
                  onClick={() => setPicks(prev => ({ ...prev, [item.id]: 'rules' }))}
                >
                  Fixed rules
                </button>
                <button
                  type="button"
                  aria-pressed={picked === 'ai'}
                  onClick={() => setPicks(prev => ({ ...prev, [item.id]: 'ai' }))}
                >
                  Learned AI
                </button>
              </div>
              {picked && (
                <p className={'mini-lab-note ' + (isCorrect ? 'is-good' : 'is-warn')} role="status">
                  <strong>{isCorrect ? 'Spot on:' : 'Close —'}</strong> {item.explanation}
                </p>
              )}
            </div>
          )
        })}
      </div>
      <div className="mini-lab-status" aria-live="polite">
        {answeredCount > 0 && (
          <p>
            <strong>
              Progress: {answeredCount}/{spotItems.length} tried · {score}/{answeredCount} correct.
            </strong>{' '}
            {answeredCount === spotItems.length &&
              'Any task with messy real-world inputs (voices, photos, free text) is where AI shines.'}
          </p>
        )}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab 2: Training Data & Bias Simulator (Course 1, Lesson 2)
   -------------------------------------------------------------------------- */
type DatasetId = 'prizeOnly' | 'tiny' | 'balanced'

const datasets: Array<{
  id: DatasetId
  name: string
  summary: string
  results: Array<{ subject: string; verdict: 'Junk' | 'Inbox'; correct: boolean; reason: string }>
  lesson: string
}> = [
  {
    id: 'prizeOnly',
    name: 'Shortcut examples (every junk sample says “prize”)',
    summary: '50 junk emails mentioning prizes + 50 normal work emails.',
    results: [
      { subject: '“Claim your FREE cash prize today!”', verdict: 'Junk', correct: true, reason: 'Matches the “prize” pattern.' },
      {
        subject: '“Your child won a science prize at school”',
        verdict: 'Junk',
        correct: false,
        reason: 'False alarm! The model latched onto the word “prize” and missed the school context.',
      },
      { subject: '“Dentist reminder: Tuesday at 10:00”', verdict: 'Inbox', correct: true, reason: 'No scam keywords detected.' },
    ],
    lesson:
      'Because the training examples were narrow, the AI learned a lazy shortcut (“prize = junk”) and hid an important school email.',
  },
  {
    id: 'tiny',
    name: 'Too few examples (only 6 emails total)',
    summary: '3 junk emails + 3 normal emails.',
    results: [
      {
        subject: '“Claim your FREE cash prize today!”',
        verdict: 'Inbox',
        correct: false,
        reason: 'Missed spam — the model saw too few variations to recognise this phrasing.',
      },
      { subject: '“Your child won a science prize at school”', verdict: 'Inbox', correct: true, reason: 'Allowed through.' },
      { subject: '“Dentist reminder: Tuesday at 10:00”', verdict: 'Inbox', correct: true, reason: 'Allowed through.' },
    ],
    lesson: 'With too few examples, the model barely learns any reliable patterns and lets obvious junk slip past.',
  },
  {
    id: 'balanced',
    name: 'Diverse, balanced examples (1,000 varied emails)',
    summary: 'Many types of scams plus everyday family, school, and appointment emails.',
    results: [
      { subject: '“Claim your FREE cash prize today!”', verdict: 'Junk', correct: true, reason: 'Flags urgency + unknown sender + cash offer.' },
      { subject: '“Your child won a science prize at school”', verdict: 'Inbox', correct: true, reason: 'Recognises school context and keeps it safe.' },
      { subject: '“Dentist reminder: Tuesday at 10:00”', verdict: 'Inbox', correct: true, reason: 'Recognises appointment pattern.' },
    ],
    lesson:
      'Varied, realistic examples teach the AI context instead of brittle word shortcuts — that is why data quality matters so much.',
  },
]

function TrainingBiasLab() {
  const [selected, setSelected] = useState<DatasetId>('prizeOnly')
  const current = datasets.find(d => d.id === selected) ?? datasets[0]

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-training-bias">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-training-bias">See how training examples shape an AI filter</h3>
        <p className="rich-sub">Pick a set of training examples and watch how the mail filter handles three brand-new messages.</p>
      </div>

      <div className="mini-pill-row" role="group" aria-label="Choose training data">
        {datasets.map(ds => (
          <button key={ds.id} type="button" aria-pressed={selected === ds.id} onClick={() => setSelected(ds.id)}>
            {ds.name}
          </button>
        ))}
      </div>

      <div className="sim-panel" aria-live="polite">
        <p className="sim-caption">
          <strong>Training set:</strong> {current.summary}
        </p>
        <ul className="sim-email-list">
          {current.results.map(row => (
            <li key={row.subject} className={row.correct ? 'is-good' : 'is-warn'}>
              <div className="sim-email-top">
                <span>{row.subject}</span>
                <span className={'sim-tag ' + (row.correct ? 'good' : 'warn')}>
                  {row.verdict} · {row.correct ? 'Right call' : 'Mistake'}
                </span>
              </div>
              <small>{row.reason}</small>
            </li>
          ))}
        </ul>
        <p className="sim-takeaway">
          <strong>What just happened:</strong> {current.lesson}
        </p>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab 3: Spot the Hallucination + Privacy Check (Course 1, Lesson 3)
   -------------------------------------------------------------------------- */
const summaryLines = [
  {
    id: 'l1',
    text: 'The neighbourhood walking group meets at the Central Park fountain.',
    mistake: false,
    note: 'Accurate — matches the original note word for word.',
  },
  {
    id: 'l2',
    text: 'We will gather on Saturday at 10:00 AM and walk for 45 minutes.',
    mistake: true,
    note: 'Hallucination spotted! The original note said Sunday at 10:00 AM — the AI sounded confident while flipping the day.',
  },
  {
    id: 'l3',
    text: 'Bring comfortable shoes and a bottle of water.',
    mistake: false,
    note: 'Accurate — matches the original note.',
  },
]

const privacyCards = [
  {
    id: 'p1',
    item: 'A blank birthday party checklist for 12 guests',
    safe: true,
    note: 'Safe to share — no personal identities or confidential details.',
  },
  {
    id: 'p2',
    item: 'A photo of your passport or national ID card',
    safe: false,
    note: 'Keep private! Never upload identity documents, passwords, or bank numbers to a chat.',
  },
  {
    id: 'p3',
    item: 'A doctor’s lab sheet with your full name and ID removed',
    safe: true,
    note: 'Much safer once redacted — and still confirm any medical meaning with your doctor.',
  },
  {
    id: 'p4',
    item: 'A colleague’s salary spreadsheet with full names and home addresses',
    safe: false,
    note: 'Keep private! Remove names, addresses, and confidential company data first.',
  },
]

function FactPrivacyLab() {
  const [linePick, setLinePick] = useState<string | null>(null)
  const [privacyPicks, setPrivacyPicks] = useState<Record<string, boolean>>({})
  const pickedLine = summaryLines.find(l => l.id === linePick)

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-fact-privacy">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-fact-privacy">Part 1: Spot the hidden AI mistake</h3>
        <p className="rich-sub">
          Original note: <em>“Walking group meets Sunday at 10:00 AM by the Central Park fountain for a 45-minute loop. Bring water and comfortable shoes.”</em> Click the sentence where the AI slipped up.
        </p>
      </div>

      <div className="clickable-lines" role="group" aria-label="AI summary sentences">
        {summaryLines.map(line => (
          <button
            key={line.id}
            type="button"
            aria-pressed={linePick === line.id}
            className={linePick === line.id ? (line.mistake ? 'is-good' : 'is-warn') : ''}
            onClick={() => setLinePick(line.id)}
          >
            {line.text}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {pickedLine && (
          <p className={'mini-lab-note ' + (pickedLine.mistake ? 'is-good' : 'is-warn')}>
            <strong>{pickedLine.mistake ? 'Good eye!' : 'Check again:'}</strong> {pickedLine.note}
          </p>
        )}
      </div>

      <div className="lab-divider" />

      <div className="rich-block-head">
        <h4 className="lab-subhead">
          <ShieldCheck size={17} aria-hidden="true" /> Part 2: Safe to paste or keep private?
        </h4>
        <p className="rich-sub">Test your privacy instincts on four common situations.</p>
      </div>
      <div className="lab-grid-list">
        {privacyCards.map(card => {
          const choice = privacyPicks[card.id]
          const isAnswered = choice !== undefined
          const isRight = choice === card.safe
          return (
            <div className="mini-lab-row" key={card.id}>
              <div>
                <strong>{card.item}</strong>
              </div>
              <div className="mini-lab-actions" role="group" aria-label={`Privacy choice for ${card.item}`}>
                <button
                  type="button"
                  aria-pressed={choice === true}
                  onClick={() => setPrivacyPicks(prev => ({ ...prev, [card.id]: true }))}
                >
                  Safe to paste
                </button>
                <button
                  type="button"
                  aria-pressed={choice === false}
                  onClick={() => setPrivacyPicks(prev => ({ ...prev, [card.id]: false }))}
                >
                  Keep private
                </button>
              </div>
              {isAnswered && (
                <p className={'mini-lab-note ' + (isRight ? 'is-good' : 'is-warn')} role="status">
                  <strong>{isRight ? 'Correct:' : 'Careful:'}</strong> {card.note}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab 4: Live 4-Part Prompt Builder (Course 2, Lesson 1)
   -------------------------------------------------------------------------- */
function PromptBuilderLab() {
  const [parts, setParts] = useState({ context: false, format: false, rules: false })

  const promptPieces = [
    'Write an email to customer support about my broken fridge.',
    parts.context ? 'It stopped cooling yesterday, was bought 8 months ago, and is still under warranty.' : '',
    parts.format ? 'Keep it polite, clear, and under 80 words with a clear subject line.' : '',
    parts.rules ? 'Ask for the earliest repair slot and leave [ORDER NUMBER] blank — do not invent any dates.' : '',
  ].filter(Boolean)

  const assembledPrompt = promptPieces.join(' ')

  const score = 1 + Number(parts.context) + Number(parts.format) + Number(parts.rules)
  const simulatedReply =
    score === 1
      ? 'Dear Sir or Madam, I am writing to inform you that my refrigerator is currently not functioning properly. This has caused considerable inconvenience in my household and I would appreciate it if you could look into this matter at your earliest convenience. Please let me know what steps can be taken to resolve this issue...'
      : score === 2
        ? 'Hello Support Team, My refrigerator stopped cooling yesterday. I purchased it 8 months ago so it is still under warranty. Could you please help me arrange a technician visit? Let me know what details you need from me. Thank you!'
        : score === 3
          ? 'Subject: Warranty repair request — fridge not cooling\n\nHello Support Team,\nMy fridge (bought 8 months ago, under warranty) stopped cooling yesterday. Could you let me know the earliest available technician appointment? Happy to confirm any details you need.\nBest regards, [Your Name]'
          : 'Subject: Warranty repair request — Order [ORDER NUMBER]\n\nHello Support Team,\nMy refrigerator stopped cooling yesterday. It was purchased 8 months ago and is still under warranty (Order [ORDER NUMBER]).\nCould you let me know the earliest available repair appointment?\nThank you,\n[Your Name]'

  const ratingLabel =
    score === 1
      ? '1/4 · Vague (expect a generic, wordy draft)'
      : score === 2
        ? '2/4 · Better (includes key facts, still needs format & guardrails)'
        : score === 3
          ? '3/4 · Strong (clear and concise — add a rule so AI never invents details)'
          : '4/4 · Complete G-C-F-R prompt (ready to send after adding your order number!)'

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-prompt-builder">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-prompt-builder">Build a prompt live: watch the reply transform</h3>
        <p className="rich-sub">Start with the bare goal below, then switch on Context, Format, and Rules to see the difference.</p>
      </div>

      <div className="builder-toggles" role="group" aria-label="Prompt ingredients">
        <span className="builder-fixed">
          <Check size={14} aria-hidden="true" /> 1. Goal (always on)
        </span>
        <button
          type="button"
          aria-pressed={parts.context}
          onClick={() => setParts(p => ({ ...p, context: !p.context }))}
        >
          {parts.context ? <Check size={14} aria-hidden="true" /> : <Wand2 size={14} aria-hidden="true" />} 2. Add Context
        </button>
        <button
          type="button"
          aria-pressed={parts.format}
          onClick={() => setParts(p => ({ ...p, format: !p.format }))}
        >
          {parts.format ? <Check size={14} aria-hidden="true" /> : <Wand2 size={14} aria-hidden="true" />} 3. Add Format
        </button>
        <button
          type="button"
          aria-pressed={parts.rules}
          onClick={() => setParts(p => ({ ...p, rules: !p.rules }))}
        >
          {parts.rules ? <Check size={14} aria-hidden="true" /> : <Wand2 size={14} aria-hidden="true" />} 4. Add Rules
        </button>
      </div>

      <div className="builder-compare" aria-live="polite">
        <div className="prompt-card">
          <div className="prompt-card-top">
            <span>Your prompt ({ratingLabel})</span>
            <CopyButton text={assembledPrompt} context="built example" />
          </div>
          <blockquote>{assembledPrompt}</blockquote>
        </div>
        <div className="sim-reply-card">
          <strong>
            <MessageSquareText size={15} aria-hidden="true" /> Simulated AI reply
          </strong>
          <p>{simulatedReply}</p>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab 5: One-Shot vs. Follow-Up Coach (Course 2, Lesson 2)
   -------------------------------------------------------------------------- */
const journeys = [
  {
    id: 'trip',
    label: 'Plan a family day trip',
    turns: [
      {
        turn: 'Turn 1 · First draft',
        user: 'Suggest a day trip from Athens.',
        ai: 'You could visit Delphi, Nafplio, Hydra, Cape Sounion, or Meteora. Each offers history, scenery, and restaurants...',
        coach: 'Useful ideas, but way too broad — it does not know your driving limit, budget, or who is coming.',
      },
      {
        turn: 'Turn 2 · Quick follow-up (add context)',
        user: 'We are travelling with a 7-year-old and a grandparent who prefers flat walks. Keep driving under 1.5 hours each way.',
        ai: 'Great fit: Cape Sounion with an easy coastal lunch, or a flat waterfront stroll in Nafplio (about 2 hrs, slightly longer). For under 90 minutes, try Lavrio + Temple of Poseidon viewpoint + seaside lunch.',
        coach: 'Notice we did NOT start over! One natural follow-up cut out exhausting hikes and long drives.',
      },
      {
        turn: 'Turn 3 · Final polish (format & check)',
        user: 'Turn the Cape Sounion option into a simple timeline from 10 AM to 5 PM, and tell me which opening hours I should double-check before we leave.',
        ai: '10:00 Depart · 11:15 Coastal coffee stop · 12:30 Temple viewpoint (check official ticket & opening hours online) · 14:00 Flat seaside lunch · 16:00 Head back.',
        coach: 'Three short messages beat spending 10 minutes writing one giant prompt — and reminds you what to verify.',
      },
    ],
  },
  {
    id: 'explain',
    label: 'Understand a tricky bill',
    turns: [
      {
        turn: 'Turn 1 · First draft',
        user: 'Explain kilowatt-hours on an electricity bill.',
        ai: 'A kilowatt-hour (kWh) is a unit of energy equal to 3.6 megajoules, representing 1,000 watts of power sustained for one hour...',
        coach: 'Technically right, yet full of jargon (“megajoules”, “watts sustained”) that does not help you read your bill.',
      },
      {
        turn: 'Turn 2 · Quick follow-up (show the style you want)',
        user: 'Explain that in plain everyday English using household appliances like a kettle or heater.',
        ai: 'Think of 1 kWh as the electricity used to run a space heater for 1 hour, or to boil a full electric kettle about 10 times. Your bill multiplies your kWh by the price per unit.',
        coach: 'Asking for a household analogy immediately turned physics jargon into something anyone can picture.',
      },
      {
        turn: 'Turn 3 · Final polish (make it actionable)',
        user: 'Give me 3 quick questions to check on my bill to see why it jumped this month.',
        ai: '1) Did the total kWh used go up, or did the price per kWh change? 2) Is the reading marked “actual” or “estimated”? 3) Are there extra seasonal heating days in this billing period?',
        coach: 'In two tiny follow-ups you went from confusion to a practical 3-step checklist.',
      },
    ],
  },
]

function FollowupCoachLab() {
  const [journeyId, setJourneyId] = useState(journeys[0].id)
  const [step, setStep] = useState(0)
  const journey = journeys.find(j => j.id === journeyId) ?? journeys[0]
  const current = journey.turns[step]

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-followup-coach">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-followup-coach">Coach the reply in 3 short turns</h3>
        <p className="rich-sub">Pick a real-life scenario and step through how two quick follow-ups turn a bland reply into a great one.</p>
      </div>

      <div className="mini-pill-row" role="group" aria-label="Choose conversation scenario">
        {journeys.map(j => (
          <button
            key={j.id}
            type="button"
            aria-pressed={journeyId === j.id}
            onClick={() => {
              setJourneyId(j.id)
              setStep(0)
            }}
          >
            {j.label}
          </button>
        ))}
      </div>

      <div className="turn-steps" role="group" aria-label="Conversation turns">
        {journey.turns.map((t, i) => (
          <button key={t.turn} type="button" aria-pressed={step === i} onClick={() => setStep(i)}>
            {t.turn}
          </button>
        ))}
      </div>

      <div className="sim-panel" aria-live="polite">
        <p className="chat-bubble user">
          <strong>You:</strong> {current.user}
        </p>
        <p className="chat-bubble ai">
          <strong>Assistant:</strong> {current.ai}
        </p>
        <p className="sim-takeaway">
          <strong>Why this step works:</strong> {current.coach}
        </p>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab 6: Prompt Doctor + Personal Cheat Sheet (Course 2, Lesson 3)
   -------------------------------------------------------------------------- */
const weakCases = [
  {
    id: 'workout',
    weak: '“Make me a workout plan.”',
    symptom: 'Too vague — ignores age, fitness level, joints, equipment, and available time.',
    options: [
      {
        label: '“Make me the best workout plan ever, very detailed!”',
        good: false,
        feedback: 'Adding “best” or “very detailed” still leaves out who the plan is for.',
      },
      {
        label:
          '“Create a gentle 20-minute home routine for a 60-year-old beginner with sensitive knees, no equipment, 3 days/week, with safety reminders.”',
        good: true,
        feedback: 'Great prescription! Goal, Context (age + knees), Format (20 min, 3 days), and Safety Rule are all clear.',
      },
    ],
  },
  {
    id: 'teacher',
    weak: '“Write a message to my child’s teacher.”',
    symptom: 'Missing purpose, tone, and exact dates — the AI will have to guess everything.',
    options: [
      {
        label:
          '“Write a warm 4-sentence note to Ms. Elena letting her know Nikos has a dentist appointment on Thursday at 11 AM and will return by 1 PM. Ask if he will miss any homework.”',
        good: true,
        feedback: 'Spot on! Short, warm, and gives every real detail so nothing is invented.',
      },
      {
        label: '“Write a long, formal academic essay to a teacher about school.”',
        good: false,
        feedback: 'Wrong tone and format for a quick parent note.',
      },
    ],
  },
]

const cheatSheetText = `MY 4-PART AI PROMPT RECIPE (G-C-F-R)
1. Goal: What I want (draft, summarise, explain, plan, compare)
2. Context: Who it is for, tone, and real facts (never paste passwords/IDs!)
3. Format: Length or layout (e.g., "under 80 words", "5 bullets", "table")
4. Rules: What to avoid (e.g., "if anything is missing, ask me — do not guess")

FAVOURITE FOLLOW-UPS:
- "Cut this in half and use simpler everyday words."
- "Give me 3 different options: warm, formal, and short."
- "Before answering, ask me 3 quick questions to make this better."
- "List any dates or facts I should double-check."`

function PromptDoctorLab() {
  const [picks, setPicks] = useState<Record<string, number>>({})

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-prompt-doctor">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-prompt-doctor">Prompt Doctor: fix two weak requests</h3>
        <p className="rich-sub">Read each weak prompt and pick the stronger upgrade.</p>
      </div>

      <div className="lab-grid-list">
        {weakCases.map(item => {
          const picked = picks[item.id]
          const chosen = picked !== undefined ? item.options[picked] : null
          return (
            <div className="doctor-case" key={item.id}>
              <p className="doctor-weak">
                <AlertTriangle size={15} aria-hidden="true" /> Weak prompt: <strong>{item.weak}</strong>
              </p>
              <p className="doctor-symptom">{item.symptom}</p>
              <div className="clickable-lines" role="group" aria-label={`Choose upgrade for ${item.weak}`}>
                {item.options.map((opt, idx) => (
                  <button
                    key={opt.label}
                    type="button"
                    aria-pressed={picked === idx}
                    className={picked === idx ? (opt.good ? 'is-good' : 'is-warn') : ''}
                    onClick={() => setPicks(prev => ({ ...prev, [item.id]: idx }))}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {chosen && (
                <p className={'mini-lab-note ' + (chosen.good ? 'is-good' : 'is-warn')} role="status">
                  <strong>{chosen.good ? 'Healthy prompt!' : 'Still needs work:'}</strong> {chosen.feedback}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div className="lab-divider" />

      <div className="prompt-card cheat-sheet">
        <div className="prompt-card-top">
          <span>
            <Sparkles size={14} aria-hidden="true" /> Your reusable AI Cheat Sheet
          </span>
          <CopyButton text={cheatSheetText} context="4-part AI cheat sheet" />
        </div>
        <pre>{cheatSheetText}</pre>
      </div>
    </section>
  )
}

export function LessonLab({ labId }: { labId: LabId }) {
  switch (labId) {
    case 'spot-ai':
      return <SpotAiLab />
    case 'training-bias':
      return <TrainingBiasLab />
    case 'context-window':
      return <ContextWindowLab />
    case 'ai-modes':
      return <AiModesLab />
    case 'fact-privacy':
      return <FactPrivacyLab />
    case 'scam-radar':
      return <ScamRadarLab />
    case 'prompt-builder':
      return <PromptBuilderLab />
    case 'followup-coach':
      return <FollowupCoachLab />
    case 'multimodal':
      return <MultimodalLab />
    case 'roleplay-coach':
      return <RoleplayCoachLab />
    case 'delegate-check':
      return <DelegateCheckLab />
    case 'prompt-doctor':
      return <PromptDoctorLab />
    case 'agent-loop':
      return <AgentLoopLab />
    case 'context-stack':
      return <ContextStackLab />
    case 'automation-flow':
      return <AutomationFlowLab />
    case 'vibe-builder':
      return <VibeBuilderLab />
    default:
      return proLabIds.has(labId) ? <ProLessonLab labId={labId as ProLabId} /> : <ExtraLessonLab labId={labId as ExtraLabId} />
  }
}

/* --------------------------------------------------------------------------
   Mini-Lab 13: Chatbot or AI Agent? (Course 3, Lesson 1)
   -------------------------------------------------------------------------- */
const agentTasks = [
  {
    id: 'bday',
    task: 'Write a 2-sentence birthday text to your cousin.',
    best: 'chatbot' as const,
    explanation: 'A single fast reply is all you need — no multi-step tools or planning required.',
  },
  {
    id: 'dishwashers',
    task: 'Search live reviews for 3 quiet dishwashers under €600, extract decibel ratings, and build a table.',
    best: 'agent' as const,
    explanation: 'Multi-step planning + live web search + structured synthesis is a classic agentic task.',
  },
  {
    id: 'briefing',
    task: 'Read attached call notes, look up the client’s latest public announcement, and draft a pre-meeting brief for approval.',
    best: 'agent' as const,
    explanation: 'Combines file reading, live lookup, drafting, and a safe human approval checkpoint.',
  },
]

function AgentLoopLab() {
  const [picks, setPicks] = useState<Record<string, 'chatbot' | 'agent'>>({})

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-agent-loop">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-agent-loop">Quick Chatbot reply or Multi-Step AI Agent?</h3>
        <p className="rich-sub">Choose which approach fits each task best.</p>
      </div>
      <div className="lab-grid-list">
        {agentTasks.map(item => {
          const picked = picks[item.id]
          const correct = picked === item.best
          return (
            <div className="mini-lab-row" key={item.id}>
              <div><strong>{item.task}</strong></div>
              <div className="mini-lab-actions" role="group" aria-label={`Choose approach for: ${item.task.slice(0, 40)}`}>
                <button type="button" aria-pressed={picked === 'chatbot'} onClick={() => setPicks(p => ({ ...p, [item.id]: 'chatbot' }))}>
                  Quick Chatbot
                </button>
                <button type="button" aria-pressed={picked === 'agent'} onClick={() => setPicks(p => ({ ...p, [item.id]: 'agent' }))}>
                  Multi-Step Agent
                </button>
              </div>
              {picked && (
                <p className={'mini-lab-note ' + (correct ? 'is-good' : 'is-warn')} role="status">
                  <strong>{correct ? 'Spot on:' : 'Look closer:'}</strong> {item.explanation}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab 14: Project Instructions Builder (Course 3, Lesson 2)
   -------------------------------------------------------------------------- */
function ContextStackLab() {
  const [opts, setOpts] = useState({ plain: true, grounded: true, ask: true })
  const lines = [
    'Project standing instructions:',
    opts.plain ? '- Always write in clear, everyday English and keep answers concise (bullets over long essays).' : '',
    opts.grounded ? '- Rely strictly on the notes and PDFs attached in this Project; quote section names when possible.' : '',
    opts.ask ? '- If a date, name, or budget is missing, ask me first or mark it [TBD] instead of guessing.' : '',
  ].filter(Boolean)
  const text = lines.join('\n')

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-context-stack">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-context-stack">Assemble your reusable Project Instructions</h3>
        <p className="rich-sub">Toggle the guardrails you want, then copy and paste once into ChatGPT Projects or Claude Projects.</p>
      </div>
      <div className="builder-toggles" role="group" aria-label="Select standing project rules">
        <button type="button" aria-pressed={opts.plain} onClick={() => setOpts(o => ({ ...o, plain: !o.plain }))}>
          {opts.plain ? <Check size={14} aria-hidden="true" /> : <Wand2 size={14} aria-hidden="true" />} Plain &amp; concise tone
        </button>
        <button type="button" aria-pressed={opts.grounded} onClick={() => setOpts(o => ({ ...o, grounded: !o.grounded }))}>
          {opts.grounded ? <Check size={14} aria-hidden="true" /> : <Wand2 size={14} aria-hidden="true" />} Stick to attached files
        </button>
        <button type="button" aria-pressed={opts.ask} onClick={() => setOpts(o => ({ ...o, ask: !o.ask }))}>
          {opts.ask ? <Check size={14} aria-hidden="true" /> : <Wand2 size={14} aria-hidden="true" />} Never guess missing facts
        </button>
      </div>
      <div className="prompt-card" aria-live="polite">
        <div className="prompt-card-top">
          <span>Ready to paste into your Project Settings</span>
          <CopyButton text={text} context="project instructions" />
        </div>
        <pre>{text}</pre>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab 15: Safe Automation Destination Picker (Course 3, Lesson 3)
   -------------------------------------------------------------------------- */
const autoScenarios = [
  {
    id: 'inbound',
    label: 'New customer inquiry form → AI drafts reply',
    options: [
      { label: 'Save to Gmail Drafts for a 10-second human review', safe: true, note: 'Smart! You save 90% of typing time while catching any edge case before it reaches a customer.' },
      { label: 'Auto-email the customer immediately without reading', safe: false, note: 'Risky for a brand-new flow — one misread question or invented price harms trust.' },
    ],
  },
  {
    id: 'calendar',
    label: 'Sunday 7 PM calendar trigger → AI summarises next week',
    options: [
      { label: 'Send a private 6-line summary email to yourself', safe: true, note: 'Ideal low-risk automation — private, read-only, and immediately helpful every week.' },
      { label: 'Auto-cancel overlapping meetings on everyone’s calendar', safe: false, note: 'Never let an unattended automation delete or cancel events for other people!' },
    ],
  },
]

function AutomationFlowLab() {
  const [picks, setPicks] = useState<Record<string, number>>({})

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-automation-flow">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-automation-flow">Pick the safest destination for each automation</h3>
        <p className="rich-sub">See how smart human-in-the-loop checkpoints keep no-code automations stress-free.</p>
      </div>
      <div className="lab-grid-list">
        {autoScenarios.map(sc => {
          const picked = picks[sc.id]
          const chosen = picked !== undefined ? sc.options[picked] : null
          return (
            <div className="doctor-case" key={sc.id}>
              <strong>{sc.label}</strong>
              <div className="clickable-lines" role="group" aria-label={`Choose destination for ${sc.label}`}>
                {sc.options.map((opt, idx) => (
                  <button
                    key={opt.label}
                    type="button"
                    aria-pressed={picked === idx}
                    className={picked === idx ? (opt.safe ? 'is-good' : 'is-warn') : ''}
                    onClick={() => setPicks(p => ({ ...p, [sc.id]: idx }))}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {chosen && (
                <p className={'mini-lab-note ' + (chosen.safe ? 'is-good' : 'is-warn')} role="status">
                  <strong>{chosen.safe ? 'Safe workflow:' : 'High risk:'}</strong> {chosen.note}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab 16: Safe to Vibe-Code Check (Course 3, Lesson 4)
   -------------------------------------------------------------------------- */
const vibeCases = [
  {
    id: 'scaler',
    title: 'A personal Recipe Scaler & cooking checklist saved locally in your browser',
    safe: true,
    note: 'Perfect for vibe coding! Zero private database, zero payments, immediately useful.',
  },
  {
    id: 'clinic',
    title: 'A public clinic portal storing patient medical files and passwords',
    safe: false,
    note: 'Needs professional security engineering & legal compliance — never ship unreviewed vibe-coded health/auth apps.',
  },
  {
    id: 'quiz-app',
    title: 'A French vocabulary flashcard trainer for your upcoming trip',
    safe: true,
    note: 'Awesome weekend mini-tool! Describe 3 simple features, test on mobile, and enjoy.',
  },
]

function VibeBuilderLab() {
  const [picks, setPicks] = useState<Record<string, boolean>>({})

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-vibe-builder">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-vibe-builder">Safe to vibe-code or call a pro developer?</h3>
        <p className="rich-sub">Check your instincts on three real mini-app ideas.</p>
      </div>
      <div className="lab-grid-list">
        {vibeCases.map(item => {
          const picked = picks[item.id]
          const answered = picked !== undefined
          const right = picked === item.safe
          return (
            <div className="mini-lab-row" key={item.id}>
              <div><strong>{item.title}</strong></div>
              <div className="mini-lab-actions" role="group" aria-label={`Evaluate vibe coding safety for: ${item.title.slice(0, 40)}`}>
                <button type="button" aria-pressed={picked === true} onClick={() => setPicks(p => ({ ...p, [item.id]: true }))}>
                  Safe to vibe-code
                </button>
                <button type="button" aria-pressed={picked === false} onClick={() => setPicks(p => ({ ...p, [item.id]: false }))}>
                  Call a pro developer
                </button>
              </div>
              {answered && (
                <p className={'mini-lab-note ' + (right ? 'is-good' : 'is-warn')} role="status">
                  <strong>{right ? 'Right call:' : 'Think about risk:'}</strong> {item.note}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab: Context Window / New Chat Simulator (Course 1, Lesson 3)
   -------------------------------------------------------------------------- */
const deskStates = [
  {
    id: 'messy',
    label: 'Cluttered chat (45 messages · 3 mixed topics)',
    desk: 'On the AI’s desk: Holiday hotel search + pasta recipe + old tax note + your new cover letter request.',
    reply:
      '“Dear Hiring Manager, I am excited to bring my sunny hospitality spirit and organized travel-planning energy to your accounting role...”',
    verdict: 'Notice how old holiday details leaked into a serious job email! Too much unrelated history dilutes focus.',
    good: false,
  },
  {
    id: 'fresh',
    label: 'Fresh New Chat (clean desk)',
    desk: 'On the AI’s desk: Only your clear 3-line job cover letter request and background.',
    reply:
      '“Dear Hiring Manager, With five years of bookkeeping experience and a record of error-free monthly reconciliations, I would love to bring calm reliability to your accounting team...”',
    verdict: 'Clean desk = sharp, focused tone! Starting a New Chat whenever you switch topics is the #1 beginner habit.',
    good: true,
  },
  {
    id: 'recap',
    label: 'New Chat + 4-bullet handoff recap',
    desk: 'On the AI’s desk: A crisp 4-bullet summary of confirmed decisions from yesterday’s long brainstorming chat.',
    reply:
      '“Based on your confirmed date (May 18), 14 guests, vegetarian menu, and €250 budget, here is your timeline and shopping checklist...”',
    verdict: 'Best of both worlds: you keep every confirmed decision while leaving 40 messy early drafts behind.',
    good: true,
  },
]

function ContextWindowLab() {
  const [selected, setSelected] = useState(deskStates[0].id)
  const current = deskStates.find(s => s.id === selected) ?? deskStates[0]

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-context-window">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-context-window">Watch the AI’s “desk” fill up</h3>
        <p className="rich-sub">Switch between a cluttered chat and a clean New Chat to see how working memory changes the reply.</p>
      </div>
      <div className="mini-pill-row" role="group" aria-label="Choose conversation desk state">
        {deskStates.map(state => (
          <button key={state.id} type="button" aria-pressed={selected === state.id} onClick={() => setSelected(state.id)}>
            {state.label}
          </button>
        ))}
      </div>
      <div className="sim-panel" aria-live="polite">
        <p className="sim-caption">
          <strong>What the AI sees:</strong> {current.desk}
        </p>
        <p className="chat-bubble ai">
          <strong>Sample reply:</strong> {current.reply}
        </p>
        <p className={'mini-lab-note ' + (current.good ? 'is-good' : 'is-warn')}>
          <strong>{current.good ? 'Sharp result:' : 'Cluttered desk:'}</strong> {current.verdict}
        </p>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab: Pick the Right AI Mode (Course 1, Lesson 4)
   -------------------------------------------------------------------------- */
const modeTasks = [
  {
    id: 'museum',
    task: 'Check whether the local museum is open today and what tickets cost right now.',
    best: 'search' as const,
    explanation: 'AI + Web Search checks live websites and gives clickable official links — plain chat may guess outdated hours.',
  },
  {
    id: 'spanish',
    task: 'Practise ordering coffee in Spanish while taking an evening walk.',
    best: 'voice' as const,
    explanation: 'Voice mode lets you speak hands-free and hear pronunciation naturally.',
  },
  {
    id: 'washer',
    task: 'Find out what a strange flashing icon on your washing machine means.',
    best: 'photo' as const,
    explanation: 'Photo / Camera mode lets you snap the symbol directly instead of trying to describe it in words.',
  },
  {
    id: 'toast',
    task: 'Brainstorm three warm ideas for a 60th birthday toast.',
    best: 'chat' as const,
    explanation: 'Plain Chat excels at creative brainstorming, tone, and drafting from your personal memories.',
  },
]

const modeChoices = [
  { id: 'chat' as const, label: 'Plain Chat' },
  { id: 'search' as const, label: 'Web Search' },
  { id: 'voice' as const, label: 'Voice Mode' },
  { id: 'photo' as const, label: 'Photo / Camera' },
]

function AiModesLab() {
  const [picks, setPicks] = useState<Record<string, (typeof modeChoices)[number]['id']>>({})

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-ai-modes">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-ai-modes">Pick the best built-in AI mode</h3>
        <p className="rich-sub">Match each everyday situation to the mode inside your assistant that handles it fastest and safest.</p>
      </div>
      <div className="lab-grid-list">
        {modeTasks.map(item => {
          const picked = picks[item.id]
          const correct = picked === item.best
          return (
            <div className="mini-lab-row" key={item.id}>
              <div>
                <strong>{item.task}</strong>
              </div>
              <div className="mini-lab-actions" role="group" aria-label={`Choose AI mode for: ${item.task}`}>
                {modeChoices.map(choice => (
                  <button
                    key={choice.id}
                    type="button"
                    aria-pressed={picked === choice.id}
                    onClick={() => setPicks(prev => ({ ...prev, [item.id]: choice.id }))}
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
              {picked && (
                <p className={'mini-lab-note ' + (correct ? 'is-good' : 'is-warn')} role="status">
                  <strong>{correct ? 'Best pick:' : 'Try another mode:'}</strong> {item.explanation}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab: Scam & Deepfake Radar (Course 1, Lesson 6)
   -------------------------------------------------------------------------- */
const scamItems = [
  {
    id: 'voice-call',
    title: 'Urgent call sounding like your nephew: “I lost my wallet at the airport — please wire €400 right now and don’t tell Mum!”',
    isScam: true,
    note: 'Major red flag! AI voice cloning + panic + secrecy (“don’t tell anyone”). Hang up and call your nephew directly on his saved number, or ask for your family safe word.',
  },
  {
    id: 'bank-email',
    title: 'Polite, typo-free email from “Your Bank Security”: “Unusual login detected. Click this link within 15 minutes and confirm your PIN.”',
    isScam: true,
    note: 'Classic AI-written phishing! Good grammar means nothing anymore. Real banks never ask for your PIN via an urgent link — open your bank’s official app yourself.',
  },
  {
    id: 'library-news',
    title: 'Monthly newsletter from your local library listing Saturday’s free book club — no links asking for passwords, codes, or payment.',
    isScam: false,
    note: 'Looks normal — no artificial urgency, no secret money transfer, and no request for credentials.',
  },
]

function ScamRadarLab() {
  const [picks, setPicks] = useState<Record<string, boolean>>({})

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-scam-radar">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-scam-radar">Scam & deepfake radar</h3>
        <p className="rich-sub">Decide which messages call for the “Pause, hang up, and verify independently” rule.</p>
      </div>
      <div className="lab-grid-list">
        {scamItems.map(item => {
          const picked = picks[item.id]
          const answered = picked !== undefined
          const right = picked === item.isScam
          return (
            <div className="mini-lab-row" key={item.id}>
              <div>
                <strong>{item.title}</strong>
              </div>
              <div className="mini-lab-actions" role="group" aria-label={`Evaluate safety for: ${item.title.slice(0, 45)}`}>
                <button
                  type="button"
                  aria-pressed={picked === true}
                  onClick={() => setPicks(prev => ({ ...prev, [item.id]: true }))}
                >
                  Red flag — verify independently
                </button>
                <button
                  type="button"
                  aria-pressed={picked === false}
                  onClick={() => setPicks(prev => ({ ...prev, [item.id]: false }))}
                >
                  Looks safe
                </button>
              </div>
              {answered && (
                <p className={'mini-lab-note ' + (right ? 'is-good' : 'is-warn')} role="status">
                  <strong>{right ? 'Good call:' : 'Look closer:'}</strong> {item.note}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab: Multimodal Photo & File Prompt Picker (Course 2, Lesson 3)
   -------------------------------------------------------------------------- */
const multimodalCases = [
  {
    id: 'menu',
    label: 'Photo of a foreign menu',
    weak: '“Translate this.”',
    weakResult: 'Dumps 45 dishes in awkward literal English without telling you what ingredients are inside.',
    strong:
      '“From this menu photo, list only vegetarian or seafood mains in plain English, explain any local dish in 1 short line, and flag anything that might contain nuts.”',
    strongResult: 'Gives a clean 6-item shortlist tailored to your table in 5 seconds.',
  },
  {
    id: 'pdf',
    label: '12-page rental agreement PDF',
    weak: '“Read this PDF.”',
    weakResult: 'Produces a vague paragraph that skips deposit rules, notice periods, and pet clauses.',
    strong:
      '“From this anonymised rental PDF, extract only: (1) monthly rent & due date, (2) deposit return rules, (3) notice period to leave, and (4) any maintenance duties. Cite the section number for each — write Not stated if missing.”',
    strongResult: 'Gives an instant 4-part checklist with section numbers you can verify yourself.',
  },
  {
    id: 'handwritten',
    label: 'Photo of a handwritten note',
    weak: '“Type this out.”',
    weakResult: 'Quietly guesses two smudged numbers without telling you it wasn’t sure.',
    strong:
      '“Transcribe this handwritten recipe into a clean ingredient list and numbered steps. If any word or measurement is hard to read, mark it [UNCLEAR] instead of guessing.”',
    strongResult: 'Clean digital recipe with explicit [UNCLEAR] flags so you double-check only the smudged spots.',
  },
]

function MultimodalLab() {
  const [selected, setSelected] = useState(multimodalCases[0].id)
  const [mode, setMode] = useState<'weak' | 'strong'>('weak')
  const current = multimodalCases.find(c => c.id === selected) ?? multimodalCases[0]

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-multimodal">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-multimodal">Compare vague vs. focused photo & PDF prompts</h3>
        <p className="rich-sub">Pick an everyday upload, then toggle between a vague caption and a focused multimodal prompt.</p>
      </div>
      <div className="mini-pill-row" role="group" aria-label="Choose uploaded file example">
        {multimodalCases.map(item => (
          <button
            key={item.id}
            type="button"
            aria-pressed={selected === item.id}
            onClick={() => {
              setSelected(item.id)
              setMode('weak')
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="turn-steps" role="group" aria-label="Compare prompt quality">
        <button type="button" aria-pressed={mode === 'weak'} onClick={() => setMode('weak')}>
          Vague caption
        </button>
        <button type="button" aria-pressed={mode === 'strong'} onClick={() => setMode('strong')}>
          Focused multimodal prompt
        </button>
      </div>
      <div className="sim-panel" aria-live="polite">
        <div className="prompt-card">
          <div className="prompt-card-top">
            <span>{mode === 'weak' ? 'Vague caption' : 'Focused prompt (ready to reuse)'}</span>
            {mode === 'strong' && <CopyButton text={current.strong.replace(/^“|”$/g, '')} context={current.label} />}
          </div>
          <blockquote>{mode === 'weak' ? current.weak : current.strong}</blockquote>
        </div>
        <p className={'mini-lab-note ' + (mode === 'strong' ? 'is-good' : 'is-warn')}>
          <strong>What you get:</strong> {mode === 'weak' ? current.weakResult : current.strongResult}
        </p>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab: Coaching & Role-Play Mode Switcher (Course 2, Lesson 4)
   -------------------------------------------------------------------------- */
const coachModes = [
  {
    id: 'tutor',
    label: 'Patient Tutor (Socratic)',
    prompt:
      'Be my patient tutor for understanding home solar panels. Ask me one short question at a time to check what I already know, explain in plain everyday language, and never dump more than 4 lines at once.',
    preview:
      '“Great topic! Before we dive in, what is your main goal with solar panels — lowering monthly bills, backup power during outages, or both? Reply in one sentence and we’ll build from there.”',
    why: 'Turns passive reading into an easy, personalized conversation at your exact pace.',
  },
  {
    id: 'interviewer',
    label: 'Job Interview Coach',
    prompt:
      'Act as a friendly but realistic hiring manager interviewing me for an office coordinator role. Ask me one question at a time. After each answer, give me 1 thing I did well and 1 concrete way to make it stronger.',
    preview:
      '“Welcome! Let’s start with a common opener: Tell me about a time you had to juggle two urgent tasks at once — how did you decide what came first?”',
    why: 'Lets you rehearse calm, concrete stories in private before a real interview.',
  },
  {
    id: 'critic',
    label: 'Friendly Critic (Devil’s Advocate)',
    prompt:
      'Review my plan below as a thoughtful, honest critic — do not flatter me. Point out the top 3 blind spots, hidden costs, or questions a sceptical person would ask, and suggest one practical fix for each: [paste plan]',
    preview:
      '“Three blind spots to check before you commit: (1) Your timeline leaves zero buffer if a supplier is late; (2) You didn’t include return-shipping costs; (3) Beginners may need a 1-minute setup video.”',
    why: 'Overcomes AI’s natural habit of agreeing with everything you say.',
  },
]

function RoleplayCoachLab() {
  const [selected, setSelected] = useState(coachModes[0].id)
  const current = coachModes.find(m => m.id === selected) ?? coachModes[0]

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-roleplay-coach">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-roleplay-coach">Flip the script: pick a coaching persona</h3>
        <p className="rich-sub">Instead of asking AI to write for you, try one of these three coaching modes and copy the starter prompt.</p>
      </div>
      <div className="mini-pill-row" role="group" aria-label="Choose coaching persona">
        {coachModes.map(mode => (
          <button key={mode.id} type="button" aria-pressed={selected === mode.id} onClick={() => setSelected(mode.id)}>
            {mode.label}
          </button>
        ))}
      </div>
      <div className="sim-panel" aria-live="polite">
        <div className="prompt-card">
          <div className="prompt-card-top">
            <span>Starter prompt · {current.label}</span>
            <CopyButton text={current.prompt} context={current.label} />
          </div>
          <blockquote>{current.prompt}</blockquote>
        </div>
        <p className="chat-bubble ai">
          <strong>How the AI responds:</strong> {current.preview}
        </p>
        <p className="sim-takeaway">
          <strong>Why it works:</strong> {current.why}
        </p>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   Mini-Lab: Delegate to AI or Do It Yourself? (Course 2, Lesson 5)
   -------------------------------------------------------------------------- */
const delegateTasks = [
  {
    id: 'groceries',
    task: 'Turn 5 messy family dinner ideas into one shopping list grouped by supermarket aisle.',
    best: 'ai' as const,
    explanation: 'Great for AI! Tedious sorting, grouping, and removing duplicate ingredients takes AI 3 seconds and is effortless to scan.',
  },
  {
    id: 'condolence',
    task: 'Write a short, heartfelt sympathy card to a close friend who lost a loved one.',
    best: 'human' as const,
    explanation: 'Keep it human! Three honest sentences from your own heart mean infinitely more than polished AI prose.',
  },
  {
    id: 'apartments',
    task: 'Compare 3 apartment listings by rent, bills, commute time, and missing questions to ask the landlord.',
    best: 'team' as const,
    explanation: 'AI + Human teamwork: let AI build the clean side-by-side table, then you verify the rent numbers and make the final choice.',
  },
  {
    id: 'tax-final',
    task: 'Submit a binding tax or legal filing using numbers calculated solely by a chatbot without checking.',
    best: 'human' as const,
    explanation: 'Never delegate blindly! High-stakes tax, legal, or medical decisions require official tools or a qualified professional.',
  },
]

const delegateChoices = [
  { id: 'ai' as const, label: 'Delegate to AI' },
  { id: 'team' as const, label: 'AI draft + human check' },
  { id: 'human' as const, label: 'Keep human / pro' },
]

function DelegateCheckLab() {
  const [picks, setPicks] = useState<Record<string, (typeof delegateChoices)[number]['id']>>({})

  return (
    <section className="rich-block mini-lab" aria-labelledby="lab-delegate-check">
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id="lab-delegate-check">Delegate to AI, team up, or keep it human?</h3>
        <p className="rich-sub">Smart AI fluency means knowing both where AI saves time and where human judgment belongs.</p>
      </div>
      <div className="lab-grid-list">
        {delegateTasks.map(item => {
          const picked = picks[item.id]
          const correct = picked === item.best
          return (
            <div className="mini-lab-row" key={item.id}>
              <div>
                <strong>{item.task}</strong>
              </div>
              <div className="mini-lab-actions" role="group" aria-label={`Delegation choice for: ${item.task.slice(0, 45)}`}>
                {delegateChoices.map(choice => (
                  <button
                    key={choice.id}
                    type="button"
                    aria-pressed={picked === choice.id}
                    onClick={() => setPicks(prev => ({ ...prev, [item.id]: choice.id }))}
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
              {picked && (
                <p className={'mini-lab-note ' + (correct ? 'is-good' : 'is-warn')} role="status">
                  <strong>{correct ? 'Smart delegation:' : 'Think about trade-offs:'}</strong> {item.explanation}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
