import { useState } from 'react'
import type { ExtraLabId } from './extra-visuals'

interface ChoiceCase {
  id: string
  prompt: string
  options: Array<{ label: string; good: boolean; note: string }>
}

function ChoiceLab({
  id,
  heading,
  sub,
  cases,
  goodPrefix = 'Spot on:',
  warnPrefix = 'Look closer:',
}: {
  id: string
  heading: string
  sub: string
  cases: ChoiceCase[]
  goodPrefix?: string
  warnPrefix?: string
}) {
  const [picks, setPicks] = useState<Record<string, number>>({})
  return (
    <section className="rich-block mini-lab" aria-labelledby={id}>
      <div className="rich-block-head">
        <p className="eyebrow">INTERACTIVE MINI-LAB</p>
        <h3 id={id}>{heading}</h3>
        <p className="rich-sub">{sub}</p>
      </div>
      <div className="lab-grid-list">
        {cases.map(item => {
          const picked = picks[item.id]
          const chosen = picked !== undefined ? item.options[picked] : null
          return (
            <div className="doctor-case" key={item.id}>
              <strong>{item.prompt}</strong>
              <div className="clickable-lines" role="group" aria-label={`Choose answer for: ${item.prompt.slice(0, 50)}`}>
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
                  <strong>{chosen.good ? goodPrefix : warnPrefix}</strong> {chosen.note}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function ExtraLessonLab({ labId }: { labId: ExtraLabId }) {
  switch (labId) {
    case 'life-organizer':
      return (
        <ChoiceLab
          id="lab-life-organizer"
          heading="Pick the weekly prompt that actually saves time"
          sub="See how specific constraints turn generic life advice into a realistic plan."
          cases={[
            {
              id: 'meals',
              prompt: 'You want 4 fast weeknight dinners under €60 using ingredients already in your fridge.',
              options: [
                { label: '“Give me healthy dinner recipes.”', good: false, note: 'Too vague — it will suggest expensive exotic ingredients you do not own.' },
                { label: '“Plan 4 dinners under 25 min using chicken, pasta, spinach & eggs; keep extra groceries under €40 and group the list by aisle.”', good: true, note: 'Clear constraints + existing ingredients + aisle-grouped shopping list = instant relief.' },
              ],
            },
            {
              id: 'overwhelm',
              prompt: 'Your weekend to-do list has 18 overwhelming chores.',
              options: [
                { label: '“Sort these 18 tasks into: Must-do today (under 2 hrs), Quick 10-min wins, and Can wait until next week.”', good: true, note: 'AI shines at triaging mental clutter into bite-sized blocks.' },
                { label: '“Tell me how to be more productive in life.”', good: false, note: 'Generic motivation tips do not actually organise your Saturday.' },
              ],
            },
          ]}
        />
      )
    case 'bill-decoder':
      return (
        <ChoiceLab
          id="lab-bill-decoder"
          heading="Safe or risky before uploading a bill or contract?"
          sub="Practise the 10-second privacy check before pasting everyday paperwork."
          goodPrefix="Safe habit:"
          warnPrefix="Privacy warning:"
          cases={[
            {
              id: 'redact',
              prompt: 'You want to understand a confusing 4-page home insurance renewal letter.',
              options: [
                { label: 'Blur or delete your policy number, full address, and bank IBAN, then ask for a plain-English summary of price changes and cancellation deadlines.', good: true, note: 'You get 100% of the plain-English clarity with zero personal identifiers exposed.' },
                { label: 'Upload the full unedited PDF with your ID number, IBAN, and home address visible.', good: false, note: 'Never expose personal IDs or bank numbers when the AI only needs the policy clauses.' },
              ],
            },
            {
              id: 'verify-legal',
              prompt: 'The AI explains a tenancy clause in plain English.',
              options: [
                { label: 'Ask it to quote the exact clause number so you can verify the wording yourself (and consult a professional for legal disputes).', good: true, note: 'Quoting exact clauses keeps you grounded in the real document.' },
                { label: 'Sign the contract immediately without reading the highlighted clause.', good: false, note: 'AI is a reading aid, never a substitute for checking the real clause or legal advice.' },
              ],
            },
          ]}
        />
      )
    case 'travel-email':
      return (
        <ChoiceLab
          id="lab-travel-email"
          heading="Upgrade everyday travel & complaint prompts"
          sub="Pick the approach that avoids invented schedules and gets calm results."
          cases={[
            {
              id: 'itinerary',
              prompt: 'Planning a 3-day Rome trip with two grandparents and a teenager.',
              options: [
                { label: '“Plan 3 days in Rome grouped by neighbourhood, max 2 major stops per day, flat walking routes, and flag opening hours I must check online.”', good: true, note: 'Realistic pacing, neighbourhood grouping, and an explicit reminder to verify live hours.' },
                { label: '“List every famous site in Rome from 8 AM to 10 PM.”', good: false, note: 'Overpacked schedules ignore real walking distances and opening-day closures.' },
              ],
            },
            {
              id: 'dispute',
              prompt: 'Writing to your internet provider about an unexpected €25 billing jump.',
              options: [
                { label: '“Rewrite my rough venting notes into a polite, firm 5-sentence message citing my old €32 plan and asking for the charge breakdown.”', good: true, note: 'Calm, specific facts get resolved far faster than angry walls of text.' },
                { label: '“Write an aggressive legal threat demanding immediate compensation.”', good: false, note: 'Over-aggressive threats often slow down simple billing fixes.' },
              ],
            },
          ]}
        />
      )
    case 'creative-daily':
      return (
        <ChoiceLab
          id="lab-creative-daily"
          heading="Choose the stronger everyday creative prompt"
          sub="Better constraints produce cleaner stickers, gifts, and family games."
          cases={[
            {
              id: 'sticker',
              prompt: 'Making a fun WhatsApp sticker for your family group chat.',
              options: [
                { label: '“Cartoon sticker of a sleepy cat hugging a giant coffee mug, thick white sticker border, bold colours, plain solid background, no text.”', good: true, note: 'Explicit border + plain background makes cutting out the sticker effortless.' },
                { label: '“Cat drinking coffee in a busy Paris street cafe at sunset with lots of people.”', good: false, note: 'Busy backgrounds do not work as clean stickers.' },
              ],
            },
            {
              id: 'gift',
              prompt: 'Brainstorming a 50th birthday gift for an uncle who loves gardening and jazz.',
              options: [
                { label: '“Give me 6 thoughtful gift ideas under €60 combining gardening and jazz — split into practical, experience, and funny options.”', good: true, note: 'Budget + specific interests + 3 categories immediately kills generic mug ideas.' },
                { label: '“What is a good gift for a 50-year-old man?”', good: false, note: 'Too generic — produces boring, impersonal lists.' },
              ],
            },
          ]}
        />
      )
    case 'training-off':
      return (
        <ChoiceLab
          id="lab-training-off"
          heading="Test your AI privacy settings instincts"
          sub="Pick the right privacy move for each everyday situation."
          goodPrefix="Smart privacy:"
          warnPrefix="Check settings:"
          cases={[
            {
              id: 'optout',
              prompt: 'You just created a personal ChatGPT account and want your future chats excluded from model training.',
              options: [
                { label: 'Open Settings → Data controls and switch OFF “Improve the model for everyone”.', good: true, note: 'Takes 10 seconds and applies to your ongoing chats immediately.' },
                { label: 'Type “please do not train on this” inside the chat box.', good: false, note: 'Typing privacy wishes in chat does NOT change account-level data settings!' },
              ],
            },
            {
              id: 'shared-laptop',
              prompt: 'You use AI on a family tablet that kids and guests also pick up.',
              options: [
                { label: 'Use device passcode/biometric lock, Temporary Chat for private topics, and archive sensitive threads.', good: true, note: 'Simple hygiene prevents accidental oversharing on shared screens.' },
                { label: 'Leave sensitive health or financial chats pinned at the top of the sidebar.', good: false, note: 'Anyone opening the app immediately sees recent sidebar titles.' },
              ],
            },
          ]}
        />
      )
    case 'account-audit':
      return (
        <ChoiceLab
          id="lab-account-audit"
          heading="Run a 30-second AI account security audit"
          sub="Choose the right action when you spot a potential exposure."
          cases={[
            {
              id: 'unknown-session',
              prompt: 'In Active sessions you see a browser login from a city you never visited.',
              options: [
                { label: 'Click Log out all devices, immediately change your password, and enable 2-Factor Authentication (2FA).', good: true, note: 'Logging out all sessions cuts access right away; new password + 2FA locks the door.' },
                { label: 'Ignore it if your recent chat history looks normal.', good: false, note: 'Unknown sessions should always be revoked right away.' },
              ],
            },
            {
              id: 'old-link',
              prompt: 'Two months ago you created a public Shared Link of a brainstorming chat.',
              options: [
                { label: 'Open Settings → Data controls → Shared links and delete any link you no longer need.', good: true, note: 'Revoking stale links ensures old drafts cannot circulate indefinitely.' },
                { label: 'Assume shared links expire automatically after 24 hours.', good: false, note: 'Shared links stay active until you explicitly revoke them.' },
              ],
            },
          ]}
        />
      )
    case 'dual-accounts':
      return (
        <ChoiceLab
          id="lab-dual-accounts"
          heading="Which AI lane belongs to each task?"
          sub="Keep work data, personal life, and off-the-record questions cleanly separated."
          cases={[
            {
              id: 'client-doc',
              prompt: 'Summarising an internal quarterly sales memo for your team.',
              options: [
                { label: 'Your employer’s approved Work workspace (or follow company AI policy).', good: true, note: 'Business workspaces keep company data governed under work agreements.' },
                { label: 'Your personal free account on your home laptop.', good: false, note: 'Pasting confidential company material into an unapproved personal account creates shadow-AI risk.' },
              ],
            },
            {
              id: 'surprise',
              prompt: 'Brainstorming a surprise anniversary gift on a shared account with Memory turned on.',
              options: [
                { label: 'Use Temporary Chat / Claude Incognito so it never saves to history or Memory.', good: true, note: 'Zero history and zero memory entries keep surprises safe.' },
                { label: 'Ask in a normal chat so the AI remembers it forever.', good: false, note: 'Normal chats save to sidebar history and can surface in saved memory later.' },
              ],
            },
          ]}
        />
      )
    case 'family-shield':
      return (
        <ChoiceLab
          id="lab-family-shield"
          heading="Spot the modern AI scam in 5 seconds"
          sub="Decide the safest response to each realistic scenario."
          goodPrefix="Family protected:"
          warnPrefix="High risk:"
          cases={[
            {
              id: 'grandparent',
              prompt: 'Your parent gets a tearful call in your exact voice: “Mum, I crashed the car — send €800 via instant transfer right now and don’t call Dad!”',
              options: [
                { label: 'Hang up immediately, call you back on your saved number, and ask for your agreed family safe word.', good: true, note: '3 seconds of public audio can clone a voice — calling back independently breaks the scam 100% of the time.' },
                { label: 'Stay on the line and ask them what school they went to (info easily found on social media).', good: false, note: 'Scammers scrape public social profiles; only a private offline safe word or callback works.' },
              ],
            },
            {
              id: 'delivery',
              prompt: 'A flawless SMS with no typos claims your parcel is stuck at customs and asks for your card details within 2 hours.',
              options: [
                { label: 'Do not click the link — check the courier’s official app or tracking number yourself.', good: true, note: 'AI erased typos from phishing; always navigate to official apps directly.' },
                { label: 'Click because the grammar and branding look completely professional.', good: false, note: 'Perfect English is no longer a sign of legitimacy.' },
              ],
            },
          ]}
        />
      )
    case 'resume-polish':
      return (
        <ChoiceLab
          id="lab-resume-polish"
          heading="Fix robotic AI resume writing"
          sub="Pick the prompt that keeps your authentic voice and real numbers."
          cases={[
            {
              id: 'bullets',
              prompt: 'Updating your resume bullets for a Project Coordinator role.',
              options: [
                { label: '“Rewrite these 3 real accomplishments into punchy 1-line resume bullets using plain verbs. Ban buzzwords like spearheaded/synergy and never invent numbers.”', good: true, note: 'Banning clichés + forbidding invented metrics produces crisp, honest bullets.' },
                { label: '“Write an impressive resume for a Project Coordinator with strong metrics.”', good: false, note: 'Without your real facts, AI invents fake percentages you cannot defend in an interview.' },
              ],
            },
            {
              id: 'tailor',
              prompt: 'Tailoring your cover note to a job posting.',
              options: [
                { label: 'Paste the job posting + your real background and ask: “Highlight the top 3 genuine overlaps and flag any skill gap I should address honestly.”', good: true, note: 'Authentic matching beats generic flattery every time.' },
                { label: 'Copy-paste a 5-paragraph AI cover letter without editing a word.', good: false, note: 'Recruiters spot unedited AI templates in two seconds.' },
              ],
            },
          ]}
        />
      )
    case 'interview-coach':
      return (
        <ChoiceLab
          id="lab-interview-coach"
          heading="Build a high-impact mock interview prompt"
          sub="Choose the coaching setup that actually prepares you for real follow-up questions."
          cases={[
            {
              id: 'one-by-one',
              prompt: 'You have an interview tomorrow and 20 minutes to rehearse.',
              options: [
                { label: '“Act as the hiring manager for this role. Ask me ONE question at a time. After my reply, give 1 strength, 1 weak spot, and 1 realistic follow-up probe.”', good: true, note: 'Interactive one-question-at-a-time coaching builds real composure.' },
                { label: '“Give me 50 interview questions and model answers to memorise.”', good: false, note: 'Memorised essays sound stiff and crumble at the first follow-up question.' },
              ],
            },
            {
              id: 'salary',
              prompt: 'Preparing to negotiate your offer calmly.',
              options: [
                { label: '“Role-play an HR recruiter offering €38k when my researched range is €42k–€45k. Help me practise a warm, evidence-based counter-response.”', good: true, note: 'Rehearsing the exact phrasing aloud removes nerves before the real call.' },
                { label: '“Tell me the exact salary this company pays.”', good: false, note: 'Chat models cannot know private internal budgets; check live salary bands via Web Search.' },
              ],
            },
          ]}
        />
      )
    case 'meeting-actions':
      return (
        <ChoiceLab
          id="lab-meeting-actions"
          heading="Turn messy meeting notes into zero-confusion recaps"
          sub="Pick the instruction that keeps owners, dates, and missing details crystal clear."
          cases={[
            {
              id: 'recap',
              prompt: 'You just finished a 45-minute project call with rough bullet notes.',
              options: [
                { label: '“Extract into 3 sections: (1) Confirmed Decisions, (2) Action Items table [Owner | Task | Due Date], (3) Open Questions. If an owner or date is missing, write [UNASSIGNED].”', good: true, note: 'Forcing [UNASSIGNED] flags catches dropped balls before the recap goes out!' },
                { label: '“Summarise this meeting nicely.”', good: false, note: 'Prose summaries bury who actually owns what by Friday.' },
              ],
            },
            {
              id: 'transcript-privacy',
              prompt: 'Before pasting a client call transcript into a chat tool.',
              options: [
                { label: 'Use your company-approved AI workspace (or replace client names and confidential pricing with [Client A] first).', good: true, note: 'Clean anonymisation or approved workspaces protect client trust.' },
                { label: 'Paste full client names, phone numbers, and contract rates into a random free web tool.', good: false, note: 'Never leak confidential client details into unapproved tools.' },
              ],
            },
          ]}
        />
      )
    case 'calm-email':
      return (
        <ChoiceLab
          id="lab-calm-email"
          heading="Handle tricky workplace messages without burnout"
          sub="Pick the prompt that protects your boundaries and relationships."
          cases={[
            {
              id: 'overload',
              prompt: 'Your manager adds an urgent deck when your week is already packed.',
              options: [
                { label: '“Draft a 4-sentence reply that is collaborative and clear: show my two current priorities and ask which one should move if this deck goes first.”', good: true, note: 'Offering a trade-off instead of a blunt “I’m too busy” turns friction into alignment.' },
                { label: '“Write a long apology explaining every hour of my calendar.”', good: false, note: 'Over-explaining weakens clear boundaries and wastes everyone’s time.' },
              ],
            },
            {
              id: 'tone-check',
              prompt: 'You wrote a tense reply to a teammate who missed a handoff.',
              options: [
                { label: '“Keep the core deadline request, remove any passive-aggressive phrasing, and make this sound calm, direct, and solution-focused under 75 words.”', good: true, note: 'Using AI as an emotional buffer saves relationships.' },
                { label: 'Send it immediately while frustrated so they feel the urgency.', good: false, note: 'Emotional emails create days of defensive back-and-forth.' },
              ],
            },
          ]}
        />
      )
  }
}
