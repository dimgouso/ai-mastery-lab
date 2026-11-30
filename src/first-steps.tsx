import { ArrowRight, MessageCircle, MessageSquareText, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export const fundamentalsId = 'ai-fundamentals'
export const fundamentalsPath = '/learn/' + fundamentalsId

export function LearningStart({ nextId, hasProgress, compact = false }: { nextId: string; hasProgress: boolean; compact?: boolean }) {
  return <section className={'rundown-hero' + (compact ? ' is-compact' : '')} aria-labelledby="beginner-title">
    <div className="rundown-hero-copy">
      <p className="rundown-kicker">
        <Sparkles size={13} aria-hidden="true" /> AI MASTERY UNIVERSITY · 6 FREE HANDS-ON COURSES
      </p>
      <h2 id="beginner-title">Learn AI in 5 minutes a day. <span>Apply it immediately.</span></h2>
      <p className="rundown-lede">
        Guided step-by-step cards, interactive mini-labs, embedded 60-second walkthroughs, and real-world tracks for everyday life, privacy, career, no-code agents, and business.
      </p>
      <div className="rundown-actions">
        <Link className="button rundown-cta" to={'/learn/' + nextId}>
          {hasProgress ? 'Continue learning' : 'Start learning'} <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <Link className="button rundown-ghost" to="/learn/client-brief">
          Try the 5-min workshop
        </Link>
      </div>
      <div className="rundown-stats-bar" aria-label="Free access highlights">
        <span><strong>28</strong> free interactive lessons</span>
        <span><strong>60s</strong> video walkthroughs in lessons</span>
        <span><strong>$0</strong> card-free forever</span>
      </div>
    </div>

    <div className="rundown-hero-side">
      <p className="rundown-side-label">START HERE · RECOMMENDED FREE PATH</p>
      <ol className="rundown-roadmap" aria-label="Recommended order">
        <li><Link to="/learn/ai-fundamentals"><span>01</span><div><strong>AI fundamentals</strong><small>6 guided lessons</small></div></Link></li>
        <li><Link to="/learn/everyday-life-admin"><span>02</span><div><strong>Everyday life &amp; bills</strong><small>4 guided lessons</small></div></Link></li>
        <li><Link to="/learn/ai-privacy-security"><span>03</span><div><strong>Privacy &amp; scam defense</strong><small>4 guided lessons</small></div></Link></li>
        <li><Link to="/learn/career-interviews-meetings"><span>04</span><div><strong>Career &amp; meetings</strong><small>4 guided lessons</small></div></Link></li>
      </ol>
    </div>
  </section>
}

const messages = [
  { request: 'Write an invitation to a picnic.', reply: 'Come along for a picnic! Bring something to share and enjoy an afternoon together.' },
  { request: 'Write a one-sentence picnic invitation for my neighbours. Mention Sunday at noon.', reply: 'Neighbours, join us for a picnic this Sunday at noon!' },
]

export function FirstConversation() {
  const [sent, setSent] = useState<number | null>(null)
  return <section className="first-chat" aria-labelledby="first-chat-title">
    <h3 id="first-chat-title">How do I ask an AI assistant for help?</h3>
    <p>In a chat, you type a question or a request and press Send. That message is called a <strong>prompt</strong>. The assistant uses patterns it learned from examples to put together a reply.</p>
    <div className="first-chat-example">
      <p><strong>Try a guided example.</strong> Imagine you want to invite your neighbours to a picnic. Select a message to see a prepared reply.</p>
      <div className="first-chat-options">{messages.map(({ request }, i) => <button key={request} type="button" aria-pressed={sent === i} onClick={() => setSent(i)}><MessageCircle size={16} aria-hidden /><span>{request}</span></button>)}</div>
      <div aria-live="polite">{sent !== null && <div className="first-chat-reply"><strong><MessageSquareText size={16} aria-hidden />Example reply</strong><p>{messages[sent].reply}</p><p>{sent === 0 ? 'That invitation is very general. Try the message that includes the day and time.' : 'You supplied the audience, day and time. Find each detail in the reply before you send the invitation.'}</p></div>}</div>
    </div>
  </section>
}
