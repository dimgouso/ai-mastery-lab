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
