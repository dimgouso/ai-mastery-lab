import {
  Camera,
  Check,
  Globe,
  MessageSquare,
  Mic,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import { useId, useState } from 'react'
import type { LabId } from './curriculum'
import { ExtraLessonVisual, type ExtraLabId } from './extra-visuals'
import { ProLessonVisual, proLabIds, type ProLabId } from './pro-interactive'
import './lesson-visuals.css'

/* --------------------------------------------------------------------------
   1. Rules vs. Learning AI — Animated Flow Diagram (Course 1, Lesson 1)
   -------------------------------------------------------------------------- */
function SpotAiVisual() {
  const [inputMode, setInputMode] = useState<'clean' | 'messy'>('messy')
  const [playing, setPlaying] = useState(true)

  return (
    <figure className={'viz-stage' + (playing ? ' is-playing' : ' is-paused')}>
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">ANIMATED EXPLAINER</span>
          <figcaption>Watch how rigid software vs. AI handles a messy real-world input</figcaption>
        </div>
        <button type="button" className="viz-control" onClick={() => setPlaying(p => !p)}>
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span>{playing ? 'Pause animation' : 'Play animation'}</span>
        </button>
      </div>

      <div className="viz-pills" role="group" aria-label="Choose test input">
        <button type="button" aria-pressed={inputMode === 'clean'} onClick={() => setInputMode('clean')}>
          Exact input: “5:00”
        </button>
        <button type="button" aria-pressed={inputMode === 'messy'} onClick={() => setInputMode('messy')}>
          Messy voice input: “Uh, five mins please!”
        </button>
      </div>

      <div className="viz-split">
        <div className={'viz-pipe ' + (inputMode === 'messy' ? 'is-jammed' : 'is-ok')}>
          <div className="viz-pipe-head">
            <strong>Traditional software</strong>
            <span>Fixed IF → THEN rule</span>
          </div>
          <svg viewBox="0 0 320 96" className="viz-svg" aria-hidden="true">
            <rect x="8" y="28" width="76" height="40" rx="10" className="svg-node" />
            <text x="46" y="52" textAnchor="middle" className="svg-label">
              {inputMode === 'clean' ? '5:00' : '“five mins”'}
            </text>
            <line x1="84" y1="48" x2="128" y2="48" className="svg-wire" />
            <circle cx="106" cy="48" r="4.5" className="svg-pulse pulse-a" />
            <rect x="128" y="22" width="74" height="52" rx="10" className="svg-gear-box" />
            <text x="165" y="45" textAnchor="middle" className="svg-label">IF “5:00”</text>
            <text x="165" y="61" textAnchor="middle" className="svg-sub">exact match</text>
            <line x1="202" y1="48" x2="244" y2="48" className="svg-wire" />
            <rect x="244" y="28" width="68" height="40" rx="10" className={inputMode === 'messy' ? 'svg-node-warn' : 'svg-node-good'} />
            <text x="278" y="52" textAnchor="middle" className="svg-label">
              {inputMode === 'clean' ? 'Rings!' : 'Error ✕'}
            </text>
          </svg>
          <p className="viz-foot">
            {inputMode === 'clean'
              ? 'Exact match works reliably every single time.'
              : 'Rigid rules break as soon as wording, accent, or phrasing varies.'}
          </p>
        </div>

        <div className="viz-pipe is-ok">
          <div className="viz-pipe-head">
            <strong>Learning AI</strong>
            <span>Patterns from millions of examples</span>
          </div>
          <svg viewBox="0 0 320 96" className="viz-svg" aria-hidden="true">
            <rect x="8" y="28" width="76" height="40" rx="10" className="svg-node" />
            <text x="46" y="52" textAnchor="middle" className="svg-label">
              {inputMode === 'clean' ? '5:00' : '“five mins”'}
            </text>
            <g className="svg-net-wires">
              <line x1="84" y1="48" x2="138" y2="24" />
              <line x1="84" y1="48" x2="138" y2="48" />
              <line x1="84" y1="48" x2="138" y2="72" />
              <line x1="138" y1="24" x2="192" y2="34" />
              <line x1="138" y1="48" x2="192" y2="34" />
              <line x1="138" y1="48" x2="192" y2="62" />
              <line x1="138" y1="72" x2="192" y2="62" />
              <line x1="192" y1="34" x2="244" y2="48" />
              <line x1="192" y1="62" x2="244" y2="48" />
            </g>
            <circle cx="138" cy="24" r="9" className="svg-neuron n1" />
            <circle cx="138" cy="48" r="9" className="svg-neuron n2" />
            <circle cx="138" cy="72" r="9" className="svg-neuron n3" />
            <circle cx="192" cy="34" r="9" className="svg-neuron n2" />
            <circle cx="192" cy="62" r="9" className="svg-neuron n1" />
            <rect x="244" y="28" width="68" height="40" rx="10" className="svg-node-good" />
            <text x="278" y="52" textAnchor="middle" className="svg-label">5 min ✓</text>
          </svg>
          <p className="viz-foot">
            Pattern layers recognise the meaning whether you type “5:00” or speak casually with background noise.
          </p>
        </div>
      </div>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   2. Training Data Variety — Live Animated Bar Chart (Course 1, Lesson 2)
   -------------------------------------------------------------------------- */
const varietySteps = [
  {
    label: 'Narrow (“prize” scams only)',
    caught: 64,
    falseAlarms: 48,
    summary: 'Almost half of legitimate school/family emails mentioning “prize” get wrongly tossed into Junk!',
  },
  {
    label: 'Mixed (500 examples)',
    caught: 84,
    falseAlarms: 16,
    summary: 'Better balance — catches most scams while cutting false alarms by two-thirds.',
  },
  {
    label: 'Diverse & realistic (10,000+ examples)',
    caught: 96,
    falseAlarms: 2,
    summary: 'Learns real context instead of brittle word shortcuts: high protection and almost zero false alarms.',
  },
]

function TrainingBiasVisual() {
  const [level, setLevel] = useState(0)
  const sliderId = useId()
  const data = varietySteps[level]

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE CHART</span>
          <figcaption>Drag the training-variety slider to see false alarms drop</figcaption>
        </div>
      </div>

      <div className="viz-slider-row">
        <label htmlFor={sliderId}>
          Training data variety: <strong>{data.label}</strong>
        </label>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={2}
          step={1}
          value={level}
          onChange={e => setLevel(Number(e.target.value))}
        />
        <div className="viz-slider-ticks" aria-hidden="true">
          <span>Narrow</span>
          <span>Mixed</span>
          <span>Diverse</span>
        </div>
      </div>

      <div className="viz-bars" aria-live="polite">
        <div className="viz-bar-row">
          <div className="viz-bar-label">
            <span>Real junk mail caught (higher is better)</span>
            <strong>{data.caught}%</strong>
          </div>
          <div className="viz-bar-track">
            <div className="viz-bar-fill good" style={{ transform: `scaleX(${data.caught / 100})` }} />
          </div>
        </div>
        <div className="viz-bar-row">
          <div className="viz-bar-label">
            <span>Legitimate emails wrongly blocked (lower is better)</span>
            <strong>{data.falseAlarms}%</strong>
          </div>
          <div className="viz-bar-track">
            <div className="viz-bar-fill warn" style={{ transform: `scaleX(${data.falseAlarms / 100})` }} />
          </div>
        </div>
      </div>
      <p className="viz-foot">{data.summary}</p>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   3. Context Window "Desk" + Next-Word Probability Chart (Course 1, Lesson 3)
   -------------------------------------------------------------------------- */
const deskCardsPool = [
  { tag: 'Topic 1', text: 'Holiday hotel ideas' },
  { tag: 'Topic 1', text: 'Ferry times & beaches' },
  { tag: 'Topic 2', text: 'Grandma’s pasta sauce' },
  { tag: 'Topic 2', text: 'Grocery list' },
  { tag: 'Topic 3', text: 'Formal job cover letter' },
]

const nextWords = [
  { word: 'noon', pct: 62 },
  { word: 'morning', pct: 23 },
  { word: 'afternoon', pct: 11 },
  { word: 'midnight', pct: 4 },
]

function ContextWindowVisual() {
  const [count, setCount] = useState(2)
  const fillPct = Math.min(100, count * 20)
  const crowded = count >= 4

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE VISUALIZER</span>
          <figcaption>See how an AI’s “desk” fills up — and how it picks the next word</figcaption>
        </div>
      </div>

      <div className="viz-split">
        <div className="viz-card-box">
          <div className="viz-pipe-head">
            <strong>AI working desk (Context Window)</strong>
            <span className={crowded ? 'viz-badge-warn' : 'viz-badge-good'}>{fillPct}% full</span>
          </div>
          <div className="viz-bar-track">
            <div className={'viz-bar-fill ' + (crowded ? 'warn' : 'good')} style={{ transform: `scaleX(${fillPct / 100})` }} />
          </div>
          <div className="desk-cards" aria-live="polite">
            {deskCardsPool.slice(0, count).map((card, idx) => (
              <div key={card.text} className={'desk-card' + (crowded && idx === 0 ? ' is-fading' : '')}>
                <span>{card.tag}</span>
                <strong>{card.text}</strong>
                {crowded && idx === 0 && <small>Slipping off desk</small>}
              </div>
            ))}
          </div>
          <div className="viz-pills">
            <button type="button" disabled={count >= deskCardsPool.length} onClick={() => setCount(c => Math.min(deskCardsPool.length, c + 1))}>
              <Plus size={14} aria-hidden="true" /> Pile on another topic
            </button>
            <button type="button" onClick={() => setCount(1)}>
              <RotateCcw size={14} aria-hidden="true" /> Start New Chat
            </button>
          </div>
        </div>

        <div className="viz-card-box">
          <div className="viz-pipe-head">
            <strong>Next-word prediction</strong>
            <span>“Picnic on Sunday at ___”</span>
          </div>
          <div className="viz-bars compact">
            {nextWords.map(item => (
              <div className="viz-bar-row" key={item.word}>
                <div className="viz-bar-label">
                  <span>“{item.word}”</span>
                  <strong>{item.pct}%</strong>
                </div>
                <div className="viz-bar-track">
                  <div className="viz-bar-fill good" style={{ transform: `scaleX(${item.pct / 100})` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="viz-foot">An LLM predicts the most likely next word-piece from your open conversation — not from a fixed lookup table.</p>
        </div>
      </div>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   4. One Assistant, 4 Superpowers — Interactive Mode Hub (Course 1, Lesson 4)
   -------------------------------------------------------------------------- */
const hubModes = [
  {
    id: 'chat',
    name: 'Plain Chat',
    icon: MessageSquare,
    use: 'Drafting emails, brainstorming, simplifying tough text, translating.',
    watch: 'Does not know today’s live prices or news unless Web Search is on.',
    anim: 'chat',
  },
  {
    id: 'search',
    name: 'Web Search',
    icon: Globe,
    use: 'Opening hours, ferry/train schedules, current prices, recent rules.',
    watch: 'Always click the source link before booking or paying.',
    anim: 'search',
  },
  {
    id: 'voice',
    name: 'Voice Mode',
    icon: Mic,
    use: 'Hands-free kitchen help, walking brainstorms, spoken language practice.',
    watch: 'Ask for “20-second answers” so it stays conversational.',
    anim: 'voice',
  },
  {
    id: 'photo',
    name: 'Photos & Files',
    icon: Camera,
    use: 'Menus, appliance symbols, handwritten recipes, long PDF manuals.',
    watch: 'Crop or cover personal addresses and ID numbers before uploading.',
    anim: 'photo',
  },
] as const

function AiModesVisual() {
  const [active, setActive] = useState<(typeof hubModes)[number]['id']>('voice')
  const [playing, setPlaying] = useState(true)
  const current = hubModes.find(m => m.id === active) ?? hubModes[0]

  return (
    <figure className={'viz-stage' + (playing ? ' is-playing' : ' is-paused')}>
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE MAP</span>
          <figcaption>One AI assistant, four built-in modes — click each tile to inspect</figcaption>
        </div>
        <button type="button" className="viz-control" onClick={() => setPlaying(p => !p)}>
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span>{playing ? 'Pause animation' : 'Play animation'}</span>
        </button>
      </div>

      <div className="hub-grid" role="group" aria-label="Explore the four AI modes">
        {hubModes.map(mode => {
          const Icon = mode.icon
          const selected = active === mode.id
          return (
            <button key={mode.id} type="button" className="hub-tile" aria-pressed={selected} onClick={() => setActive(mode.id)}>
              <span className="hub-icon">
                <Icon size={20} aria-hidden="true" />
              </span>
              <strong>{mode.name}</strong>
              {mode.id === 'voice' && (
                <span className="wave-bars" aria-hidden="true">
                  <i /><i /><i /><i /><i />
                </span>
              )}
              {mode.id === 'search' && <span className="hub-mini-tag">Live links ↗</span>}
              {mode.id === 'chat' && <span className="hub-mini-tag">Drafts & ideas</span>}
              {mode.id === 'photo' && <span className="hub-mini-tag">Snap & ask</span>}
            </button>
          )
        })}
      </div>

      <div className="hub-detail" aria-live="polite">
        <p>
          <strong>Best for ({current.name}):</strong> {current.use}
        </p>
        <p>
          <strong>Quick tip:</strong> {current.watch}
        </p>
      </div>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   5. Confidence vs. Accuracy Chart + Traffic Light (Course 1, Lesson 5)
   -------------------------------------------------------------------------- */
function FactPrivacyVisual() {
  const [checked, setChecked] = useState(false)

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE CHART</span>
          <figcaption>The Confidence Trap: smooth wording does not prove a fact is right</figcaption>
        </div>
      </div>

      <div className="viz-pills" role="group" aria-label="Toggle human review">
        <button type="button" aria-pressed={!checked} onClick={() => setChecked(false)}>
          Raw AI draft (no check)
        </button>
        <button type="button" aria-pressed={checked} onClick={() => setChecked(true)}>
          After 20-second human fact-check
        </button>
      </div>

      <div className="viz-bars" aria-live="polite">
        <div className="viz-bar-row">
          <div className="viz-bar-label">
            <span>How confident the AI sounds</span>
            <strong>98%</strong>
          </div>
          <div className="viz-bar-track">
            <div className="viz-bar-fill neutral" style={{ transform: 'scaleX(0.98)' }} />
          </div>
        </div>
        <div className="viz-bar-row">
          <div className="viz-bar-label">
            <span>Real-world reliability of dates, names & figures</span>
            <strong>{checked ? '99%' : '68%'}</strong>
          </div>
          <div className="viz-bar-track">
            <div className={'viz-bar-fill ' + (checked ? 'good' : 'warn')} style={{ transform: `scaleX(${checked ? 0.99 : 0.68})` }} />
          </div>
        </div>
      </div>

      <div className="traffic-row">
        <div className="traffic-card t-green">
          <strong>Green · Low stakes</strong>
          <p>Dinner ideas, gift brainstorming → quick glance is plenty.</p>
        </div>
        <div className="traffic-card t-amber">
          <strong>Amber · Everyday stakes</strong>
          <p>Emails, invites, travel → check every date, name & price.</p>
        </div>
        <div className="traffic-card t-red">
          <strong>Red · High stakes</strong>
          <p>Health, legal, taxes → prepare questions for a real expert.</p>
        </div>
      </div>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   6. Scam & Deepfake Shield Visual (Course 1, Lesson 6)
   -------------------------------------------------------------------------- */
function ScamRadarVisual() {
  const [playing, setPlaying] = useState(true)

  return (
    <figure className={'viz-stage' + (playing ? ' is-playing' : ' is-paused')}>
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">VISUAL SAFETY GUIDE</span>
          <figcaption>How modern AI scams differ — and the 3-step family shield</figcaption>
        </div>
        <button type="button" className="viz-control" onClick={() => setPlaying(p => !p)}>
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span>{playing ? 'Pause animation' : 'Play animation'}</span>
        </button>
      </div>

      <div className="viz-split">
        <div className="viz-card-box scam-box-warn">
          <div className="viz-pipe-head">
            <strong>
              <ShieldAlert size={15} aria-hidden="true" /> 3 AI Scam Warning Signals
            </strong>
          </div>
          <div className="fake-wave" aria-hidden="true">
            <span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
          </div>
          <ul className="viz-bullet-list">
            <li><strong>Panic & urgency:</strong> “Send money in 10 minutes!”</li>
            <li><strong>Secrecy:</strong> “Don’t call anyone else or tell Mum.”</li>
            <li><strong>Unusual payment / code:</strong> Gift cards, wire, or bank SMS code.</li>
          </ul>
        </div>

        <div className="viz-card-box scam-box-safe">
          <div className="viz-pipe-head">
            <strong>
              <ShieldCheck size={15} aria-hidden="true" /> Your 3-Step Safety Shield
            </strong>
          </div>
          <ol className="shield-steps">
            <li><span>1</span><strong>Pause</strong> — never rush a transfer or click an urgent link.</li>
            <li><span>2</span><strong>Hang up</strong> — end the call or close the message.</li>
            <li><span>3</span><strong>Verify back</strong> — dial their real saved number or ask your family safe word.</li>
          </ol>
        </div>
      </div>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   7. G-C-F-R 4-Block Blueprint + Quality Meter (Course 2, Lesson 1)
   -------------------------------------------------------------------------- */
const gcfrBlocks = [
  { id: 'goal', title: '1. Goal', desc: 'Action verb: draft, explain, compare, plan.', quality: 32 },
  { id: 'context', title: '2. Context', desc: 'Who it is for, tone, and real facts.', quality: 58 },
  { id: 'format', title: '3. Format', desc: 'Length & layout: 80 words, table, 5 bullets.', quality: 80 },
  { id: 'rules', title: '4. Rules', desc: 'Guardrails: “do not guess dates; leave [BLANKS].”', quality: 96 },
]

function PromptBuilderVisual() {
  const [step, setStep] = useState(3)
  const current = gcfrBlocks[step]

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE BLUEPRINT</span>
          <figcaption>Click each G-C-F-R building block to see first-try quality climb</figcaption>
        </div>
      </div>

      <div className="gcfr-grid" role="group" aria-label="Inspect G-C-F-R building blocks">
        {gcfrBlocks.map((b, idx) => (
          <button
            key={b.id}
            type="button"
            className={'gcfr-block' + (idx <= step ? ' is-lit' : '')}
            aria-pressed={idx === step}
            onClick={() => setStep(idx)}
          >
            <strong>{b.title}</strong>
            <span>{b.desc}</span>
          </button>
        ))}
      </div>

      <div className="viz-bars" aria-live="polite">
        <div className="viz-bar-row">
          <div className="viz-bar-label">
            <span>Estimated first-try usefulness ({step + 1}/4 blocks active)</span>
            <strong>{current.quality}%</strong>
          </div>
          <div className="viz-bar-track">
            <div className="viz-bar-fill good" style={{ transform: `scaleX(${current.quality / 100})` }} />
          </div>
        </div>
      </div>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   8. Step-by-Step Quality Curve SVG Chart (Course 2, Lesson 2)
   -------------------------------------------------------------------------- */
const curvePoints = [
  { turn: 'Turn 1 · First draft', score: 50, x: 48, y: 82, note: 'Gets ideas on the page in 3 seconds — never expect perfection here.' },
  { turn: 'Turn 2 · One tweak', score: 78, x: 165, y: 46, note: '“Cut length in half and match my casual tone” removes 80% of friction.' },
  { turn: 'Turn 3 · Final polish', score: 95, x: 282, y: 20, note: '“Format as a timeline and list what I should double-check” → ready to use!' },
]

function FollowupCoachVisual() {
  const [idx, setIdx] = useState(2)
  const active = curvePoints[idx]

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE QUALITY CURVE</span>
          <figcaption>Why 3 short messages beat spending 10 minutes writing 1 giant prompt</figcaption>
        </div>
      </div>

      <div className="viz-pills" role="group" aria-label="Inspect conversation turn">
        {curvePoints.map((pt, i) => (
          <button key={pt.turn} type="button" aria-pressed={idx === i} onClick={() => setIdx(i)}>
            {pt.turn} ({pt.score}%)
          </button>
        ))}
      </div>

      <svg viewBox="0 0 330 116" className="viz-svg curve-svg" role="img" aria-label="Quality curve rising from 50% at Turn 1 to 78% at Turn 2 and 95% at Turn 3">
        <line x1="28" y1="98" x2="310" y2="98" className="svg-axis" />
        <line x1="28" y1="58" x2="310" y2="58" className="svg-gridline" />
        <line x1="28" y1="20" x2="310" y2="20" className="svg-gridline" />
        <path
          d={idx === 0 ? 'M 48 82 L 48 82' : idx === 1 ? 'M 48 82 Q 106 60 165 46' : 'M 48 82 Q 106 60 165 46 T 282 20'}
          fill="none"
          className="svg-curve-path"
        />
        {curvePoints.map((pt, i) => (
          <g key={pt.turn}>
            <circle cx={pt.x} cy={pt.y} r={i === idx ? 9 : 6} className={i <= idx ? 'svg-dot-active' : 'svg-dot-dim'} />
            <text x={pt.x} y="112" textAnchor="middle" className="svg-sub">
              Turn {i + 1}
            </text>
          </g>
        ))}
      </svg>

      <p className="viz-foot" aria-live="polite">
        <strong>{active.turn}:</strong> {active.note}
      </p>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   9. Multimodal Camera Scan & Privacy Crop Animation (Course 2, Lesson 3)
   -------------------------------------------------------------------------- */
function MultimodalVisual() {
  const [cropped, setCropped] = useState(true)
  const [playing, setPlaying] = useState(true)

  return (
    <figure className={'viz-stage' + (playing ? ' is-playing' : ' is-paused')}>
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">ANIMATED DEMO</span>
          <figcaption>Snap a document, hide personal details, and extract only what matters</figcaption>
        </div>
        <button type="button" className="viz-control" onClick={() => setPlaying(p => !p)}>
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span>{playing ? 'Pause animation' : 'Play animation'}</span>
        </button>
      </div>

      <div className="viz-pills" role="group" aria-label="Privacy crop toggle">
        <button type="button" aria-pressed={!cropped} onClick={() => setCropped(false)}>
          Uncropped photo (exposes ID)
        </button>
        <button type="button" aria-pressed={cropped} onClick={() => setCropped(true)}>
          Privacy-cropped upload (recommended)
        </button>
      </div>

      <div className="viz-split">
        <div className="scan-doc">
          <div className="scan-beam" aria-hidden="true" />
          <div className={'scan-header ' + (cropped ? 'is-masked' : 'is-exposed')}>
            {cropped ? '███ Name & Account ID hidden ███' : 'Maria K. · Account #4829-1102 · Home Address'}
          </div>
          <p className="scan-body-line">Notice: Annual water meter check scheduled for May 14, 09:00–12:00.</p>
          <p className="scan-body-line">Action required: Confirm access by May 10 via municipal portal.</p>
        </div>

        <div className="viz-card-box">
          <div className="viz-pipe-head">
            <strong>Extracted clean summary</strong>
            <span className={cropped ? 'viz-badge-good' : 'viz-badge-warn'}>
              {cropped ? 'Privacy safe ✓' : 'Personal data exposed!'}
            </span>
          </div>
          <ul className="viz-bullet-list">
            <li><strong>What:</strong> Annual water meter check</li>
            <li><strong>When:</strong> May 14, 09:00–12:00</li>
            <li><strong>Deadline:</strong> Confirm by May 10</li>
          </ul>
        </div>
      </div>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   10. Passive Reading vs. Active AI Coaching Chart (Course 2, Lesson 4)
   -------------------------------------------------------------------------- */
function RoleplayCoachVisual() {
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">LEARNING IMPACT CHART</span>
          <figcaption>Why asking AI to quiz & coach you beats passively reading long answers</figcaption>
        </div>
      </div>

      <div className="viz-bars">
        <div className="viz-bar-row">
          <div className="viz-bar-label">
            <span>Reading one giant AI essay passively</span>
            <strong>Low recall (~20%)</strong>
          </div>
          <div className="viz-bar-track">
            <div className="viz-bar-fill neutral" style={{ transform: 'scaleX(0.24)' }} />
          </div>
        </div>
        <div className="viz-bar-row">
          <div className="viz-bar-label">
            <span>One-question-at-a-time AI tutor & role-play rehearsal</span>
            <strong>High recall (~75%)</strong>
          </div>
          <div className="viz-bar-track">
            <div className="viz-bar-fill good" style={{ transform: 'scaleX(0.78)' }} />
          </div>
        </div>
      </div>

      <div className="pingpong-strip" aria-hidden="true">
        <span>1. AI asks 1 question</span>
        <span>→</span>
        <span>2. You try in your own words</span>
        <span>→</span>
        <span>3. AI gives 1 specific tip</span>
      </div>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   11. Interactive 2x2 Smart Delegation Matrix (Course 2, Lesson 5)
   -------------------------------------------------------------------------- */
const matrixPins = [
  { id: 'shop', label: 'Weekly grocery list', quad: 'ai', detail: 'High sorting clutter, low personal risk → Delegate to AI in 5 seconds.' },
  { id: 'apt', label: 'Compare 3 apartments', quad: 'team', detail: 'High clutter + real money involved → AI builds the table, you verify rent & decide.' },
  { id: 'card', label: 'Sympathy card to a friend', quad: 'human', detail: 'Deeply personal → Keep 100% human; your own words matter most.' },
  { id: 'tax', label: 'Final tax filing', quad: 'human', detail: 'High legal/financial risk → Use official software or a qualified accountant.' },
]

function DelegateCheckVisual() {
  const [selected, setSelected] = useState(matrixPins[0].id)
  const current = matrixPins.find(p => p.id === selected) ?? matrixPins[0]

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE DECISION MAP</span>
          <figcaption>Click a task to see where it sits on the Smart Delegation Map</figcaption>
        </div>
      </div>

      <div className="viz-pills" role="group" aria-label="Select task to locate on delegation map">
        {matrixPins.map(pin => (
          <button key={pin.id} type="button" aria-pressed={selected === pin.id} onClick={() => setSelected(pin.id)}>
            {pin.label}
          </button>
        ))}
      </div>

      <div className="delegation-grid" aria-live="polite">
        <div className={'del-zone' + (current.quad === 'ai' ? ' is-active good' : '')}>
          <strong>Delegate to AI</strong>
          <small>Messy sorting · Low risk</small>
        </div>
        <div className={'del-zone' + (current.quad === 'team' ? ' is-active accent' : '')}>
          <strong>AI Draft + Human Check</strong>
          <small>Complex · Medium stakes</small>
        </div>
        <div className={'del-zone' + (current.quad === 'human' ? ' is-active warn' : '')}>
          <strong>Keep Human / Pro</strong>
          <small>Personal or High stakes</small>
        </div>
      </div>
      <p className="viz-foot">
        <strong>{current.label}:</strong> {current.detail}
      </p>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   12. Prompt X-Ray Anatomy (Course 2, Lesson 6)
   -------------------------------------------------------------------------- */
function PromptDoctorVisual() {
  const [xray, setXray] = useState<'weak' | 'healthy'>('healthy')

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE PROMPT X-RAY</span>
          <figcaption>Compare a vague request against a color-coded healthy prompt</figcaption>
        </div>
      </div>

      <div className="viz-pills" role="group" aria-label="Toggle prompt X-Ray">
        <button type="button" aria-pressed={xray === 'weak'} onClick={() => setXray('weak')}>
          <X size={14} aria-hidden="true" /> Weak prompt
        </button>
        <button type="button" aria-pressed={xray === 'healthy'} onClick={() => setXray('healthy')}>
          <Check size={14} aria-hidden="true" /> Healthy prompt X-Ray
        </button>
      </div>

      <div className="xray-box" aria-live="polite">
        {xray === 'weak' ? (
          <p className="xray-weak">
            “Make me a workout plan.” <span className="xray-chip warn">Missing Goal detail, Age/Body context, Time limit & Safety rule</span>
          </p>
        ) : (
          <p className="xray-healthy">
            <span className="xray-chip c-goal">Goal</span> “Create a gentle home stretching routine{' '}
            <span className="xray-chip c-ctx">Context</span> for a 60-year-old beginner with sensitive knees, no equipment,{' '}
            <span className="xray-chip c-fmt">Format</span> 20 minutes, 3 days a week,{' '}
            <span className="xray-chip c-rule">Safety Rule</span> with clear warm-up and stop-if-it-hurts reminders.”
          </p>
        )}
      </div>

      <p className="viz-foot">
        <Sparkles size={14} aria-hidden="true" /> Save 4 favourite templates like this with <code>[BRACKETS]</code> and cut routine writing time by 50–70%.
      </p>
    </figure>
  )
}

export function LessonVisual({ labId }: { labId: LabId }) {
  switch (labId) {
    case 'spot-ai':
      return <SpotAiVisual />
    case 'training-bias':
      return <TrainingBiasVisual />
    case 'context-window':
      return <ContextWindowVisual />
    case 'ai-modes':
      return <AiModesVisual />
    case 'fact-privacy':
      return <FactPrivacyVisual />
    case 'scam-radar':
      return <ScamRadarVisual />
    case 'prompt-builder':
      return <PromptBuilderVisual />
    case 'followup-coach':
      return <FollowupCoachVisual />
    case 'multimodal':
      return <MultimodalVisual />
    case 'roleplay-coach':
      return <RoleplayCoachVisual />
    case 'delegate-check':
      return <DelegateCheckVisual />
    case 'prompt-doctor':
      return <PromptDoctorVisual />
    case 'agent-loop':
      return <AgentLoopVisual />
    case 'context-stack':
      return <ContextStackVisual />
    case 'automation-flow':
      return <AutomationFlowVisual />
    case 'vibe-builder':
      return <VibeBuilderVisual />
    default:
      return proLabIds.has(labId) ? <ProLessonVisual labId={labId as ProLabId} /> : <ExtraLessonVisual labId={labId as ExtraLabId} />
  }
}

/* --------------------------------------------------------------------------
   13. Chatbot vs. AI Agent Loop Visual (Course 3, Lesson 1)
   -------------------------------------------------------------------------- */
function AgentLoopVisual() {
  const [playing, setPlaying] = useState(true)
  const [step, setStep] = useState(3)
  const steps = [
    { name: '1. Plan', desc: 'Breaks your goal into clear ordered steps.' },
    { name: '2. Use Tools', desc: 'Searches live web, reads files, or builds a table.' },
    { name: '3. Self-Check', desc: 'Verifies missing facts against the goal.' },
    { name: '4. Human Gate', desc: 'Pauses for YOUR “Approve & Send” before acting.' },
  ]

  return (
    <figure className={'viz-stage' + (playing ? ' is-playing' : ' is-paused')}>
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">ANIMATED ARCHITECTURE</span>
          <figcaption>Single-reply chatbot vs. 4-step AI agent loop with human approval</figcaption>
        </div>
        <button type="button" className="viz-control" onClick={() => setPlaying(p => !p)}>
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span>{playing ? 'Pause animation' : 'Play animation'}</span>
        </button>
      </div>

      <div className="gcfr-grid" role="group" aria-label="Inspect AI agent loop stages">
        {steps.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            className={'gcfr-block' + (idx <= step ? ' is-lit' : '')}
            aria-pressed={idx === step}
            onClick={() => setStep(idx)}
          >
            <strong>{s.name}</strong>
            <span>{s.desc}</span>
          </button>
        ))}
      </div>

      <p className="viz-foot" aria-live="polite">
        <strong>Active stage ({steps[step].name}):</strong> {steps[step].desc}
      </p>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   14. Context Engineering 4-Layer Stack Visual (Course 3, Lesson 2)
   -------------------------------------------------------------------------- */
const stackLayers = [
  { id: 'global', title: 'Layer 1 · Custom Instructions', desc: 'Saved once globally: plain English, concise bullets, ask before guessing.', typing: 85 },
  { id: 'project', title: 'Layer 2 · Project Files & Brief', desc: 'Attached once per topic: brand tone, price list, study syllabus, or family plan.', typing: 45 },
  { id: 'memory', title: 'Layer 3 · Clean Memory', desc: 'Reviewed monthly so helpful preferences stay and stale facts are pruned.', typing: 25 },
  { id: 'prompt', title: 'Layer 4 · Short Task Message', desc: 'Now your daily prompt is just 1 effortless sentence — zero copy-paste fatigue!', typing: 12 },
]

function ContextStackVisual() {
  const [active, setActive] = useState(3)
  const current = stackLayers[active]

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE CONTEXT STACK</span>
          <figcaption>Add standing context layers to shrink daily prompt effort</figcaption>
        </div>
      </div>

      <div className="gcfr-grid" role="group" aria-label="Inspect context engineering layers">
        {stackLayers.map((layer, idx) => (
          <button
            key={layer.id}
            type="button"
            className={'gcfr-block' + (idx <= active ? ' is-lit' : '')}
            aria-pressed={idx === active}
            onClick={() => setActive(idx)}
          >
            <strong>{layer.title}</strong>
            <span>{layer.desc}</span>
          </button>
        ))}
      </div>

      <div className="viz-bars" aria-live="polite">
        <div className="viz-bar-row">
          <div className="viz-bar-label">
            <span>Repetitive typing needed every time you open a chat (lower is better)</span>
            <strong>{current.typing}%</strong>
          </div>
          <div className="viz-bar-track">
            <div className={'viz-bar-fill ' + (current.typing <= 30 ? 'good' : 'warn')} style={{ transform: `scaleX(${current.typing / 100})` }} />
          </div>
        </div>
      </div>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   15. Safe No-Code Automation Flow Visual (Course 3, Lesson 3)
   -------------------------------------------------------------------------- */
function AutomationFlowVisual() {
  const [safeMode, setSafeMode] = useState(true)

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">INTERACTIVE PIPELINE</span>
          <figcaption>Trigger → AI Draft → Safe Destination: compare Drafts vs. Auto-Send</figcaption>
        </div>
      </div>

      <div className="viz-pills" role="group" aria-label="Choose automation destination mode">
        <button type="button" aria-pressed={safeMode} onClick={() => setSafeMode(true)}>
          Save to Drafts (Human review ✓)
        </button>
        <button type="button" aria-pressed={!safeMode} onClick={() => setSafeMode(false)}>
          Auto-Send to customers (Risky)
        </button>
      </div>

      <div className="delegation-grid" aria-live="polite">
        <div className="del-zone is-active accent">
          <strong>1. Trigger</strong>
          <small>New web inquiry arrives</small>
        </div>
        <div className="del-zone is-active accent">
          <strong>2. AI Step</strong>
          <small>Classifies &amp; drafts from FAQ</small>
        </div>
        <div className={'del-zone is-active ' + (safeMode ? 'good' : 'warn')}>
          <strong>3. {safeMode ? 'Saved in Drafts ✓' : 'Sent Unchecked ✕'}</strong>
          <small>{safeMode ? '10-sec human glance · zero risk' : '1 hallucinated price reaches client!'}</small>
        </div>
      </div>
    </figure>
  )
}

/* --------------------------------------------------------------------------
   16. Vibe Coding Safe Boundary Visual (Course 3, Lesson 4)
   -------------------------------------------------------------------------- */
function VibeBuilderVisual() {
  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">SAFE BUILDING GUIDE</span>
          <figcaption>The 3-step Vibe Coding loop — and where to draw the security line</figcaption>
        </div>
      </div>

      <div className="pingpong-strip" aria-hidden="true">
        <span>1. Describe 3 tiny features</span>
        <span>→</span>
        <span>2. Click &amp; test weird inputs</span>
        <span>→</span>
        <span>3. Tweak in plain English</span>
      </div>

      <div className="viz-split">
        <div className="viz-card-box scam-box-safe">
          <div className="viz-pipe-head">
            <strong><Check size={15} aria-hidden="true" /> Great for Vibe Coding</strong>
          </div>
          <ul className="viz-bullet-list">
            <li>Personal calculators &amp; recipe scalers</li>
            <li>Interactive study flashcards &amp; checklists</li>
            <li>Clickable prototypes to test an idea fast</li>
          </ul>
        </div>
        <div className="viz-card-box scam-box-warn">
          <div className="viz-pipe-head">
            <strong><X size={15} aria-hidden="true" /> Needs a Pro Developer</strong>
          </div>
          <ul className="viz-bullet-list">
            <li>Storing real passwords or user accounts</li>
            <li>Processing live credit cards or banking</li>
            <li>Handling private medical or legal databases</li>
          </ul>
        </div>
      </div>
    </figure>
  )
}
