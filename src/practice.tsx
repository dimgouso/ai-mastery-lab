import { useState } from 'react'
import { Notice, NumberField } from './components'
import { dollars, number, pct } from './models'

type Exercise = {
  title: string
  task: string
  input: { label: string; initial: number; max?: number; suffix?: string }
  output: (value: number) => [string, string]
  target: (value: number) => boolean
  hint: string
  explanation: string
}
export const exercises: Record<string, Exercise> = {
  'study-languages-research': {
    title: 'Design a weekly active-recall study cadence',
    task: 'You have 120 key exam concepts to master over 4 weeks. Spending 100% of time re-reading yields ~25% recall, while AI active-recall quizzes yield ~75% recall. Set the share of study minutes spent on active recall so expected retention reaches at least 60%.',
    input: { label: 'Active-recall share', initial: 30, max: 100, suffix: '%' },
    output: value => ['Estimated retention', pct(0.25 * (1 - value / 100) + 0.75 * (value / 100))],
    target: value => value >= 70,
    hint: 'Blended retention is 25% × passive share + 75% × active share. Try raising active recall to 70% or higher.',
    explanation: 'At 70%+ active recall (flashcards, Socratic quizzing, and explaining concepts back in your own words), retention jumps above 60% in the same total study hours.',
  },
  'office-spreadsheets-pdfs': {
    title: 'Budget AI review time for monthly vendor invoices',
    task: 'An operations team reconciles 60 vendor PDFs per month. Manual extraction takes 15 minutes each. AI extracts line items in 2 minutes per PDF. Pick a human spot-check budget per PDF that saves at least 10 hours (600 minutes) while leaving at least 2 minutes of review per invoice.',
    input: { label: 'Human verification per PDF', initial: 5, max: 15, suffix: 'min' },
    output: value => ['Monthly time saved', number((15 - 2 - value) * 60) + ' min'],
    target: value => value >= 2 && (15 - 2 - value) * 60 >= 600,
    hint: 'Each PDF saves (15 − 2 − review) minutes. Multiply by 60 invoices and aim for at least 600 minutes saved with ≥ 2 min review.',
    explanation: 'Spending 2–3 minutes checking totals, tax IDs, and due dates saves 10–11 hours every month while preventing silent extraction errors.',
  },
  'small-business-marketing': {
    title: 'Balance AI content speed with human brand editing',
    task: 'A solo founder publishes 12 posts and newsletters a month. Writing from scratch takes 90 minutes each; AI drafting takes 15 minutes. Choose an editing budget per piece that keeps total monthly production under 8 hours (480 minutes) while giving at least 15 minutes of human voice polish per piece.',
    input: { label: 'Human edit time per piece', initial: 40, max: 75, suffix: 'min' },
    output: value => ['Total monthly hours', (((15 + value) * 12) / 60).toFixed(1) + ' hrs'],
    target: value => value >= 15 && (15 + value) * 12 <= 480,
    hint: 'Total monthly minutes = 12 × (15 + edit time). Stay at or below 480 minutes (8 hours) with at least 15 minutes of polish.',
    explanation: 'Spending 15–25 minutes adding real customer stories and checking facts keeps your brand unmistakably human while cutting monthly production time in half.',
  },
  'generative-ai': {
    title: 'Budget time for human review',
    task: 'A team prepares 40 reports each week. A manual report takes 25 minutes. AI drafts take 6 minutes each. Choose a review budget that saves at least 6 hours, while giving reviewers at least 8 minutes per report.',
    input: { label: 'Review time per report', initial: 15, max: 45, suffix: 'min' },
    output: value => ['Weekly time saved', number((25 - 6 - value) * 40) + ' min'],
    target: value => value >= 8 && (25 - 6 - value) * 40 >= 360,
    hint: 'Subtract the drafting and review times from 25 minutes, then multiply by 40. Both the quality and time requirements need to hold.',
    explanation: 'This review budget meets both conditions. In a real pilot, measure review quality and the time required on exceptions.',
  },
  statistics: {
    title: 'Work with a rare event',
    task: 'A detector reviews 1,000 learners. Exactly 10 will churn and it correctly flags 8 of them. Reduce the number of false alerts until at least 25% of all alerts identify an actual churner.',
    input: { label: 'False alerts', initial: 99, max: 990 },
    output: value => ['Alert precision', pct(8 / (8 + value))],
    target: value => 8 / (8 + value) >= 0.25,
    hint: 'Precision divides 8 true positives by 8 plus the false positives.',
    explanation: 'The alert list now meets the precision goal. If raising the threshold also reduces sensitivity, revisit both measures.',
  },
  'data-analytics': {
    title: 'Diagnose a change in acquisition mix',
    task: 'Organic visitors convert at 8% and paid visitors at 2%. Adjust the paid channel’s share to reproduce a blended conversion rate of 5.6%.',
    input: { label: 'Paid share of visitors', initial: 70, suffix: '%' },
    output: value => ['Blended conversion', pct(0.08 * (1 - value / 100) + 0.02 * value / 100)],
    target: value => value === 40,
    hint: 'Weight the two rates by their visitor shares. The organic share is 100% minus the paid share.',
    explanation: 'A 40% paid share gives 5.6% blended conversion. Mix shifts can move the aggregate while the individual rates stay stable.',
  },
  'business-decisions': {
    title: 'Convert annual bookings to MRR',
    task: 'The business has 60 monthly subscribers paying $10 per month and 40 annual subscribers. Find the annual price that makes combined MRR exactly $900.',
    input: { label: 'Annual plan price', initial: 60, max: 300, suffix: 'USD' },
    output: value => ['Combined MRR', dollars(60 * 10 + 40 * value / 12)],
    target: value => value === 90,
    hint: 'The monthly subscribers contribute $600. The annual customers must contribute $300 in monthly-normalized revenue.',
    explanation: 'At $90 per year, 40 annual customers contribute $300 to MRR. The up-front annual bookings for that cohort are $3,600.',
  },
}

export function Practice({ exercise }: { exercise: Exercise }) {
  const [value, setValue] = useState(exercise.input.initial)
  const [checked, setChecked] = useState(false)
  const [label, result] = exercise.output(value)
  const correct = exercise.target(value)
  return <section className="panel lesson-body">
    <p className="eyebrow">APPLIED EXERCISE</p><h2>{exercise.title}</h2><p>{exercise.task}</p>
    <div className="example practice-grid">
      <NumberField {...exercise.input} value={value} onChange={next => { setValue(next); setChecked(false) }} />
      <div aria-live="polite"><strong>{label}</strong><p>{result}</p></div>
    </div>
    <button className="button primary" onClick={() => setChecked(true)}>Check scenario</button>
    {checked && <div className="practice-feedback"><Notice kind={correct ? 'success' : 'info'}>{correct ? exercise.explanation : exercise.hint}</Notice></div>}
  </section>
}
