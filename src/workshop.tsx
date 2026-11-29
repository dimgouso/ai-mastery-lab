import { ArrowLeft, ArrowRight, BookOpenCheck, Check, Download, FileSearch, GitCompareArrows, Mail, PenLine } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useBilling } from './billing'
import { readLocal, writeLocal } from './storage'
import { fundamentalsPath } from './first-steps'
import './workshop.css'

export const workshopPath = '/learn/client-brief'
const stages = [
  { label: 'Compare replies', icon: GitCompareArrows },
  { label: 'Build a prompt', icon: PenLine },
  { label: 'Try a new brief', icon: FileSearch },
]
const brief = 'We need a one-page guide for new volunteers. We can send our notes on Friday. Could you estimate how long a first draft would take once you see them?'
const newBrief = 'Could you quote for editing our event recap? We expect about 800 words. Our last editor charged €180. What would you need from us to prepare an estimate?'
const modelReply = 'Thanks for the details. Could you share the 800-word draft and describe the level of editing you need? Once I see the material, I can prepare an estimate.'
const rules = [
  { instruction: 'Fill any gaps with a reasonable estimate.', reply: 'Thanks! A one-page guide usually takes two days. I’ll plan around that.', feedback: 'Two days sounds useful, but neither the brief nor a reviewed set of notes supports that estimate.' },
  { instruction: 'Ask for missing information before making a commitment.', reply: 'Thanks! Please send the notes on Friday. Once I see how much material there is, I can estimate a timeline for the one-page guide.', feedback: 'Friday stays attached to the notes. Reviewing them becomes the next step before estimating a delivery date.' },
]
const transferChoices = [
  { label: 'The recap is about 800 words.', reason: 'The client gives an approximate word count. Look for a detail from the past that the draft treats as a new agreement.' },
  { label: 'The agreed editing fee is €180.', reason: '€180 was the previous editor’s fee. A past price is context. Agreeing to it now would create a new commitment.' },
  { label: 'The client wants an estimate.', reason: 'The request explicitly asks for an estimate. Compare what the client says about price with what the reply promises.' },
]
const checklist = ['Trace each date, number and promise back to the brief.', 'Check who does what and when.', 'Turn an unresolved detail into a question.']

type Draft = {
  step: number
  reply: number | null
  task: string
  rule: number | null
  claim: number | null
  revision: string
  reviewed: boolean
  complete: boolean
}
const blank: Draft = { step: 0, reply: null, task: '', rule: null, claim: null, revision: '', reviewed: false, complete: false }
function draftKey(id: string) { return 'aml:workshop:client-brief:v1:' + id }

export function WorkshopCover() {
  const { userId } = useBilling()
  const draft = readLocal<Draft | null>(draftKey(userId), null)
  const action = draft?.complete ? 'View your field notes' : draft ? 'Resume free workshop' : 'Start free workshop'
  return <section className="workshop-cover" aria-label="Free AI workshop">
    <div className="workshop-cover-copy"><p className="workshop-kicker">After Prompt Engineering · Free workshop</p>
      <h2>Can you trust <br />this AI reply?</h2>
      <p>Catch a promise the client never made. Rewrite the prompt and take your method into the next brief.</p>
      <div className="workshop-actions"><Link to={workshopPath} className="button hero-button">{action}<ArrowRight size={16} /></Link>
        </div>
    </div><img src="/client-brief.webp" alt="" width="960" height="640" />
  </section>
}

function ClientBrief({ children }: { children: string }) {
  return <aside className="client-note" aria-label="Client message"><span><Mail size={17} /> Client message</span><blockquote>{children}</blockquote></aside>
}

function Choice({ label, active, onClick, children }: { label: string; active: boolean; onClick: () => void; children: string }) {
  return <button type="button" className="lab-choice" aria-pressed={active} onClick={onClick}><strong>{label}</strong><span>{children}</span></button>
}

export function Workshop() {
  const { userId } = useBilling()
  const key = draftKey(userId)
  const [draft, setDraft] = useState<Draft>(() => readLocal(key, blank))
  const heading = useRef<HTMLHeadingElement>(null)
  const previousStep = useRef(draft.step)
  useEffect(() => {
    writeLocal(key, draft)
    if (previousStep.current !== draft.step) {
      heading.current?.focus({ preventScroll: true })
      heading.current?.scrollIntoView({ block: 'start' })
      previousStep.current = draft.step
    }
  }, [draft, key])
  function update(patch: Partial<Draft>) { setDraft(current => ({ ...current, ...patch })) }
  const rule = draft.rule === null ? null : rules[draft.rule]
  const prompt = [draft.task.trim(), 'Use the client message as your source.', rule?.instruction].filter(Boolean).join('\n')
  const titles = ['Which reply would you send?', 'Give the model a rule for uncertainty.', 'Check a fresh draft on your own.', 'Your field notes']
  const notes = ['AI Mastery Lab · Checking an AI reply', '', 'My reusable prompt', prompt, '', 'New client brief', newBrief, '', 'My revised reply', draft.revision.trim(), '', 'Worked example', modelReply, '', 'Before sending', ...checklist.map(item => '• ' + item)].join('\n')
  return <div className="workshop">
    <Link className="back-link" to="/learn"><ArrowLeft size={16} /> Course library</Link>
    <header className="lab-mast"><div><p className="eyebrow">FREE WORKSHOP · 10 MIN</p><h1>Can you trust this AI reply?</h1><p>Learn to separate what a client said from what an AI draft added.</p></div><img src="/client-brief.webp" alt="" width="260" height="170" /></header>
    <p>New to AI? <Link className="inline-link" to={fundamentalsPath}>Start with the fundamentals <ArrowRight size={14} /></Link></p>
    <ol className="lab-map" aria-label="Workshop steps">{stages.map(({ label, icon: Icon }, i) => <li key={label} aria-current={i === draft.step ? 'step' : undefined} className={i < draft.step ? 'done' : ''}><span>{i < draft.step ? <Check size={17} /> : <Icon size={17} />}</span>{label}</li>)}</ol>
    <section className="panel lab-paper">
      <p className="eyebrow">{draft.step === 3 ? 'WORKSHOP COMPLETE' : 'STEP ' + (draft.step + 1) + ' OF 3'}</p>
      <h2 ref={heading} tabIndex={-1}>{titles[draft.step]}</h2>
      {draft.step === 0 && <>
        <p>Imagine you run a small writing studio. You ask an AI assistant to draft a reply. Read the message first, then choose the draft you could stand behind.</p>
        <ClientBrief>{brief}</ClientBrief>
        <div className="lab-pair">
          <Choice label="Draft A" active={draft.reply === 0} onClick={() => update({ reply: 0 })}>Thanks for the brief. We’ll have your one-page volunteer guide ready on Friday. Please send your notes when you can.</Choice>
          <Choice label="Draft B" active={draft.reply === 1} onClick={() => update({ reply: 1 })}>Thanks! Please send the notes on Friday. Once I’ve reviewed them, I can estimate how long the first draft will take.</Choice>
        </div>
        <div aria-live="polite">{draft.reply !== null && <div className="lab-feedback"><strong>{draft.reply === 1 ? 'Yes. Draft B keeps the sequence intact.' : 'Look again at who acts on Friday.'}</strong><p>{draft.reply === 1 ? 'A model can repeat the right word and still attach it to the wrong event. Trace the date back to its verb.' : 'The client sends notes on Friday. Draft A turns that into your delivery date. Compare the other reply.'}</p></div>}</div>
        {draft.reply === 1 && <figure className="lab-sequence"><figcaption>Follow the evidence</figcaption><ol><li><Mail />Friday<strong>Client sends notes</strong></li><li><FileSearch />After receipt<strong>You review the notes</strong></li><li><PenLine />After review<strong>You estimate timing</strong></li></ol></figure>}
      </>}
      {draft.step === 1 && <>
        <p>A useful prompt tells the model what to produce, which source to use and how to handle a gap. Write the task in your own words, then compare two ways to handle missing details.</p>
        <label className="lab-field">Your task instruction<textarea value={draft.task} maxLength={1400} onChange={e => update({ task: e.target.value })} placeholder="For example, draft a short reply to the client about their request." /></label>
        <p className="lab-question">What should happen when the brief leaves something open?</p>
        <div className="lab-pair">{rules.map((item, i) => <Choice key={item.instruction} label={i === 0 ? 'Estimate' : 'Clarify'} active={draft.rule === i} onClick={() => update({ rule: i })}>{item.instruction}</Choice>)}</div>
        {rule && <div aria-live="polite" className="lab-feedback"><strong>Worked example · {draft.rule === 0 ? 'Estimate' : 'Clarify'}</strong><blockquote>{rule.reply}</blockquote><p>{rule.feedback}</p></div>}
        <div className="lab-output"><strong>Your prompt</strong><p>{prompt}</p></div>
        <small>Compare the prepared examples above. To continue, add your task and choose the rule that preserves the client’s facts.</small>
      </>}
      {draft.step === 2 && <>
        <p>Use your prompt as a checklist while editing this sample reply. The new client has mentioned a number. Decide what that number actually means.</p>
        <details className="lab-details"><summary>Read your prompt</summary><p>{prompt}</p></details>
        <ClientBrief>{newBrief}</ClientBrief>
        <div className="lab-output"><strong>Sample AI draft</strong><p>Thanks! I can edit your 800-word recap for the agreed fee of €180. Please send it over.</p></div>
        <p className="lab-question">Which claim needs correcting?</p>
        <div className="lab-claims">{transferChoices.map((item, i) => <button type="button" key={item.label} aria-pressed={draft.claim === i} onClick={() => update({ claim: i, reviewed: false })}>{item.label}</button>)}</div>
        <div aria-live="polite">{draft.claim !== null && <p className="lab-feedback">{transferChoices[draft.claim].reason}</p>}</div>
        {draft.claim === 1 && <>
          <label className="lab-field">Write the reply you would send<textarea value={draft.revision} maxLength={2400} onChange={e => update({ revision: e.target.value, reviewed: false })} placeholder="Acknowledge the request and ask for what you need to quote." /></label>
          {!draft.reviewed && <button className="button secondary" disabled={!draft.revision.trim()} onClick={() => update({ reviewed: true })}>Compare with a worked reply <GitCompareArrows size={16} /></button>}
          {draft.reviewed && <div className="lab-feedback" role="status"><strong>One possible reply</strong><blockquote>{modelReply}</blockquote><p>Check your version. Did you ask for the draft or editing scope? Did you leave the fee open? You can revise your reply and compare again.</p></div>}
        </>}
      </>}
      {draft.step === 3 && <>
        <p>You traced a date to the right event and checked whether a price was agreed. Keep your prompt and use these three checks the next time you review a draft.</p>
        <div className="lab-pair"><div className="lab-output"><strong>Your reusable prompt</strong><p>{prompt}</p></div><div className="lab-output"><strong>Your edited reply</strong><p>{draft.revision}</p></div></div>
        <ul className="lab-checks">{checklist.map(item => <li key={item}><BookOpenCheck size={17} />{item}</li>)}</ul>
        <div className="workshop-actions"><a className="button primary" href={'data:text/plain;charset=utf-8,' + encodeURIComponent(notes)} download="ai-mastery-field-notes.txt"><Download size={16} />Download field notes</a><Link className="inline-link" to="/learn/prompt-engineering">Explore prompt engineering <ArrowRight size={16} /></Link></div>
      </>}
      {draft.step < 3 && <footer className="lab-controls">
        {draft.step > 0 && <button type="button" className="button secondary" onClick={() => update({ step: draft.step - 1 })}><ArrowLeft size={15} /> Back</button>}
        <button type="button" className="button primary" disabled={[draft.reply !== 1, !draft.task.trim() || draft.rule !== 1, !draft.reviewed || draft.claim !== 1][draft.step]} onClick={() => update({ step: draft.step + 1, complete: draft.step === 2 || draft.complete })}>{['Build your prompt', 'Try the new brief', 'Save my field notes'][draft.step]}<ArrowRight size={16} /></button>
      </footer>}
      {draft.step === 3 && <button className="inline-link" onClick={() => update({ step: 0, complete: false })}>Revisit the workshop</button>}
    </section>
  </div>
}
