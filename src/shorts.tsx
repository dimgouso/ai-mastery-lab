import { ArrowRight, ChevronDown, ChevronUp, Film, Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './shorts.css'

export type ShortCategory = 'Security & Privacy' | 'Productivity' | 'Claude & Context' | 'Free & Creative'

export interface ShortVideo {
  id: string
  title: string
  tag: string
  category: ShortCategory
  duration: string
  src: string
  poster: string
  courseId: string
  takeaway: string
  steps: string[]
}

export const shortVideos: ShortVideo[] = [
  {
    id: 'active-devices',
    title: 'See every device logged into your ChatGPT',
    tag: 'Security · 10 sec check',
    category: 'Security & Privacy',
    duration: '0:42',
    src: '/shorts/active-devices.mp4',
    poster: '/shorts/active-devices.webp',
    courseId: 'ai-privacy-security',
    takeaway: 'Check Settings → Security and login → Active sessions to spot unknown logins and sign out everywhere in one click.',
    steps: [
      'Open Settings → Security and login.',
      'Select Active sessions to inspect every device, location, and sign-in time.',
      'Click Log out on any unrecognised device — or Log out all, then change your password.',
    ],
  },
  {
    id: 'free-ai-tools',
    title: 'Top free AI tools that actually save hours',
    tag: 'Free Tools · Zero cost',
    category: 'Free & Creative',
    duration: '0:46',
    src: '/shorts/free-ai-tools.mp4',
    poster: '/shorts/free-ai-tools.webp',
    courseId: 'everyday-life-admin',
    takeaway: 'You do not need expensive subscriptions to get daily value — combine free tiers for chat, voice, search, and document help.',
    steps: [
      'Use free ChatGPT, Claude, or Gemini tiers for everyday drafting and summaries.',
      'Pick each tool for its strength: live web search for current facts, Projects for ongoing topics.',
      'Master the 4-part G-C-F-R prompt habit before paying for any upgrade.',
    ],
  },
  {
    id: 'custom-instructions',
    title: 'Set Custom Instructions once, save hours',
    tag: 'Prompting · Always-on rules',
    category: 'Productivity',
    duration: '0:40',
    src: '/shorts/custom-instructions.mp4',
    poster: '/shorts/custom-instructions.webp',
    courseId: 'prompt-engineering',
    takeaway: 'Tell your assistant your role, preferred length, and tone once in Custom Instructions instead of repeating it in every prompt.',
    steps: [
      'Open Settings → Personalization → Custom instructions.',
      'Add your preferred tone (e.g. plain English, concise bullets, no buzzwords).',
      'Include your golden rule: “If anything is missing, ask me instead of guessing.”',
    ],
  },
  {
    id: 'projects',
    title: 'Organise chats & files cleanly with Projects',
    tag: 'Context · Zero clutter',
    category: 'Productivity',
    duration: '0:44',
    src: '/shorts/projects.mp4',
    poster: '/shorts/projects.webp',
    courseId: 'ai-agents-building',
    takeaway: 'Group related chats, instructions, and reference files inside a dedicated Project so the AI always stays on topic.',
    steps: [
      'Create a new Project for a recurring topic (work, study, travel, or small business).',
      'Attach your reusable instructions and reference notes once inside the Project.',
      'Start clean chats inside that Project so old unrelated topics never bleed in.',
    ],
  },
  {
    id: 'claude-memory',
    title: 'Control how Claude remembers context across chats',
    tag: 'Claude · Memory control',
    category: 'Claude & Context',
    duration: '0:45',
    src: '/shorts/claude-memory.mp4',
    poster: '/shorts/claude-memory.webp',
    courseId: 'ai-agents-building',
    takeaway: 'Review, edit, or pause saved memory anytime so your assistant remembers helpful preferences without carrying stale assumptions.',
    steps: [
      'Open your assistant’s memory settings to inspect what it currently remembers.',
      'Correct outdated preferences or remove anything you prefer to keep private.',
      'Pair clean memory with dedicated project workspaces for consistent results.',
    ],
  },
  {
    id: 'live-dictation',
    title: 'Speak faster than you type with Live Dictation',
    tag: 'Voice · Hands-free',
    category: 'Productivity',
    duration: '0:36',
    src: '/shorts/live-dictation.mp4',
    poster: '/shorts/live-dictation.webp',
    courseId: 'career-interviews-meetings',
    takeaway: 'Speaking your rough thoughts naturally into Voice/Dictation often produces richer context in half the time of typing.',
    steps: [
      'Tap the microphone icon in your AI app to dictate naturally.',
      'Speak your goal, context, and constraints out loud as if talking to a colleague.',
      'Review the transcript quickly before hitting Send.',
    ],
  },
  {
    id: 'stop-training',
    title: 'Turn off ChatGPT model training on your chats',
    tag: 'Privacy · 1 toggle',
    category: 'Security & Privacy',
    duration: '0:39',
    src: '/shorts/stop-training.mp4',
    poster: '/shorts/stop-training.webp',
    courseId: 'ai-privacy-security',
    takeaway: 'Switch off “Improve the model for everyone” in Data Controls so your everyday chats are excluded from future model training.',
    steps: [
      'Open Settings → Data controls.',
      'Toggle off “Improve the model for everyone”.',
      'Even with training off, never paste passwords, PINs, or private ID numbers.',
    ],
  },
  {
    id: 'lock-chats',
    title: 'Protect & lock sensitive chats on shared devices',
    tag: 'Security · Device safety',
    category: 'Security & Privacy',
    duration: '0:35',
    src: '/shorts/lock-chats.mp4',
    poster: '/shorts/lock-chats.webp',
    courseId: 'ai-privacy-security',
    takeaway: 'Use device passcodes, biometric locks, archive hygiene, and Temporary Chat so private questions stay private on shared screens.',
    steps: [
      'Enable Face ID / Touch ID / device lock on your phone and laptop.',
      'Archive or delete sensitive threads instead of leaving them at the top of your sidebar.',
      'Switch to Temporary Chat for any sensitive one-off question.',
    ],
  },
  {
    id: 'temporary-chat',
    title: 'Temporary Chat for private one-off questions',
    tag: 'Privacy · Clean history',
    category: 'Security & Privacy',
    duration: '0:38',
    src: '/shorts/temporary-chat.mp4',
    poster: '/shorts/temporary-chat.webp',
    courseId: 'ai-fundamentals',
    takeaway: 'Use Temporary Chat whenever you want a quick private answer that stays out of chat history and never creates memories.',
    steps: [
      'Start a new chat and toggle Temporary Chat on.',
      'Ask your one-off question — it will not save to your history or update saved memories.',
      'Remember: never paste passwords, IDs, or bank numbers into any public chat.',
    ],
  },
  {
    id: 'export-data',
    title: 'Download & back up all your AI chat history',
    tag: 'Data · Own your archive',
    category: 'Security & Privacy',
    duration: '0:41',
    src: '/shorts/export-data.mp4',
    poster: '/shorts/export-data.webp',
    courseId: 'everyday-life-admin',
    takeaway: 'Export a full copy of your conversations anytime from Settings → Data controls so you never lose useful notes or prompts.',
    steps: [
      'Go to Settings → Data controls → Export data.',
      'Confirm the export and download the link emailed to your account.',
      'Keep your favourite reusable prompts in a personal document you control.',
    ],
  },
  {
    id: 'shared-links',
    title: 'Audit & revoke old ChatGPT shared links',
    tag: 'Privacy · Link cleanup',
    category: 'Security & Privacy',
    duration: '0:37',
    src: '/shorts/shared-links.mp4',
    poster: '/shorts/shared-links.webp',
    courseId: 'ai-privacy-security',
    takeaway: 'Any chat you once shared with a link can stay viewable until you revoke it — review Settings → Data controls → Shared links.',
    steps: [
      'Open Settings → Data controls → Shared links.',
      'Review every conversation that currently has an active public link.',
      'Delete any link that is no longer needed.',
    ],
  },
  {
    id: 'claude-incognito',
    title: 'Use Incognito mode in Claude for off-the-record chats',
    tag: 'Claude · Incognito',
    category: 'Claude & Context',
    duration: '0:40',
    src: '/shorts/claude-incognito.mp4',
    poster: '/shorts/claude-incognito.webp',
    courseId: 'ai-privacy-security',
    takeaway: 'Toggle Incognito in Claude when you want a fresh, history-free session that does not touch your saved memory.',
    steps: [
      'Start a new chat in Claude and turn on Incognito mode.',
      'Use it for sensitive brainstorming, gift ideas, or temporary one-off checks.',
      'Close the chat knowing it stays out of your sidebar and memory.',
    ],
  },
  {
    id: 'two-accounts',
    title: 'Why separating personal & work AI accounts matters',
    tag: 'Security · Boundaries',
    category: 'Security & Privacy',
    duration: '0:43',
    src: '/shorts/two-accounts.mp4',
    poster: '/shorts/two-accounts.webp',
    courseId: 'ai-privacy-security',
    takeaway: 'Keeping personal life and employer data in separate accounts prevents accidental leaks, mixed memory, and policy headaches.',
    steps: [
      'Use a work-approved account strictly for company projects and policies.',
      'Keep personal travel, family, and side-learning on your personal account.',
      'Never paste confidential client files into an unapproved personal workspace.',
    ],
  },
  {
    id: 'memory-to-claude',
    title: 'Bring your preferences & context smoothly into Claude',
    tag: 'Claude · Migration',
    category: 'Claude & Context',
    duration: '0:44',
    src: '/shorts/memory-to-claude.mp4',
    poster: '/shorts/memory-to-claude.webp',
    courseId: 'study-languages-research',
    takeaway: 'Ask your current AI for a clean summary of your style and goals, review it, and paste only what you want into Claude Projects or preferences.',
    steps: [
      'Ask your existing assistant to list your helpful communication preferences in 8 bullets.',
      'Remove anything personal or outdated before copying.',
      'Paste the clean profile into Claude Profile Preferences or a dedicated Project.',
    ],
  },
  {
    id: 'voice-mode',
    title: 'Use Voice AI as a natural hands-free coach',
    tag: 'Voice · Everyday flow',
    category: 'Productivity',
    duration: '0:42',
    src: '/shorts/voice-mode.mp4',
    poster: '/shorts/voice-mode.webp',
    courseId: 'everyday-life-admin',
    takeaway: 'Voice mode shines when walking, cooking, or rehearsing — practise languages, brainstorm trips, or rehearse tough conversations hands-free.',
    steps: [
      'Open Voice mode and state a clear role (e.g. “Be my patient Spanish cafe barista”).',
      'Ask for short 2-sentence turns so the conversation feels natural.',
      'Interrupt or ask for slower explanations anytime.',
    ],
  },
  {
    id: 'whatsapp-stickers',
    title: 'Create custom WhatsApp stickers with AI in seconds',
    tag: 'Creative · Everyday fun',
    category: 'Free & Creative',
    duration: '0:41',
    src: '/shorts/whatsapp-stickers.mp4',
    poster: '/shorts/whatsapp-stickers.webp',
    courseId: 'everyday-life-admin',
    takeaway: 'Turn any fun idea or pet description into bold, clean-outline sticker art and share it straight in family chats.',
    steps: [
      'Ask an AI image tool for a bold cartoon sticker on a clean white background with thick outlines.',
      'Save the image to your phone.',
      'Use WhatsApp’s built-in sticker creator to cut out the subject and send it.',
    ],
  },
  {
    id: 'ai-gifs',
    title: 'Make quick custom GIFs & visuals for posts',
    tag: 'Creative · Content',
    category: 'Free & Creative',
    duration: '0:38',
    src: '/shorts/ai-gifs.mp4',
    poster: '/shorts/ai-gifs.webp',
    courseId: 'small-business-marketing',
    takeaway: 'Generate cohesive brand visuals and short looping moments in minutes — ideal for newsletters, announcements, and small-business posts.',
    steps: [
      'Describe one clear focal subject, mood, and lighting instead of cramming 10 objects.',
      'Keep your aspect ratio and brand colours consistent across a series.',
      'Export lightweight clips or GIFs for fast loading on social & newsletters.',
    ],
  },
]

const shortCategories: Array<'All' | ShortCategory> = [
  'All',
  'Security & Privacy',
  'Productivity',
  'Claude & Context',
  'Free & Creative',
]

export function getShortById(id?: string): ShortVideo | undefined {
  return id ? shortVideos.find(item => item.id === id) : undefined
}

export function ShortLessonCard({ shortId }: { shortId: string }) {
  const short = getShortById(shortId)
  if (!short) return null

  return (
    <section className="short-lesson-card" aria-labelledby={`short-lesson-${short.id}`}>
      <div className="short-video-shell">
        <video
          controls
          playsInline
          preload="metadata"
          poster={short.poster}
          aria-label={`60-second video guide: ${short.title}`}
        >
          <source src={short.src} type="video/mp4" />
        </video>
      </div>
      <div className="short-lesson-copy">
        <p className="eyebrow">
          <Film size={13} aria-hidden="true" /> 60-SECOND VIDEO WALKTHROUGH · {short.duration}
        </p>
        <h3 id={`short-lesson-${short.id}`}>{short.title}</h3>
        <p>{short.takeaway}</p>
        <details className="lesson-deeper short-transcript">
          <summary>Read written step-by-step summary</summary>
          <ol className="short-steps-list">
            {short.steps.map(step => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  )
}

export function ShortsRail() {
  const [active, setActive] = useState<ShortVideo | null>(null)
  const [category, setCategory] = useState<'All' | ShortCategory>('All')
  const [expanded, setExpanded] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const matching = category === 'All' ? shortVideos : shortVideos.filter(item => item.category === category)
  const visible = category === 'All' && !expanded ? matching.slice(0, 6) : matching

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (active) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [active])

  function closeModal() {
    videoRef.current?.pause()
    setActive(null)
  }

  return (
    <section className="shorts-section" aria-labelledby="shorts-rail-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">DAILY 60-SECOND AI GUIDES · {shortVideos.length} ORIGINAL REELS</p>
          <h2 id="shorts-rail-title">Watch &amp; apply in under a minute</h2>
          <p>Original AI Mastery Lab vertical video tutorials — filter by problem or click any reel to watch with written step-by-step notes.</p>
        </div>
        <div className="shorts-filters" role="group" aria-label="Filter 60-second guides">
          {shortCategories.map(cat => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat === 'All' ? `All (${shortVideos.length})` : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="shorts-grid">
        {visible.map(short => (
          <button
            key={short.id}
            type="button"
            className="short-card"
            onClick={() => setActive(short)}
          >
            <div className="short-thumb">
              <img src={short.poster} alt="" loading="lazy" />
              <span className="short-play-badge" aria-hidden="true">
                <Play size={16} fill="currentColor" />
              </span>
              <span className="short-duration" aria-hidden="true">{short.duration}</span>
            </div>
            <div className="short-meta">
              <span className="short-tag">{short.tag}</span>
              <strong><span className="visually-hidden">Play 60-second guide: </span>{short.title}</strong>
            </div>
          </button>
        ))}
      </div>

      {category === 'All' && matching.length > 6 && (
        <div className="shorts-more-row">
          <button type="button" className="button secondary" onClick={() => setExpanded(prev => !prev)}>
            {expanded ? (
              <>Show fewer guides <ChevronUp size={16} aria-hidden="true" /></>
            ) : (
              <>Browse all {matching.length} 60-second guides <ChevronDown size={16} aria-hidden="true" /></>
            )}
          </button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="short-dialog"
        aria-labelledby="short-dialog-title"
        onClose={() => {
          videoRef.current?.pause()
          setActive(null)
        }}
        onClick={event => {
          if (event.target === dialogRef.current) closeModal()
        }}
      >
        {active && (
          <div className="short-dialog-inner">
            <div className="short-dialog-head">
              <div>
                <p className="eyebrow">{active.tag} · {active.duration}</p>
                <h2 id="short-dialog-title">{active.title}</h2>
              </div>
              <button type="button" className="icon-button" aria-label="Close video player" onClick={closeModal}>
                <X size={18} />
              </button>
            </div>
            <div className="short-dialog-body">
              <div className="short-dialog-video">
                <video
                  ref={videoRef}
                  key={active.id}
                  controls
                  autoPlay
                  playsInline
                  poster={active.poster}
                  aria-label={active.title}
                >
                  <source src={active.src} type="video/mp4" />
                </video>
              </div>
              <div className="short-dialog-notes">
                <p className="short-dialog-takeaway">{active.takeaway}</p>
                <ol className="short-steps-list">
                  {active.steps.map(step => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <Link className="button primary" to={'/learn/' + active.courseId} onClick={closeModal}>
                  Open related course <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
