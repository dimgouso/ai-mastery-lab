import { ArrowRight, Award, Briefcase, Check, GraduationCap, Home, ShieldCheck, Sparkles, Store } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { AudienceId } from './curriculum'
import { readLocal, writeLocal } from './storage'
import './growth.css'

export const GOAL_STORAGE_KEY = 'aml:goal:v1'

export function readSavedGoal(): AudienceId {
  const saved = readLocal<string>(GOAL_STORAGE_KEY, 'everyday')
  if (saved === 'everyday' || saved === 'work' || saved === 'study' || saved === 'business') return saved
  return 'everyday'
}

const goalPaths: Array<{
  id: AudienceId
  label: string
  icon: typeof Home
  promise: string
  startPath: string
  startLabel: string
  highlights: string[]
}> = [
  {
    id: 'everyday',
    label: 'Everyday life & family',
    icon: Home,
    promise: 'Use AI safely for travel plans, photos, confusing letters, and protecting your family from AI scams.',
    startPath: '/learn/ai-fundamentals',
    startLabel: 'Start AI Fundamentals (Free)',
    highlights: ['Spot AI voice & phishing scams', 'Translate menus & forms from photos', 'Plain-English explanations with zero jargon'],
  },
  {
    id: 'work',
    label: 'Save hours at work',
    icon: Briefcase,
    promise: 'Turn messy meeting notes into crisp emails, comparison tables, and repeatable prompts that save hours every week.',
    startPath: '/learn/prompt-engineering',
    startLabel: 'Jump to Prompt Engineering (Free)',
    highlights: ['4-part G-C-F-R prompt recipe', 'Step-by-step follow-up coaching', 'Upgrade to Pro for grounded RAG workflows'],
  },
  {
    id: 'study',
    label: 'Study & learn faster',
    icon: GraduationCap,
    promise: 'Turn any AI assistant into a patient one-question-at-a-time tutor, active-recall quizzer, and language partner.',
    startPath: '/learn/prompt-engineering',
    startLabel: 'Explore AI Tutoring & Prompts (Free)',
    highlights: ['Socratic one-question tutoring prompts', 'Fact-check summaries against class notes', 'Voice mode for language & exam practice'],
  },
  {
    id: 'business',
    label: 'Grow a small business',
    icon: Store,
    promise: 'Draft consistent customer replies, turn FAQs into reusable templates, and verify client commitments before sending.',
    startPath: '/learn/client-brief',
    startLabel: 'Try the Client Reply Workshop (Free)',
    highlights: ['Reusable customer-reply templates', 'Protect customer privacy & verify quotes', 'Upgrade to Pro for analytics & forecasting'],
  },
]

export function GoalMatcher() {
  const [selected, setSelected] = useState<AudienceId>(() => readSavedGoal())
  const current = goalPaths.find(item => item.id === selected) ?? goalPaths[0]

  function choose(id: AudienceId) {
    setSelected(id)
    writeLocal(GOAL_STORAGE_KEY, id)
  }

  return (
    <section className="goal-matcher" aria-labelledby="goal-matcher-heading">
      <div className="goal-matcher-head">
        <p className="eyebrow">PERSONALISE YOUR PATH · 1 CLICK</p>
        <h2 id="goal-matcher-heading">What brings you here today?</h2>
        <p>Pick your focus — every free lesson will automatically prioritise copy-paste prompts tailored to your world.</p>
      </div>

      <div className="goal-pills" role="group" aria-label="Choose your learning goal">
        {goalPaths.map(item => {
          const Icon = item.icon
          const active = selected === item.id
          return (
            <button key={item.id} type="button" aria-pressed={active} onClick={() => choose(item.id)}>
              <Icon size={15} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>

      <div className="goal-recommendation" aria-live="polite">
        <div className="goal-rec-copy">
          <span className="goal-rec-tag">Recommended for {current.label}</span>
          <p>{current.promise}</p>
          <ul>
            {current.highlights.map(point => (
              <li key={point}>
                <Check size={14} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="goal-rec-action">
          <Link className="button primary" to={current.startPath}>
            {current.startLabel} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Why learners trust AI Mastery Lab">
      <div className="trust-item">
        <Award size={19} aria-hidden="true" />
        <div>
          <strong>Authored by a PhD Researcher</strong>
          <p>Evidence-based pedagogy built by Dimitrios Gousopoulos, PhD — clear mental models without hype.</p>
        </div>
      </div>
      <div className="trust-item">
        <Sparkles size={19} aria-hidden="true" />
        <div>
          <strong>12 Interactive Mini-Labs Free</strong>
          <p>No card required, no coding needed. Practise with live visual explainers in 5 minutes a day.</p>
        </div>
      </div>
      <div className="trust-item">
        <ShieldCheck size={19} aria-hidden="true" />
        <div>
          <strong>From Everyday Safety to Pro Analytics</strong>
          <p>Master daily AI fluency free, then unlock applied workflows, statistics, and business forecasting.</p>
        </div>
      </div>
    </section>
  )
}

const comparisonRows = [
  { feature: 'AI Fundamentals (6 visual lessons + 6 mini-labs)', free: 'Included', pro: 'Included' },
  { feature: 'Prompt Engineering (6 visual lessons + 6 mini-labs)', free: 'Included', pro: 'Included' },
  { feature: '4-Role copy-paste prompt library & cheat sheet', free: 'Included', pro: 'Included' },
  { feature: 'Hands-on Client Reply Workshop with export', free: 'Included', pro: 'Included' },
  { feature: 'Generative AI for Professionals (RAG & review loops)', free: 'Preview only', pro: 'Full access' },
  { feature: 'Statistics, Data Analytics & Business Decision Making', free: 'Preview only', pro: 'Full access' },
  { feature: '4 Applied Pro Exercises & full 30-question quiz track', free: '—', pro: 'Full access' },
]

const faqs = [
  {
    q: 'Do I need any coding, maths, or technical background?',
    a: 'Not at all. The 12 free lessons are written in plain, jargon-free English for learners of every age and background — with optional “Explore further (Technical)” drawers whenever you want deeper detail.',
  },
  {
    q: 'What can I learn completely free without entering a card?',
    a: 'You get full access to 12 interactive lessons across AI Fundamentals and Prompt Engineering, 12 live visual explainers and mini-labs, copy-paste prompts for 4 life/work roles, quizzes, and the Client Reply Workshop.',
  },
  {
    q: 'Who should upgrade to Pro?',
    a: 'Pro is built for learners and professionals ready to move from everyday AI use into grounded document workflows, probability and A/B testing intuition, trustworthy product analytics, and AI-assisted business decisions.',
  },
  {
    q: 'Is my payment card charged in this Test Store preview?',
    a: 'No. Checkout runs through RevenueCat Test Store sandbox mode so you can inspect the full subscription lifecycle without entering a real card or being charged.',
  },
]

export function PlansConversionSection() {
  return (
    <div className="plans-conversion-stack">
      <section className="panel compact-panel" aria-labelledby="compare-heading">
        <p className="eyebrow">SIDE-BY-SIDE COMPARISON</p>
        <h2 id="compare-heading">Everything included in Free vs. Pro</h2>
        <div className="table-scroll">
          <table className="compare-table">
            <caption>Compare curriculum modules, interactive mini-labs, and applied exercises</caption>
            <thead>
              <tr>
                <th scope="col">Capability</th>
                <th scope="col">Free</th>
                <th scope="col">Pro</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(row => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  <td>{row.free}</td>
                  <td>
                    <strong className="compare-pro">{row.pro}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel compact-panel" aria-labelledby="faq-heading">
        <p className="eyebrow">COMMON QUESTIONS</p>
        <h2 id="faq-heading">Before you decide</h2>
        <div className="faq-list">
          {faqs.map(item => (
            <details className="lesson-deeper" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
