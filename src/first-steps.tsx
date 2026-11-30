import { ArrowRight, MessageCircle, MessageSquareText } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export const fundamentalsId = 'ai-fundamentals'
export const fundamentalsPath = '/learn/' + fundamentalsId

export function LearningStart({ nextId, hasProgress, compact = false }: { nextId: string; hasProgress: boolean; compact?: boolean }) {
  return <section className={'editorial-frontispiece' + (compact ? ' is-compact' : '')} aria-labelledby="beginner-title">
    <div className="frontispiece-copy">
      <p className="frontispiece-kicker">EDITION 01 · OPEN TO EVERY AGE & BACKGROUND</p>
      <h2 id="beginner-title">Learn AI by <em>doing</em>, not by guessing.</h2>
      <p className="frontispiece-lede">Plain-English mental models, interactive mini-labs, and real everyday prompts — built for curious beginners, families, students, and busy professionals.</p>
      <div className="frontispiece-actions">
        <Link className="button primary frontispiece-cta" to={'/learn/' + nextId}>{hasProgress ? 'Continue learning' : 'Start learning'} <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="frontispiece-ghost" to="/learn/client-brief">Try the 5-min workshop</Link>
      </div>
    </div>
    <div className="frontispiece-visual">
      <div className="frontispiece-frame">
        <img src="/ai-fundamentals.webp" alt="" />
      </div>
      <ol className="beginner-roadmap" aria-label="Recommended order">
        <li><span>01</span><div><strong>AI fundamentals</strong><small>6 visual lessons</small></div></li>
        <li><span>02</span><div><strong>Prompt engineering</strong><small>6 visual lessons</small></div></li>
        <li><span>03</span><div><strong>Client reply workshop</strong><small>Real brief studio</small></div></li>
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
