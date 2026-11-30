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
    promise: 'Tame weekly schedules, decode confusing bills & letters safely, lock down your privacy, and shield your family from AI scams.',
    startPath: '/learn/everyday-life-admin',
    startLabel: 'Start Everyday Life & Admin (Free)',
    highlights: ['Meal plans, budgets & calm complaint emails', 'Decode bills & letters safely', 'Turn off model training & stop voice scams'],
  },
  {
    id: 'work',
    label: 'Save hours at work',
    icon: Briefcase,
    promise: 'Upgrade resumes without buzzwords, rehearse interviews aloud, turn messy meetings into action plans, and master Excel/PDF workflows.',
    startPath: '/learn/career-interviews-meetings',
    startLabel: 'Start Career & Meetings (Free)',
    highlights: ['Human resumes & Voice interview practice', 'Decisions + [UNASSIGNED] meeting recaps', 'Upgrade to Pro for Spreadsheets & Office AI'],
  },
  {
    id: 'study',
    label: 'Study & learn faster',
    icon: GraduationCap,
    promise: 'Master the 4-part prompt recipe, turn AI into a Socratic active-recall tutor, practise languages aloud, and verify research sources.',
    startPath: '/learn/prompt-engineering',
    startLabel: 'Explore AI Tutoring & Prompts (Free)',
    highlights: ['Socratic one-question tutoring prompts', 'Daily Voice language drills & feedback', 'Upgrade to Pro for Study & Deep Research'],
  },
  {
    id: 'business',
    label: 'Grow a small business',
    icon: Store,
    promise: 'Build safe no-code AI automations, lock in a human brand voice, script Reels & client replies, and track business metrics.',
    startPath: '/learn/ai-agents-building',
    startLabel: 'Start No-Code AI Agents (Free)',
    highlights: ['Reusable Projects & safe automations', 'Client Reply Workshop with export', 'Upgrade to Pro for Small Business & Marketing'],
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
          <strong>Research-Backed Curriculum</strong>
          <p>Evidence-based pedagogy and clear mental models built for everyday learners — without hype or jargon.</p>
        </div>
      </div>
      <div className="trust-item">
        <Sparkles size={19} aria-hidden="true" />
        <div>
          <strong>28 Guided Mini-Labs + 17 Video Shorts Free</strong>
          <p>No card required, no coding needed. Step through bite-sized cards and 60-second guides in 5 minutes a day.</p>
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
  { feature: 'AI Fundamentals & Prompt Engineering (12 guided lessons + 12 labs)', free: 'Included', pro: 'Included' },
  { feature: 'AI Agents & Building with AI — No Code (4 lessons + 4 labs)', free: 'Included', pro: 'Included' },
  { feature: 'Everyday Life, Home & Personal Admin (4 lessons + 4 labs)', free: 'Included', pro: 'Included' },
  { feature: 'AI Privacy, Security & Scam Defense (4 lessons + 4 labs)', free: 'Included', pro: 'Included' },
  { feature: 'Career, Resumes, Interviews & Meetings (4 lessons + 4 labs)', free: 'Included', pro: 'Included' },
  { feature: '17 Daily 60-Second Video Guides, 4-Role prompts & Client Workshop', free: 'Included', pro: 'Included' },
  { feature: 'Study Faster, Languages & Deep Research (+ Applied Exercise)', free: 'Preview only', pro: 'Full access' },
  { feature: 'AI for Spreadsheets, PDFs & Office Work (+ Applied Exercise)', free: 'Preview only', pro: 'Full access' },
  { feature: 'Small Business, Content & Marketing with AI (+ Applied Exercise)', free: 'Preview only', pro: 'Full access' },
  { feature: 'GenAI Workflows, Statistics, Data Analytics & Business Strategy', free: 'Preview only', pro: 'Full access' },
  { feature: '7 Applied Pro Exercises & full 65-question mastery track', free: '—', pro: 'Full access' },
]

const faqs = [
  {
    q: 'Do I need any coding, maths, or technical background?',
    a: 'Not at all. All 28 free lessons (spanning everyday life, privacy & scam defense, career & meetings, prompting, and no-code AI agents) are written in plain, jargon-free English — with optional “Explore further (Technical)” drawers whenever you want deeper detail.',
  },
  {
    q: 'What can I learn completely free without entering a card?',
    a: 'You get full access to 28 guided interactive lessons across 6 free courses, 28 live visual explainers and mini-labs, 17 original 60-second video Shorts, copy-paste prompts for 4 roles, quizzes, and the Client Reply Workshop.',
  },
  {
    q: 'Who should upgrade to Pro?',
    a: 'Pro unlocks 7 deep-dive career and business modules — Study & Deep Research, Spreadsheets/PDFs & Office Work, Small Business & Content Marketing, GenAI Workflows, Statistics, Product Analytics, and Business Decision Making — plus 7 hands-on applied exercises.',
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
