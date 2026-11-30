import type { ExtraLabId } from './extra-visuals'
import type { ProLabId } from './pro-interactive'
import { extraFreeCourses, extraProCourses } from './extra-courses'

export type AudienceId = 'everyday' | 'work' | 'study' | 'business'

export interface AudienceExample {
  audience: AudienceId
  label: string
  scenario: string
  prompt: string
  whyItWorks: string
}

export interface MythCheck {
  myth: string
  reality: string
}

export interface GlossaryItem {
  term: string
  plain: string
}

export type LabId =
  | 'spot-ai'
  | 'training-bias'
  | 'context-window'
  | 'ai-modes'
  | 'fact-privacy'
  | 'scam-radar'
  | 'prompt-builder'
  | 'followup-coach'
  | 'multimodal'
  | 'roleplay-coach'
  | 'delegate-check'
  | 'prompt-doctor'
  | 'agent-loop'
  | 'context-stack'
  | 'automation-flow'
  | 'vibe-builder'
  | ExtraLabId
  | ProLabId

export interface Lesson {
  title: string
  concept: string
  example: string
  story?: { heading: string; body: string }
  howItWorks?: string[]
  audienceExamples?: AudienceExample[]
  myths?: MythCheck[]
  safetyTip?: string
  takeaways?: string[]
  glossary?: GlossaryItem[]
  labId?: LabId
  shortId?: string
  furtherReading?: Pick<Lesson, 'title' | 'concept' | 'example'>
}

export interface Question {
  prompt: string
  choices: [string, string, string]
  correct: number
  explanation: string
}

export interface Course {
  id: string
  title: string
  category: string
  description: string
  minutes: number
  color: string
  pro: boolean
  objectives: string[]
  lessons: Lesson[]
  questions: Question[]
  furtherQuestions?: Question[]
}

const lesson = (title: string, concept: string, example: string): Lesson => ({ title, concept, example })
const q = (prompt: string, choices: Question['choices'], correct: number, explanation: string): Question => ({
  prompt,
  choices,
  correct,
  explanation,
})

export const courses: Course[] = [
  {
    id: 'ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    category: 'AI & MACHINE LEARNING',
    description:
      'A friendly, jargon-free start for every age and background: see how AI works in daily life, how chatbots remember context, which mode to pick, and how to stay safe.',
    minutes: 45,
    color: 'mint',
    pro: false,
    objectives: [
      'Spot the difference between everyday software rules and AI that learns from examples.',
      'Understand how chatbots generate words, why long chats lose focus, and when to start a New Chat.',
      'Pick the right AI mode (chat, web search, voice, or photos) without needing dozens of apps.',
      'Verify important facts, protect personal privacy, and recognise modern AI scams or deepfakes.',
    ],
    lessons: [
      {
        title: 'What is artificial intelligence?',
        concept:
          'Artificial intelligence (AI) is software that handles messy, human-style tasks — like understanding spoken words, spotting objects in photos, translating languages, or drafting a message — by learning patterns from huge collections of examples instead of following one rigid recipe.',
        example:
          'Think about two buttons on your phone. A kitchen timer follows one exact rule: count down five minutes and ring. Voice dictation cannot rely on a single rigid rule because every person speaks with a different accent, speed, and background noise. Learning from millions of voice examples helps it recognise what you said.',
        story: {
          heading: 'An everyday analogy: a recipe book vs. an experienced cook',
          body: 'Traditional software is like a strict recipe: if a single ingredient is missing, it stops or fails. Modern AI is more like someone who has read thousands of recipes and tasted hundreds of dishes. It can improvise a new meal from what is in your fridge — useful and fast, though you still want to taste the soup before serving it to guests.',
        },
        howItWorks: [
          'Ordinary software does the exact same thing every time because a programmer wrote fixed if-then rules.',
          'AI systems study large collections of examples (text, photos, or speech) to pick up patterns.',
          'Generative AI — tools like ChatGPT, Claude, and Gemini — predicts the most helpful next words or images to answer your request.',
          'AI does not “think” or “feel” like a person; it matches patterns at high speed.',
        ],
        labId: 'spot-ai',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Turn a handful of fridge leftovers into a quick, realistic dinner plan.',
            prompt:
              'I have eggs, spinach, feta cheese, and stale bread. Suggest two simple 20-minute dinners for two people, using only common pantry basics like olive oil, salt, and pepper.',
            whyItWorks:
              'You tell the assistant exactly what you have, how much time you have, and how many people are eating — no wasted ingredients.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Turn rough meeting notes into a clear update for colleagues.',
            prompt:
              'Rewrite these rough notes into a friendly 5-line update email for my team. Keep all dates and names exactly as written, and list any open questions at the bottom: [paste notes]',
            whyItWorks:
              'You give AI the messy raw text (which it excels at organising) while locking down facts like names and dates.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Understand a confusing topic in plain language before reading the textbook.',
            prompt:
              'Explain how compound interest works as if I am completely new to finance. Use one real-life savings example with €100, and end with 3 quick check questions for me.',
            whyItWorks:
              'Asking for a concrete example and self-check questions turns AI into a patient personal tutor.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Draft a clear shop announcement for holiday opening hours.',
            prompt:
              'Write a warm, 60-word notice for our neighbourhood bakery announcing that we are closed on Monday 25th and reopen Tuesday at 7:30 AM. Keep the tone welcoming and clear.',
            whyItWorks:
              'Short length, exact hours, and a clear tone give you a ready-to-post draft in seconds.',
          },
        ],
        myths: [
          {
            myth: '“You need to know coding or maths to use AI well.”',
            reality:
              'Everyday AI tools work through plain conversation. Explaining what you want clearly matters far more than any technical skill.',
          },
          {
            myth: '“AI actually understands the world like a human expert.”',
            reality:
              'AI predicts likely patterns in language. It can sound polished and confident even when a detail is wrong.',
          },
        ],
        takeaways: [
          'Traditional software follows fixed rules; AI learns flexible patterns from examples.',
          'You already interact with AI when you use voice dictation, photo search, maps, or spam filters.',
          'Think of an AI assistant as a fast drafting partner — you stay in charge of the final decision.',
        ],
        glossary: [
          { term: 'Model', plain: 'The finished AI system after it has learned patterns from examples.' },
          { term: 'Prompt', plain: 'The question, instruction, or message you type into an AI chat.' },
          {
            term: 'Generative AI',
            plain: 'AI that creates new text, summaries, images, or audio based on learned patterns.',
          },
        ],
        furtherReading: lesson(
          'What makes a system intelligent?',
          'AI systems perform tasks such as recognizing patterns, predicting outcomes, or generating content. A rule-based system uses instructions written by humans. A supervised model estimates a relationship from labeled examples. Generative AI learns patterns it can use to create new content.',
          'A support team uses rules to route VIP tickets, a supervised classifier to predict urgency, and a generative model to draft replies. Each solves a different problem.',
        ),
      },
      {
        title: 'How does AI learn from examples?',
        concept:
          'Instead of being told every rule in advance, an AI model learns by studying thousands — or billions — of examples and noticing what tends to go together. The quality and variety of those examples directly shape what the model gets right and where it gets fooled.',
        example:
          'Imagine teaching an email filter to spot junk mail. If every junk example you show it contains the word “prize”, the model may wrongly block a genuine email saying “Your child won a science prize at school.” Good training needs diverse examples — and testing on brand-new messages it has never seen before.',
        story: {
          heading: 'An everyday analogy: learning to recognise dogs',
          body: 'Nobody teaches a toddler what a dog is by measuring ear lengths with a ruler. You point to a Labrador, a poodle, and a dachshund and say “dog”, and point to a cat and say “not a dog”. After enough varied examples, the child spots a breed they have never seen before. If they had only ever seen golden retrievers, they might think a tiny pug is a cat!',
        },
        howItWorks: [
          'Step 1 — Collect examples: Gather real cases (such as emails labelled “junk” or “normal”).',
          'Step 2 — Spot patterns: The system adjusts millions of internal weights so its guesses match the examples better and better.',
          'Step 3 — Test on fresh cases: You check the model on brand-new examples it has never seen so you know whether it truly learned or just memorised shortcuts.',
          'Step 4 — Watch for blind spots: If the examples leave out certain people, languages, or situations, the AI will perform worse on them.',
        ],
        labId: 'training-bias',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Understand why a music or video app keeps recommending the same narrow style.',
            prompt:
              'I usually listen to 1980s rock, so my music app only recommends loud guitar tracks. Suggest 5 calm acoustic artists with great songwriting so I can widen my playlist.',
            whyItWorks:
              'Recommendation AI learns strictly from past clicks. Explicitly asking for variety breaks you out of a narrow pattern.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Avoid biased or generic summaries by giving AI balanced source material.',
            prompt:
              'Summarise both the positive feedback and the complaints from these 15 customer comments. List the top 3 themes in each group and include exact counts: [paste comments]',
            whyItWorks:
              'Asking for both sides and counts keeps the model from echoing only the loudest or most dramatic comments.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Test whether you truly understand a topic instead of memorising one phrasing.',
            prompt:
              'I am studying the water cycle. Give me 4 fresh everyday scenarios I have not seen in my notes and ask me which stage of the cycle is happening in each.',
            whyItWorks:
              'Just like testing an AI on unseen data, testing yourself on fresh examples proves real understanding.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Teach AI your shop’s actual voice using two real replies you wrote yourself.',
            prompt:
              'Here are two real replies I sent to customers: [Example 1] [Example 2]. Match this warm, concise style to answer a new question about weekend delivery times.',
            whyItWorks:
              'Real examples show your tone far better than vague adjectives like “be professional and friendly”.',
          },
        ],
        myths: [
          {
            myth: '“AI is completely neutral because it is a computer.”',
            reality:
              'AI reflects the patterns — and blind spots — present in the examples it learned from. Narrow examples produce narrow or unfair guesses.',
          },
          {
            myth: '“If AI got the training examples right, it will work everywhere.”',
            reality:
              'A system can memorise old examples and still stumble on slightly different real-world wording. Always check it on fresh situations.',
          },
        ],
        takeaways: [
          'An AI is only as balanced and reliable as the examples it learned from.',
          'Shortcuts in training data create blind spots (like flagging every message with the word “prize”).',
          'Testing on unseen, real-world examples is the only honest way to judge quality.',
        ],
        glossary: [
          { term: 'Training data', plain: 'The collection of examples an AI studies in order to learn patterns.' },
          {
            term: 'Bias',
            plain: 'An unfair or lopsided pattern caused when some groups or situations are missing or over-represented in the examples.',
          },
          {
            term: 'Generalisation',
            plain: 'How well an AI handles brand-new situations it has never seen before.',
          },
        ],
        furtherReading: lesson(
          'Training, validation, and evaluation',
          'Training data fits model parameters. Validation data helps choose a model and tune it. A held-out test set estimates performance on unseen data. For events that arrive over time, hold out the newest period and avoid features that only become available after prediction.',
          'A fraud model scores transactions before settlement. Chargeback status becomes known weeks later and belongs in the label. Including it as a feature would inflate test results through leakage.',
        ),
      },
      {
        title: 'How AI chatbots actually work (Words, memory & new chats)',
        concept:
          'Chatbots like ChatGPT, Claude, and Gemini are powered by Large Language Models (LLMs). Rather than looking up fixed answers in a database, they predict the most helpful next piece of text — one word-chunk at a time — based on everything currently sitting in your open conversation.',
        example:
          'If you spend 40 messages planning a holiday, then ask the exact same chat to draft a formal job cover letter, old beach-hotel details still sit in the conversation’s working memory and can subtly muddy the tone. Clicking “New chat” clears the desk so the assistant starts sharp and focused.',
        story: {
          heading: 'An everyday analogy: a desk with limited space',
          body: 'Picture an assistant working at a desk. Every message you send and every reply it writes is a sheet of paper placed on that desk. At first, everything is easy to see. Once you pile up 50 sheets from four unrelated topics, the desk gets cluttered — and older pages start sliding off the edge. Starting a New Chat gives you a clean desk in one click.',
        },
        howItWorks: [
          'Text is split into small word-pieces called tokens (a short word is 1 token; a longer word might be 2–3 tokens).',
          'Every time you press Send, the AI re-reads the current conversation up to its working-memory limit (its context window) to write the next reply.',
          'AI does not remember yesterday’s separate chats unless you turn on an optional Memory feature or paste a brief recap.',
          'Best habit: use one focused chat per project or topic, and start a fresh New Chat whenever you switch subjects.',
        ],
        labId: 'context-window',
        shortId: 'projects',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Reset a long chat cleanly when planning a family event so details do not get mixed up.',
            prompt:
              'Before I start a new chat for our birthday dinner, summarise everything we decided so far in 5 short bullet points (date, guest count, menu ideas, and budget) so I can paste it into a fresh conversation.',
            whyItWorks:
              'A 5-bullet handoff carries over only the confirmed facts while dropping all the rejected earlier ideas.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Keep separate chats per client or project so tone and details stay clean.',
            prompt:
              'Start of a new project chat: I am preparing a 1-page quarterly update for our logistics team. Keep every reply concise, direct, and focused only on Q3 shipping milestones. Wait for my raw notes next.',
            whyItWorks:
              'Setting the ground rules at the very top of a fresh chat anchors every follow-up reply.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Keep a clean study thread for one exam chapter without unrelated subjects.',
            prompt:
              'This chat is only for Chapter 4: Human Digestion. Keep explanations at high-school level and quiz me after each section. Let’s start with how enzymes work in the stomach.',
            whyItWorks:
              'A dedicated chapter thread keeps definitions consistent and easy to scroll back through before an exam.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Give a fresh chat a 3-line “business card” recap so it remembers your shop every time.',
            prompt:
              'Context for this new chat: I run a small bicycle repair shop in Patras serving daily commuters and families. Our tone is friendly, practical, and never pushy. Today I need help writing a seasonal tune-up reminder.',
            whyItWorks:
              'A reusable 2-sentence intro gives any fresh chat instant context without clutter from past weeks.',
          },
        ],
        myths: [
          {
            myth: '“Chatbots search a giant list of pre-written answers like a phone book.”',
            reality:
              'They generate each reply fresh, word by word, from learned patterns — which is why asking the same question twice can produce two slightly different phrasings.',
          },
          {
            myth: '“Keeping one giant chat forever makes the AI smarter about me.”',
            reality:
              'Very long, mixed-topic chats actually dilute focus and increase mistakes. Short, single-topic chats consistently produce better answers.',
          },
        ],
        takeaways: [
          'Chatbots build answers one piece at a time using the open conversation as working memory.',
          'Think of the context window like a desk — clutter slows it down and pushes old notes off the edge.',
          'Start a New Chat whenever you switch topics, and ask for a 5-bullet recap if you need to carry facts over.',
        ],
        glossary: [
          { term: 'LLM (Large Language Model)', plain: 'The AI engine behind text assistants like ChatGPT, Claude, and Gemini.' },
          { term: 'Context window', plain: 'The total amount of text (your messages + replies + uploaded files) an AI can keep in view at once.' },
          { term: 'Token', plain: 'A tiny chunk of a word — roughly ¾ of an English word — that the model reads and writes one step at a time.' },
        ],
        furtherReading: lesson(
          'Tokens, context windows, and stateless inference',
          'Each inference call to an LLM is stateless: the client resends the conversation history (up to the model’s token limit) on every turn. Attention quality can degrade on very long or noisy contexts (“lost in the middle”), which is why compact summaries and clean conversation boundaries improve accuracy and reduce latency.',
          'Instead of appending 60 turns of raw transcript, a workflow compresses completed stages into a 200-token structured state object before starting the next step.',
        ),
      },
      {
        title: 'Picking the right AI mode: Chat, Search, Voice & Photos',
        concept:
          'Many beginners feel overwhelmed by hundreds of AI apps advertised online. In practice, one good modern assistant already includes four distinct modes — plain Chat, Web Search, Voice, and Photos/Files. Knowing which mode fits your moment saves time, money, and frustration.',
        example:
          'Asking plain Chat for “today’s ferry timetable” risks outdated guesses because a model’s training data has a cutoff date. Switching on Web Search checks live pages and gives clickable links you can verify in two seconds.',
        story: {
          heading: 'An everyday analogy: one Swiss Army knife instead of ten single-purpose gadgets',
          body: 'You do not need a separate tool for every small kitchen job when one good knife handles almost everything. Learning the four built-in modes of one trusted AI assistant (Chat, Search, Voice, Photos) covers 95% of everyday needs without juggling ten subscriptions.',
        },
        howItWorks: [
          'Plain Chat: Best for writing drafts, brainstorming ideas, simplifying tough text, translating, and explaining timeless concepts.',
          'AI + Web Search: Best for anything that changes — opening hours, weather, travel schedules, current prices, or recent news (always click the source links!).',
          'Voice Mode: Best when your hands are busy (cooking, walking) or when practising spoken languages and rehearsing a talk.',
          'Photo / Camera & Files: Best when showing is faster than typing — a foreign menu, a plant leaf, an appliance error code, or a multi-page PDF.',
        ],
        labId: 'ai-modes',
        shortId: 'live-dictation',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Use Voice mode hands-free while cooking or sorting errands.',
            prompt:
              'Voice mode prompt: “I’m cooking tomato pasta and just realised I’m out of basil. Talk me through two quick substitutes in 20 seconds — keep it super short because my hands are full.”',
            whyItWorks:
              'Asking for a 20-second spoken answer stops the assistant from reading a 5-paragraph essay aloud.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Use Web Search mode with citations when checking recent industry rules or dates.',
            prompt:
              'Search the web for the latest official EU passenger rights rules for flight delays over 3 hours. Summarise the compensation tiers in a short table and include the official europa.eu link.',
            whyItWorks:
              'Explicitly asking for live web search plus an official link lets you confirm up-to-date facts immediately.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Use Voice mode to practise speaking a foreign language without feeling embarrassed.',
            prompt:
              'Voice mode prompt: “Be a friendly café barista in Rome. Speak to me in slow, simple Italian. After each of my replies, gently correct one mistake in English, then continue the scene.”',
            whyItWorks:
              'Voice turns AI into a patient, judgment-free conversation partner available whenever you have 5 spare minutes.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Use Photo mode to diagnose a printer error or inspect packaging layout.',
            prompt:
              'Photo prompt: “Here is a photo of my shop’s label printer showing a flashing amber light. Tell me what this light usually means for this model and give me 3 safe first checks.”',
            whyItWorks:
              'A quick photo skips typing model numbers and cryptic symbols by hand.',
          },
        ],
        myths: [
          {
            myth: '“You need to pay for 5–10 specialised AI apps to keep up.”',
            reality:
              'Mastering one general-purpose assistant (like ChatGPT, Claude, or Gemini) covers writing, search, voice, and photos for almost everyone.',
          },
          {
            myth: '“Every AI chat automatically knows what happened in the news ten minutes ago.”',
            reality:
              'Without live Web Search switched on, an AI only knows up to its last training update and may guess about recent events.',
          },
        ],
        takeaways: [
          'Match the mode to the job: Chat for drafting/thinking, Search for live facts, Voice for hands-free & speaking practice, Photos for visual problems.',
          'Always click the source links when using AI Web Search for schedules, prices, or regulations.',
          'Start with one reliable assistant and learn its modes well before adding extra tools.',
        ],
        glossary: [
          { term: 'Web grounding / AI Search', plain: 'When an AI checks live web pages before answering and shows you clickable links.' },
          { term: 'Voice mode', plain: 'Talking to an AI out loud and hearing spoken replies instead of typing.' },
          { term: 'Knowledge cutoff', plain: 'The date when an AI’s training data stopped — anything newer requires Web Search.' },
        ],
        furtherReading: lesson(
          'Tool use, search grounding, and model routing',
          'Modern assistants orchestrate specialized tools — web search, code execution, vision encoders, and speech-to-speech pipelines — around a core LLM. Grounding answers via live retrieval mitigates knowledge-cutoff drift, while routing simple vs. reasoning tasks balances latency and inference cost.',
          'A research assistant invokes web search for current pricing, executes Python to verify compound-interest arithmetic, and cites the retrieved URLs in its final synthesis.',
        ),
      },
      {
        title: 'When should a person check the result?',
        concept:
          'Even the most helpful AI can quietly invent a date, misquote a source, or sound 100% certain about a wrong fact — a quirk known as a hallucination. Good AI users pair speed with two simple habits: verify important details against the original source, and never paste private or sensitive data into a public chat.',
        example:
          'You ask an assistant to shorten “Picnic on Sunday at noon”. Its draft says “See you Saturday at noon!” It kept the cheerful tone and time, but silently changed the day. Always compare names, dates, prices, and promises against your original notes before hitting Send.',
        story: {
          heading: 'An everyday analogy: a brilliant intern on their first week',
          body: 'Imagine a fast, enthusiastic helper who drafts emails and summaries in five seconds — but occasionally guesses a phone number instead of admitting they do not know it. You would still love having them on your team, as long as you never let them send a contract, medical letter, or family invitation without your 20-second check.',
        },
        howItWorks: [
          'Low-stakes tasks (brainstorming dinner ideas, practising a language, outlining a birthday speech): a quick glance is enough.',
          'Medium-stakes tasks (emails to clients, travel schedules, school study guides): always verify every date, name, number, and link against the original source.',
          'High-stakes tasks (medical symptoms, legal contracts, tax or financial decisions): treat AI only as a tool to prepare questions for a qualified human professional.',
          'Privacy first: remove full names, ID/passport numbers, bank details, passwords, and private medical files before pasting text into an AI chat.',
        ],
        labId: 'fact-privacy',
        shortId: 'temporary-chat',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Prepare clear questions before a doctor’s appointment without sharing private IDs.',
            prompt:
              'My doctor recommended a routine blood test for vitamin D and iron. Give me 5 clear questions I can ask at my next appointment to understand what the results mean. Do not give medical advice.',
            whyItWorks:
              'You keep personal records private and use AI to walk into a real consultation better prepared.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Summarise a long policy document safely by replacing client names first.',
            prompt:
              'Read the excerpt below and list only the deadlines and required approvals that are explicitly written in the text. If a detail is not mentioned, write “Not stated”: [paste anonymised text]',
            whyItWorks:
              'Telling the model to write “Not stated” removes pressure to guess and makes verification effortless.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Fact-check an AI explanation against your class notes.',
            prompt:
              'Compare my class notes below with this short summary and point out any dates, definitions, or formulas that do not match my notes: [paste notes]',
            whyItWorks:
              'Anchoring AI to your trusted study material stops invented facts from sneaking into exam prep.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Draft a polite refund policy response while keeping final numbers human-checked.',
            prompt:
              'Draft a calm, helpful reply explaining our 14-day return window for unopened items. Leave [ORDER NUMBER] and [REFUND AMOUNT] as blanks for me to fill in myself.',
            whyItWorks:
              'Placeholders stop the AI from making up order numbers or promising discounts you never approved.',
          },
        ],
        myths: [
          {
            myth: '“If an AI sounds confident and includes a link or citation, it must be true.”',
            reality:
              'AI models can invent realistic-looking book titles, web links, and statistics. Always click links and verify key facts directly.',
          },
          {
            myth: '“Whatever I type into a free AI chat disappears immediately.”',
            reality:
              'Depending on your privacy settings, chats may be stored or reviewed to improve models. Treat public chats like a postcard, not a locked safe.',
          },
        ],
        safetyTip:
          'Golden Privacy Rule: Before pasting any document into AI, replace real names with “Client A” and strip out addresses, ID numbers, passwords, bank accounts, and confidential company figures. Check your tool’s Settings → Data Controls to turn off model training if you prefer extra privacy.',
        takeaways: [
          'Confident wording does not guarantee accuracy — always verify names, dates, numbers, and quotes.',
          'Tell the AI it is allowed to say “I don’t know” or “Not mentioned in the text”.',
          'Never paste passwords, IDs, financial details, or private medical records into an AI chat.',
        ],
        glossary: [
          {
            term: 'Hallucination',
            plain: 'When an AI confidently generates a fact, quote, or link that sounds plausible but is completely made up.',
          },
          {
            term: 'Human-in-the-loop',
            plain: 'Keeping a real person responsible for checking and approving important AI outputs before action is taken.',
          },
          {
            term: 'Redaction',
            plain: 'Removing or replacing personal details (like names or account numbers) before sharing text with a tool.',
          },
        ],
        furtherReading: lesson(
          'Build a human review loop',
          'Set different thresholds when false positives and false negatives carry different costs. Track failure patterns after rollout and define when a person can override the model. Review errors by relevant segment because average performance can hide uneven quality.',
          'A spam filter routes low-confidence messages to a review queue. The team monitors precision among blocked messages and checks how often legitimate customer emails disappear.',
        ),
      },
      {
        title: 'Privacy, safety & spotting AI scams',
        concept:
          'Using AI safely is not complicated — it comes down to two everyday habits. First, control what you share and check your privacy settings. Second, recognise that scammers now use AI too, creating spotless phishing emails, fake celebrity videos (deepfakes), and cloned voices that sound just like someone you love.',
        example:
          'A grandparent receives a panicked phone call that sounds exactly like their grandson asking for an urgent money transfer. Because the family agreed on a simple rule — “hang up and call back on the real saved number” — they check first, discover the grandson is safe at home, and stop the scam in 30 seconds.',
        story: {
          heading: 'An everyday analogy: locking your front door without staying trapped indoors',
          body: 'Knowing how to lock your front door and check who is knocking does not make you afraid of the neighbourhood — it gives you peace of mind. Three 10-second AI safety habits let anyone of any age use modern tools confidently while staying protected from scams.',
        },
        howItWorks: [
          'Check Data Controls once: In your AI app’s Settings → Data Controls, you can turn off “Improve the model for everyone” and use Temporary Chat for sensitive one-off questions.',
          'Review active devices: Periodically check Settings → Security → Active sessions and log out any device you do not recognise.',
          'Spot AI phishing & deepfakes: Scammers no longer make obvious spelling mistakes. Watch for artificial urgency (“Act in 10 minutes!”), requests for gift cards/wire transfers, or investment videos promising guaranteed returns.',
          'Use the “Hang Up & Verify” rule: If a call, voice note, or message from a bank or relative asks for money or a security code, stop, hang up, and contact them directly on a number you already trust.',
        ],
        labId: 'scam-radar',
        shortId: 'active-devices',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Ask AI to help spot red flags in a suspicious text or email (after removing your personal details).',
            prompt:
              'I received this unexpected text claiming my parcel is held at customs and asking for a €2 fee via a short link. List the top warning signs of a phishing scam here and tell me the safest way to verify a real delivery.',
            whyItWorks:
              'You can use AI as a second pair of eyes against scams without clicking the suspicious link or sharing personal info.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Double-check a strange urgent transfer request before acting on it.',
            prompt:
              'Create a simple 4-step verification checklist my small team can use whenever someone receives an urgent email or voice message asking to change a supplier’s bank account details.',
            whyItWorks:
              'Clear team rules stop AI-powered CEO/supplier impersonation scams before money ever leaves.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Check whether a viral video or social media quote is trustworthy.',
            prompt:
              'Give me a 30-second media-literacy checklist to evaluate a viral video clip on social media that might be AI-generated or taken out of context.',
            whyItWorks:
              'Teaches practical critical thinking for teens and adults alike in an era of realistic synthetic media.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Write a short, reassuring privacy note explaining how your business handles customer data responsibly.',
            prompt:
              'Draft a clear, plain-English 4-bullet internal guideline for my shop’s staff on what customer details must never be pasted into public AI chat tools.',
            whyItWorks:
              'Protects your customers’ trust and keeps everyday AI use clean and compliant.',
          },
        ],
        myths: [
          {
            myth: '“You can always tell a scam email by bad spelling and broken grammar.”',
            reality:
              'AI lets scammers write polite, flawless messages in any language. Judge messages by urgency, unusual links, and payment requests — not spelling.',
          },
          {
            myth: '“If a voice on the phone sounds like my relative, it must be them.”',
            reality:
              'Just a few seconds of audio from a public social video can clone a voice convincingly. Always hang up and call back on their real saved number, or agree on a family safe word.',
          },
        ],
        safetyTip:
          '3-Minute Family Safety Setup: Agree on a silly, memorable “family safe word” for emergencies, turn off model training in your AI app’s Data Controls if you prefer extra privacy, and never share one-time bank SMS codes with anyone — ever.',
        takeaways: [
          'Use Settings → Data Controls and Temporary Chat to stay in charge of your own data.',
          'Flawless grammar and familiar voices are no longer proof of identity — watch for urgency and money/code requests.',
          'When in doubt: pause, hang up, and verify independently through a trusted number or official website.',
        ],
        glossary: [
          { term: 'Deepfake', plain: 'A realistic-looking fake video, photo, or audio clip created or altered by AI.' },
          { term: 'Voice cloning', plain: 'AI software that mimics a real person’s voice from a short audio sample.' },
          { term: 'Temporary chat', plain: 'A private one-off chat mode that does not appear in your history or create saved memories.' },
        ],
        furtherReading: lesson(
          'Data retention, zero-data-retention APIs, and social-engineering vectors',
          'Consumer chat plans and enterprise/API tiers carry distinct retention, training opt-out, and compliance guarantees (such as Zero Data Retention agreements). Meanwhile, generative voice and text lower the marginal cost of targeted spear-phishing, shifting defense from surface-level grammar heuristics toward out-of-band verification.',
          'An organization routes internal customer-support drafting through a zero-data-retention API endpoint and enforces out-of-band callback verification for all vendor payment changes.',
        ),
      },
    ],
    questions: [
      q(
        'Which task uses patterns learned from examples?',
        ['Setting a timer for five minutes', 'Recognising the words you dictate', 'Ringing a bell at noon'],
        1,
        'People pronounce the same word in different ways. Examples of speech help the system recognise it.',
      ),
      q(
        'In a chat with an AI assistant, which part is the prompt?',
        ['The reply you receive', 'The Send button', 'The request you type'],
        2,
        'A prompt is the message you give the assistant to guide its response.',
      ),
      q(
        'You want the invitation to mention Sunday at noon. What would help?',
        ['Put the day and time in your request', 'Ask for a longer invitation', 'Let the assistant choose the date'],
        0,
        'Including the actual details gives the assistant information to work with.',
      ),
      q(
        'How could you check whether a mail filter learned a useful pattern?',
        ['Count how many messages it has seen', 'Test it on new messages with known answers', 'Show it only its easiest examples'],
        1,
        'Fresh examples let you compare its predictions with answers it did not see during training.',
      ),
      q(
        'An assistant changes Sunday to Saturday in your invitation. What should you do?',
        ['Send it because the sentence reads well', 'Delete the time too', 'Check the original and correct the day'],
        2,
        'Compare important details against the source before using the reply.',
      ),
    ],
    furtherQuestions: [
      q(
        'Which approach learns from tickets labeled urgent or routine?',
        ['A fixed keyword rule', 'Supervised classification', 'Random assignment'],
        1,
        'Supervised learning uses labeled examples to predict labels for new tickets.',
      ),
      q(
        'Which feature leaks information into a pre-settlement fraud prediction?',
        ['Order amount', 'Account age at checkout', 'A later chargeback outcome'],
        2,
        'The chargeback has yet to occur at prediction time, so using it as a feature leaks the future.',
      ),
      q(
        'Which set should estimate generalization after model selection?',
        ['Held-out test set', 'Training set', 'The best-performing validation slice'],
        0,
        'The held-out test set stays outside training and model selection.',
      ),
      q(
        'Which metric answers “of emails flagged as spam, how many were truly spam?”',
        ['Recall', 'Precision', 'Latency'],
        1,
        'Precision divides true positives by all predicted positives.',
      ),
      q(
        'What helps manage uncertainty in a high-impact workflow?',
        ['Automatically act on every score', 'Select only favorable examples', 'Route uncertain cases to a reviewer'],
        2,
        'Human escalation lets ambiguous cases receive additional scrutiny.',
      ),
    ],
  },
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering',
    category: 'APPLIED AI',
    description:
      'Turn vague requests into reliable results using a 4-part prompt recipe, photos and files, coaching/role-play, everyday workflows, and reusable templates.',
    minutes: 45,
    color: 'blue',
    pro: false,
    objectives: [
      'Use the 4-part prompt recipe (Goal, Context, Format, Rules) to get clear answers on the first try.',
      'Guide tone and accuracy with quick examples, natural follow-ups, and photo/PDF inputs.',
      'Use AI as a patient tutor, interview coach, or friendly critic — and know when NOT to delegate a task.',
      'Diagnose weak prompts and save clean, reusable recipes for tasks you repeat.',
    ],
    lessons: [
      {
        title: 'Write a clear request (The 4-Part Recipe)',
        concept:
          'You do not need “magic phrases” to get great results from AI. Just like asking a helpful friend or colleague, the clearest requests cover four simple ingredients: your Goal (what you want), Context (who it is for and key facts), Format (length or layout), and Rules (what to include or avoid).',
        example:
          'Instead of typing “Write an email about a broken fridge”, try: “Write a polite, firm email (under 90 words) to my appliance store’s support team. My fridge stopped cooling yesterday and is still under warranty. Ask for the earliest repair appointment and leave [ORDER NUMBER] blank so I can fill it in.”',
        story: {
          heading: 'An everyday analogy: ordering at a haircut vs. saying “make it nice”',
          body: 'If you sit in a hairdresser’s chair and only say “make it nice”, you are leaving every choice to guesswork. If you say “keep it shoulder-length, easy to dry in five minutes, and nothing too short around my face”, you walk out happy almost every time. Good prompting works the exact same way.',
        },
        howItWorks: [
          '1. Goal: Start with a clear action verb — draft, summarise, compare, explain, brainstorm, or translate.',
          '2. Context: Share who it is for, the background, and any real facts (dates, budget, age group, tone).',
          '3. Format: Choose how you want to read it — 3 bullet points, a short email, a table, or under 80 words.',
          '4. Rules: Tell AI how to handle missing facts (“if anything is unclear, ask me first instead of guessing”).',
        ],
        labId: 'prompt-builder',
        shortId: 'custom-instructions',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Plan a relaxed weekend itinerary that fits mobility and budget needs.',
            prompt:
              'Plan a relaxed 2-day weekend in Thessaloniki for two adults who enjoy good food, history, and short walks (no steep hills). Format it as Morning / Afternoon / Evening with an estimated budget per day. Ask if you need our exact dates.',
            whyItWorks:
              'Goal (2-day plan), Context (interests + mobility), Format (time blocks), and Rule (ask before guessing dates).',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Turn messy meeting notes into an actionable summary nobody has to re-read.',
            prompt:
              'Summarise the meeting notes below into three sections: Decisions made, Action items (with owner), and Open questions. Keep each bullet under 15 words. If no owner is named, write “Unassigned”: [paste notes]',
            whyItWorks:
              'Clear sections prevent walls of text, and the “Unassigned” rule prevents invented owners.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Create a focused 30-minute study plan for an upcoming exam.',
            prompt:
              'I have 30 minutes tonight to review photosynthesis for a high-school biology test. Create a 3-step plan: a 5-minute plain-English recap, 5 flashcards (question + answer), and 3 tricky mistakes students often make.',
            whyItWorks:
              'Time limit, level, and exact structure give you a study session you can actually finish.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Write a clear reply to a customer asking for a custom quote.',
            prompt:
              'Write a warm, concise reply (under 80 words) to a customer asking for catering prices for an office lunch. Thank them, list 3 questions we need answered (headcount, date, dietary needs), and do not quote a price yet.',
            whyItWorks:
              'The final rule stops the AI from making up a price that could put your business in an awkward spot.',
          },
        ],
        myths: [
          {
            myth: '“Longer prompts are always better.”',
            reality:
              'Clear beats long. Three specific sentences with real context outperform a rambling paragraph full of buzzwords.',
          },
          {
            myth: '“You have to sound like a programmer or use secret codes.”',
            reality:
              'Plain, everyday English works best. Clear boundaries (“under 100 words”, “do not guess dates”) are the real secret.',
          },
        ],
        takeaways: [
          'Remember G-C-F-R: Goal, Context, Format, and Rules.',
          'Always tell the AI what to do when information is missing (“ask me” or “leave a blank”).',
          'Put your source text clearly at the end so instructions and content never blur together.',
        ],
        glossary: [
          { term: 'Context', plain: 'Background details such as audience, situation, tone, and real facts.' },
          { term: 'Constraint / Rule', plain: 'A clear boundary like word count, tone, or “do not invent dates”.' },
          {
            term: 'Placeholder',
            plain: 'A blank tag like [DATE] or [PRICE] so you fill in sensitive or variable details yourself.',
          },
        ],
        furtherReading: lesson(
          'Write a structured task brief',
          'In production workflows, a prompt acts as a formal task specification. Separate system instructions from untrusted source material with clear delimiters, specify exact output schemas (such as JSON keys), and define explicit null or fallback behavior when source fields are absent.',
          'For extracting structured records from support tickets, require a fixed schema with keys {decision, owner, due_date} and instruct the model to return null for any field not explicitly stated in the ticket.',
        ),
      },
      {
        title: 'Show examples and refine in steps',
        concept:
          'You rarely need to get the perfect answer in a single message. Two simple techniques dramatically improve results: show one short example of the style you want (“show, don’t just tell”), and treat the chat like a back-and-forth conversation where you adjust the draft in 1–2 quick follow-ups.',
        example:
          'If an AI reply sounds stiff or robotic, do not delete the chat and start from scratch. Reply naturally: “Good start, but make it half as long, warmer, and replace any formal words like ‘furthermore’ with everyday language.”',
        story: {
          heading: 'An everyday analogy: showing a photo instead of describing a colour',
          body: 'Trying to describe “warm sage green” in words takes ten minutes and still risks a misunderstanding. Holding up a paint swatch takes two seconds. Pasting one short paragraph you like into the chat acts as a paint swatch for your tone and layout.',
        },
        howItWorks: [
          'Show one example: Paste a past email, note, or sample bullet and say “match this tone and length”.',
          'Include a boundary example when needed: Show what to write if an answer is missing (e.g., “Not mentioned”).',
          'Coach, don’t restart: Use follow-ups like “simpler words”, “give me 3 alternatives”, “focus only on step 2”, or “explain that like I’m 12”.',
          'Ask AI to interview you: End a big request with “Before you answer, ask me 3 short questions to make your reply much better.”',
        ],
        labId: 'followup-coach',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Write a heartfelt thank-you message that actually sounds like you.',
            prompt:
              'Here is how I normally text friends: “Hey! Huge thanks for dropping by with that cake, you totally made my week.” Using that exact casual voice, write a short thank-you text to my neighbour for watering my plants.',
            whyItWorks:
              'One real sentence of your own voice prevents stiff, generic “I wish to extend my deepest gratitude” drafts.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Coach a first draft from dense report language into a crisp executive summary.',
            prompt:
              'Follow-up turn: Keep the same three findings, but cut the length by 40%, turn the second paragraph into a 2-column comparison table, and highlight the single decision we need by Friday.',
            whyItWorks:
              'Iterating on an existing draft lets you keep what already worked while fixing only what feels clunky.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Ask AI to adapt an explanation until it finally clicks.',
            prompt:
              'That explanation still feels too technical. Explain the exact same idea again using a sports or cooking analogy, then ask me one quick question to test if I got it.',
            whyItWorks:
              'Switching analogies is one of the fastest ways for learners of any age to unlock a tough concept.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Turn one product description into consistent listings across your whole shop.',
            prompt:
              'Here is the format I use for my handmade candles: “[Name] — [2-word mood]. Notes: [scents]. Burn time: [hours].” Write a matching listing for our new Lavender & Honey candle (40-hour burn time).',
            whyItWorks:
              'Giving a single fill-in-the-blank pattern guarantees consistent, clean formatting across dozens of items.',
          },
        ],
        myths: [
          {
            myth: '“If the first reply is mediocre, AI cannot do this task.”',
            reality:
              'The first reply is just draft #1. One targeted follow-up (“shorter”, “warmer”, “add a checklist”) usually jumps quality from 5/10 to 9/10.',
          },
          {
            myth: '“You need dozens of examples for AI to learn your style.”',
            reality:
              'Usually 1 to 3 clear examples are plenty — as long as they match what your instructions actually ask for.',
          },
        ],
        takeaways: [
          'One real example of your desired tone or layout beats a paragraph of vague adjectives.',
          'Treat AI as a 2- or 3-turn conversation: draft → adjust → final check.',
          'When unsure what details to provide, ask the AI to ask you 3 clarifying questions first.',
        ],
        glossary: [
          {
            term: 'Few-shot prompting',
            plain: 'Giving the AI 1 to 3 sample input-output examples inside your message so it copies the pattern.',
          },
          {
            term: 'Iteration / Follow-up',
            plain: 'Refining an AI’s answer in the next message instead of starting a brand-new chat.',
          },
          {
            term: 'Tone matching',
            plain: 'Showing a sample of your own writing so the reply sounds natural and human rather than robotic.',
          },
        ],
        furtherReading: lesson(
          'Few-shot examples and edge-case anchoring',
          'A few representative input-output examples anchor both output schema and boundary behavior. Include at least one negative or uncertain example (such as returning null for an absent purchase order on an invoice) and verify that examples never contradict the written instructions.',
          'For invoice extraction, include one complete invoice and one missing a purchase order whose target output explicitly sets purchase_order to null.',
        ),
      },
      {
        title: 'Working with photos, PDFs, and messy files',
        concept:
          'Prompting is not just typing paragraphs from scratch. Modern AI assistants are multimodal — you can snap a photo of a handwritten note, a foreign menu, a plant, or upload a long PDF manual, then tell the assistant exactly what to look for.',
        example:
          'Instead of uploading a 15-page appliance manual and typing “explain this”, ask: “From this PDF manual, tell me only how to clean the filter and what error code E04 means. Quote the exact page number for each answer.”',
        story: {
          heading: 'An everyday analogy: handing someone the paper instead of reading it aloud over the phone',
          body: 'Imagine trying to describe a strange blinking dashboard light or a complex warranty brochure over the phone — it takes ten minutes and still causes confusion. Showing a clear photo or sharing the PDF lets the helper see the exact details in one second.',
        },
        howItWorks: [
          'Capture clearly: Good lighting, flat pages, and readable text make photo answers dramatically more accurate.',
          'Crop out private info first: Before uploading a photo of a letter, bill, or form, crop or cover your name, address, and account numbers.',
          'Give a sharp focus: Tell the AI what you care about (“list only the dates and fees”, “translate dishes that are vegetarian”, “transcribe this handwritten recipe into a clean checklist”).',
          'Ask for page numbers or exact quotes so you can double-check important lines in seconds.',
        ],
        labId: 'multimodal',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Translate a foreign restaurant menu or medication box instructions safely.',
            prompt:
              '[Attach photo of menu] Translate the vegetarian dishes on this menu into plain English, explain any unfamiliar local ingredients in 1 short line, and flag anything likely to contain nuts.',
            whyItWorks:
              'Specific filters (vegetarian + nut check) save you from reading a huge word-for-word translation.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Turn a photo of a messy whiteboard after a team session into clean digital notes.',
            prompt:
              '[Attach whiteboard photo] Transcribe all notes on this whiteboard into two lists: Decisions and Next Steps. If any handwritten word is hard to read, mark it as [UNCLEAR] instead of guessing.',
            whyItWorks:
              'The [UNCLEAR] rule prevents silent misreadings of messy handwriting.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Get step-by-step hints on a homework diagram or worksheet without just copying the answer.',
            prompt:
              '[Attach photo of geometry problem] Do not give me the final answer yet. Look at my first two lines of working and tell me if my setup is right, then give me one gentle hint for the next step.',
            whyItWorks:
              'Showing your own attempt turns AI into a real tutor that builds lasting understanding.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Turn a paper supplier price list or printed flyer into a clean editable table.',
            prompt:
              '[Attach photo of printed price sheet] Extract the item names, unit sizes, and prices into a neat table I can paste into a spreadsheet. Double-check every price and flag any blurry numbers.',
            whyItWorks:
              'Turns 20 minutes of tedious manual typing into a 30-second check.',
          },
        ],
        myths: [
          {
            myth: '“If I upload a PDF, the AI reads every single footnote with 100% accuracy.”',
            reality:
              'Dense tables, tiny footnotes, and blurry scans can still be misread. Always ask for page citations and verify key numbers directly on the original file.',
          },
          {
            myth: '“Uploading photos is only for designers or tech experts.”',
            reality:
              'Photos are actually one of the easiest ways for non-technical beginners to use AI — snapping a picture is faster than typing.',
          },
        ],
        safetyTip:
          'Before uploading any photo or PDF, pause for 3 seconds: crop out barcodes, ID numbers, home addresses, and bank account details, or cover them with a sticky note before taking the picture.',
        takeaways: [
          'Showing a photo or uploading a file often beats typing a long description.',
          'Always tell AI what specific detail to extract — and to mark unclear text as [UNCLEAR].',
          'Crop or cover personal information before uploading documents or screenshots.',
        ],
        glossary: [
          { term: 'Multimodal prompt', plain: 'A request that combines text with images, PDFs, spreadsheets, or audio.' },
          { term: 'OCR (Optical Character Recognition)', plain: 'Reading printed or handwritten words directly out of an image.' },
          { term: 'Document grounding', plain: 'Telling AI to answer strictly from the file you uploaded rather than outside memory.' },
        ],
        furtherReading: lesson(
          'Vision encoders, document chunking, and layout pitfalls',
          'Multimodal models convert images into visual patches alongside text tokens, while long PDFs are often chunked or parsed into text before reasoning. Multi-column layouts, rotated tables, and low-DPI scans can drop numbers silently, so workflows should verify numeric totals and request page/section anchors.',
          'An expense tool parses receipt images into structured line items and runs a deterministic code check confirming that item prices plus tax equal the printed receipt total.',
        ),
      },
      {
        title: 'Use AI as a coach, tutor, or role-play partner',
        concept:
          'Most people only use AI to “write something for me.” One of the highest-value tricks — used by top educators and career coaches — is flipping the role: ask AI to interview you, rehearse a tricky conversation, tutor you step by step, or politely challenge weak spots in your plan.',
        example:
          'Before a job interview or a difficult call with a landlord, tell the assistant: “Play the role of a polite but firm interviewer for a customer-service role. Ask me one question at a time, wait for my answer, then give me 1 strength and 1 specific tip before asking the next question.”',
        story: {
          heading: 'An everyday analogy: a patient rehearsal partner who never gets tired',
          body: 'Practising a speech, a new language, or a tough conversation in front of friends can feel awkward — and friends are often too polite to point out weak spots. An AI role-play partner lets you rehearse five times in private, experiment freely, and walk into the real moment calm and prepared.',
        },
        howItWorks: [
          'Flip the direction: Tell AI “Ask me one question at a time and wait for my reply” so it coaches instead of lecturing.',
          'Set the exact persona and tone: “Be a patient beginner-friendly tutor”, “Be a sceptical customer”, or “Be a warm native speaker”.',
          'Fight “yes-man” flattery: AI naturally tries to be agreeable. Explicitly say “Be honest — point out 3 weak spots or blind spots in my idea.”',
          'Ask for a short scorecard at the end: 2 things you did well and 1 concrete habit to practise next.',
        ],
        labId: 'roleplay-coach',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Practise a polite, confident conversation before negotiating a bill or rent renewal.',
            prompt:
              'Role-play with me: you are an internet provider’s retention agent, and I want to ask for a fairer monthly rate after 4 loyal years. Start the call, keep replies short, and after 4 turns tell me how I could sound calmer and clearer.',
            whyItWorks:
              'Rehearsing two minutes ahead of time removes nerves and prepares you for standard pushback.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Stress-test a presentation or proposal before sharing it with your manager.',
            prompt:
              'Act as a thoughtful, sceptical project manager reviewing my 1-paragraph proposal below. Do not flatter me — ask the 3 toughest realistic questions my team is likely to raise in the meeting: [paste proposal]',
            whyItWorks:
              'Explicitly asking not to flatter overcomes AI’s tendency to simply praise whatever you write.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Learn deeply through guided discovery instead of getting handed spoilers.',
            prompt:
              'Be my Socratic tutor for basic personal budgeting. Ask me one simple scenario question at a time, wait for my answer, praise what makes sense, and guide me with hints when I get stuck.',
            whyItWorks:
              'Active participation helps learners of any age remember far more than passively reading notes.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Test a new offer or website headline from the eyes of a hesitant first-time buyer.',
            prompt:
              'Pretend you are a busy local parent seeing my flyer for weekend kids’ pottery classes for the first time. Tell me honestly: what is confusing, what makes you hesitate, and what detail is missing?',
            whyItWorks:
              'Simulating a realistic customer catches missing details (like parking, age range, or price) before you print 500 flyers.',
          },
        ],
        myths: [
          {
            myth: '“If an AI says ‘Great idea!’, that proves my plan is solid.”',
            reality:
              'Assistants are trained to be polite and encouraging (sometimes overly agreeable, called sycophancy). Ask specifically for blind spots and counter-arguments to get genuine feedback.',
          },
          {
            myth: '“Using AI to study means cheating.”',
            reality:
              'Using AI to copy homework hurts learning — but using AI as a one-question-at-a-time tutor, quizzer, or language partner accelerates genuine skill-building.',
          },
        ],
        takeaways: [
          'Ask AI to interview or quiz you “one question at a time” instead of dumping walls of text.',
          'Counter AI flattery by asking for honest blind spots or a “friendly devil’s advocate” review.',
          'Role-play is a safe, private rehearsal space for interviews, languages, and tricky conversations.',
        ],
        glossary: [
          { term: 'Role-play / Persona', plain: 'Asking AI to adopt a specific viewpoint (like an interviewer, tutor, or first-time customer).' },
          { term: 'Socratic tutoring', plain: 'Teaching by asking guiding questions rather than immediately handing over the final answer.' },
          { term: 'Sycophancy', plain: 'An AI habit of agreeing too eagerly or flattering the user unless asked for honest critique.' },
        ],
        furtherReading: lesson(
          'Persona conditioning and preventing sycophancy',
          'Prompting an LLM to adopt a rubric-driven critic persona significantly improves defect detection compared to open-ended “review this” prompts. To reduce sycophancy, separate generation from critique (use a fresh chat without revealing which option is yours) and anchor feedback to explicit evaluation criteria.',
          'Instead of asking “Is my landing page copy good?”, paste two anonymised versions into a fresh chat and ask the model to rank them against clarity, specificity, and trust signals.',
        ),
      },
      {
        title: 'Everyday workflows & knowing when NOT to use AI',
        concept:
          'True AI fluency is not using AI for everything — it is smart delegation. AI shines on messy, multi-step jobs (sorting notes into tables, turning meal plans into shopping lists, drafting checklists), while tiny tasks, high-stakes judgements, or deeply personal messages are better kept 100% human.',
        example:
          'Turning a week of family meal ideas into a grocery list grouped by supermarket aisle saves 15 minutes of tedious sorting. Writing a heartfelt condolence card to a grieving friend takes 3 minutes from your own heart and means far more when every word is genuinely yours.',
        story: {
          heading: 'An everyday analogy: loading a dishwasher vs. rinsing one coffee mug',
          body: 'You would not run a full dishwasher cycle for a single teaspoon — rinsing it by hand takes five seconds. Yet after cooking dinner for six people, the dishwasher saves half an hour. Treat AI the same way: delegate the multi-step clutter, and do quick or heartfelt moments yourself.',
        },
        howItWorks: [
          'Great to delegate to AI: Turning messy notes into clean tables, checklists, comparisons, first drafts, translations, and schedules.',
          'Great for AI + Human teamwork: Important emails, travel plans, study guides, and customer replies (AI drafts the structure; you check facts and add warmth).',
          'Keep 100% human: Deeply personal notes (apologies, condolences, love letters), quick 1-line replies faster to type yourself, and final medical/legal/financial decisions.',
          'Always think in repeatable steps: Input (messy info) → Prompt (clear layout) → Human 30-second check → Done!',
        ],
        labId: 'delegate-check',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Turn a messy list of 5 family dinners into an organised supermarket checklist.',
            prompt:
              'Here are 5 dinners we want to cook this week: [list meals]. Build a combined shopping list grouped by supermarket section (Produce, Dairy, Pantry, Bakery) and skip staples we already have: olive oil, salt, rice, and pasta.',
            whyItWorks:
              'Sorting and deduplicating ingredients across five meals is a classic tedious chore AI handles cleanly in seconds.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Compare 3 vendor quotes side by side in a clean decision table.',
            prompt:
              'Put these three anonymised quotes into a 4-column comparison table (Provider, Total Cost, Delivery Time, Key Catch/Limitation). Highlight any hidden fees or missing details I should ask about: [paste quotes]',
            whyItWorks:
              'Turning three dense emails into one side-by-side table makes decisions faster and fairer.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Convert a syllabus into a calm weekly study calendar before exam month.',
            prompt:
              'I have an exam in 3 weeks covering these 6 chapters: [list chapters]. I can study 45 minutes on weekdays and 1 hour on Saturday (Sunday off). Build a realistic day-by-day checklist with built-in review days.',
            whyItWorks:
              'Turns overwhelming exam anxiety into small, doable daily checkboxes.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Turn frequently asked customer messages into a quick-reply FAQ sheet.',
            prompt:
              'Here are 10 common questions customers send us on Instagram/WhatsApp: [paste questions]. Group them into 5 FAQ themes and draft a warm, 2-sentence answer for each that I can edit and save.',
            whyItWorks:
              'Builds a reusable asset once that saves hours of repetitive typing every week.',
          },
        ],
        myths: [
          {
            myth: '“Using AI for every single message saves time.”',
            reality:
              'Opening an app, explaining context, and checking output for a simple 1-sentence text often takes longer than just typing it yourself.',
          },
          {
            myth: '“AI workflows require complicated automation software.”',
            reality:
              'A simple repeatable habit — paste messy notes → run your favourite table/checklist prompt → quick check — is already a powerful everyday workflow.',
          },
        ],
        takeaways: [
          'Delegate messy, multi-step sorting (tables, checklists, summaries, comparisons) where AI saves real time.',
          'Keep tiny tasks, deeply personal messages, and high-stakes professional judgements human-led.',
          'Ask for structured layouts like tables and checklists — they are far faster to scan and verify than long paragraphs.',
        ],
        glossary: [
          { term: 'Delegation', plain: 'Deciding smartly which parts of a task to hand to AI and which parts belong to a human.' },
          { term: 'Workflow', plain: 'A repeatable step-by-step routine (Input → AI helper → Human check → Final use).' },
          { term: 'Structured output', plain: 'Asking AI for a clean table, numbered checklist, or grouped list instead of a wall of text.' },
        ],
        furtherReading: lesson(
          'Task decomposition, ROI of automation, and failure-cost triage',
          'Effective AI delegation weighs time saved against verification overhead and error severity. High-volume, low-blast-radius tasks with easy visual verification (tables, extraction, first-draft outlines) yield immediate ROI, while tasks requiring silent precision or emotional authenticity remain better human-authored.',
          'A team measures total cycle time (prompting + human verification) and discovers AI saves 65% on weekly status tables, yet adds net time on short one-line Slack replies.',
        ),
      },
      {
        title: 'Fix weak prompts and build reusable recipes',
        concept:
          'When an AI gives a bland, overly long, or slightly off-target reply, there is almost always one missing ingredient. Learning to diagnose weak prompts — and saving the ones that work into your own reusable “prompt recipes” — turns AI from a novelty into a dependable everyday habit.',
        example:
          'Compare “Make me a workout plan” (too vague — ignores age, joints, time, and equipment) with “Create a gentle 20-minute home stretching and light strength routine for a 60-year-old beginner with sensitive knees, no equipment needed, 3 days a week, with safety reminders.”',
        story: {
          heading: 'An everyday analogy: keeping a favourite recipe card',
          body: 'Once you adjust a pasta sauce until your whole family loves it, you write it down on a card so you do not have to guess the spices next month. Keeping 4 or 5 favourite prompt templates in your phone’s Notes app saves hours every month.',
        },
        howItWorks: [
          'Too generic? Add who it is for and one concrete detail (age, goal, budget, or situation).',
          'Too long or wordy? Set an explicit limit (“under 100 words”, “5 bullets max”, “plain Grade-6 English”).',
          'Making things up? Paste the source text directly and add “stick strictly to the text below; write Not stated if missing”.',
          'Save what works: Copy successful prompts into a simple Notes folder, replacing specific details with [BRACKETS] so you can reuse them anytime.',
        ],
        labId: 'prompt-doctor',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Keep a reusable “Plain-English Translator” prompt for letters, bills, or manuals.',
            prompt:
              'Translate this confusing letter into plain, everyday English. Give me: (1) What it is about in 1 sentence, (2) Any deadline or action I need to take, and (3) Any questions I should ask before signing or paying: [paste anonymised text]',
            whyItWorks:
              'A lifesaver for utility notices, warranty terms, or school letters — reusable all year round.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Keep a reusable “Before-You-Send Proofreader” prompt.',
            prompt:
              'Review my draft email below for clarity, warmth, and missing details. Keep my voice intact — do not rewrite everything from scratch. Return (1) a lightly polished version and (2) up to 3 quick suggestions: [paste draft]',
            whyItWorks:
              'Telling AI not to rewrite from scratch preserves your authenticity while catching awkward phrasing.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Keep a reusable “Active Recall Coach” prompt for any subject.',
            prompt:
              'Quiz me on [TOPIC] one question at a time (do not show all questions at once). Wait for my answer, tell me what I got right or missed, and adjust the next question to my level.',
            whyItWorks:
              'One-at-a-time quizzing prevents passive reading and works for languages, history, driving tests, or coding.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Keep a reusable “Weekly Social & Customer Update” template.',
            prompt:
              'Turn this week’s news ([EVENT / OFFER]) into: (1) one short Instagram caption with a clear call to action, (2) one friendly 3-line WhatsApp/SMS update for regulars. Avoid hype words like “revolutionary” or “game-changer”.',
            whyItWorks:
              'Banning cliché buzzwords immediately makes small-business posts sound genuine and trustworthy.',
          },
        ],
        myths: [
          {
            myth: '“You should reuse the exact same prompt once and never test it again.”',
            reality:
              'Try your favourite prompt on 2 or 3 real situations — including a tricky one — so you know it holds up before relying on it.',
          },
          {
            myth: '“Prompt engineering is only for software teams.”',
            reality:
              'Anyone who saves 3–5 clear, repeatable templates for emails, studying, or planning is already doing practical prompt engineering.',
          },
        ],
        safetyTip:
          'When saving reusable prompts in your Notes app, always use placeholders like [NAME], [DATE], or [AMOUNT] instead of real personal information — that way your templates stay clean, reusable, and privacy-safe.',
        takeaways: [
          'Every weak AI reply points to a quick fix: add context, limit length, or restrict guessing.',
          'Ban cliché buzzwords if replies sound overly promotional or robotic.',
          'Save your top 3–5 prompts with [BRACKET] placeholders as a personal AI toolkit.',
        ],
        glossary: [
          {
            term: 'Prompt template',
            plain: 'A reusable prompt with blank [PLACEHOLDERS] that you fill in whenever the same task comes up.',
          },
          {
            term: 'Evaluation / Checkup',
            plain: 'Testing a prompt on a few real examples (easy and tricky) to make sure changes actually improved it.',
          },
          {
            term: 'Negative constraint',
            plain: 'Telling the AI what NOT to do — such as “do not invent dates” or “avoid buzzwords”.',
          },
        ],
        furtherReading: lesson(
          'Evaluate and iterate systematically',
          'For repeatable team workflows, maintain a fixed evaluation set covering both common cases and known edge cases. Score correctness, completeness, and format separately, and compare prompt revisions against the same rubric to catch regressions before replacing your baseline.',
          'Score 20 meeting summaries for unsupported claims and missing decisions. A prompt change that improves JSON structure can still regress on factual grounding if you do not test both dimensions.',
        ),
      },
    ],
    questions: [
      q(
        'Which 4 ingredients make up a clear everyday prompt?',
        ['Goal, Context, Format, and Rules', 'Complex jargon, long paragraphs, emojis, and code', 'Only a single word so the AI can guess'],
        0,
        'Stating your Goal, Context, Format, and Rules removes guesswork and gives useful answers on the first try.',
      ),
      q(
        'What is the safest instruction to include when details might be missing from your notes?',
        ['Ask the AI to invent a realistic date', 'Tell it to write “Not stated” or ask you before guessing', 'Ask it to make the reply twice as long'],
        1,
        'Giving the AI explicit permission to flag missing details reduces made-up facts and makes checking easy.',
      ),
      q(
        'What is the fastest way to make an AI match your personal writing voice?',
        ['Repeat the word “nice” three times', 'Show one short sample of how you actually write', 'Start a brand-new account'],
        1,
        'Showing a concrete example (“show, don’t just tell”) anchors tone and length far better than vague adjectives.',
      ),
      q(
        'The AI’s first draft is helpful, but too long and formal. What should you do next?',
        ['Give up because AI cannot write simply', 'Reply with a quick follow-up asking for half the length and everyday words', 'Paste the exact same prompt again without changes'],
        1,
        'Treating chat as a 2-step conversation lets you keep the good ideas while adjusting tone and length in seconds.',
      ),
      q(
        'Why should you test a reusable prompt on a few different real cases before relying on it?',
        ['To check it works on both routine and tricky situations', 'Because prompts stop working after one use', 'Only to increase the word count'],
        0,
        'Trying a prompt on common and tricky examples reveals blind spots before you depend on it regularly.',
      ),
    ],
    furtherQuestions: [
      q(
        'Which instruction best handles missing source fields in structured extraction?',
        ['Make a likely guess', 'Always fill every field with prose', 'Return null for absent fields'],
        2,
        'An explicit missing-value rule reduces invented values and makes structured output easy to validate.',
      ),
      q(
        'What does a few-shot example most directly clarify?',
        ['The desired mapping from input to output', 'The model’s training corpus size', 'The exact inference cost'],
        0,
        'Examples demonstrate the intended format and edge-case behavior on representative inputs.',
      ),
      q(
        'How should you compare two prompt versions in a production workflow?',
        ['Use whichever sounds more polished', 'Apply the same rubric to the same fixed evaluation cases', 'Use unrelated cases for each version'],
        1,
        'A controlled comparison keeps the evaluation set and rubric consistent so regressions stand out.',
      ),
      q(
        'Which failure can JSON schema validation detect?',
        ['A well-formed but invented date', 'An incomplete training corpus', 'A missing required key'],
        2,
        'Schema checks enforce shape and types, while source checks are still needed for factual grounding.',
      ),
      q(
        'What belongs in a reliable prompt evaluation set?',
        ['Common cases and known boundary cases', 'Only cases solved by both prompts', 'Only the examples already inside the prompt'],
        0,
        'A representative set probes both routine use and known sources of error.',
      ),
    ],
  },
  {
    id: 'ai-agents-building',
    title: 'AI Agents & Building with AI (No Code)',
    category: 'AGENTS & AUTOMATION',
    description:
      'Go beyond single-chat replies: understand AI agents, set up clean project workspaces & memory, design safe no-code automations, and build simple mini-apps in plain English.',
    minutes: 35,
    color: 'mint',
    pro: false,
    objectives: [
      'Explain the difference between a standard chatbot reply and an AI agent that plans steps and uses tools.',
      'Use Context Engineering — Projects, Custom Instructions, and Memory — so AI remembers your standards cleanly.',
      'Design safe Trigger → AI → Human Approval automations without writing a line of code.',
      'Describe, preview, and safely iterate on a small personal web tool (“vibe coding”) using plain English.',
    ],
    lessons: [
      {
        title: 'What is an AI agent? (Chatbots vs. Agents)',
        concept:
          'A regular chatbot waits for your message and replies once. An AI agent takes a goal, breaks it into steps, uses tools (like searching the web, reading a file, or filling a table), checks its own progress, and keeps going until the task is ready for your approval.',
        example:
          'Ask a chatbot “Compare three family hotels in Crete” and it writes a quick guess from memory. Ask an agent with search and table tools and it looks up live listings, extracts distance to the beach, compares cancellation policies, and hands you a structured comparison sheet.',
        story: {
          heading: 'An everyday analogy: asking for directions vs. hiring a travel coordinator',
          body: 'A chatbot is like asking a helpful local for directions on the street — you get one quick answer and you do the rest. An AI agent is like a junior travel coordinator who checks train times, compares two hotels against your budget, flags a missing date, and brings you a clean 1-page shortlist to approve.',
        },
        howItWorks: [
          '1. Goal: You give a clear multi-step outcome (“research, compare, and draft”) instead of a single question.',
          '2. Plan: The agent breaks the job into small steps in order.',
          '3. Tools: It calls real tools — web search, file reader, spreadsheet, or calendar — instead of guessing from memory.',
          '4. Check & Pause: Good agents verify their result and pause for human approval before sending an email, spending money, or deleting anything.',
        ],
        labId: 'agent-loop',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Use an agentic research mode to compare home appliances honestly.',
            prompt:
              'Act as a thorough consumer researcher. Step 1: search current reviews for 3 quiet dishwashers under €600. Step 2: build a comparison table (noise level dB, energy rating, warranty, common complaints). Step 3: list 2 questions I should verify in-store before buying.',
            whyItWorks:
              'Breaking the request into explicit numbered steps turns a vague shopping chat into a structured multi-step workflow.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Prepare a complete client briefing pack from messy notes and public company info.',
            prompt:
              'Step 1: read my attached call notes. Step 2: search for the company’s latest public product launch. Step 3: draft a 1-page pre-meeting brief with 3 talking points and 2 open questions. Do not send anything — stop after showing me the brief.',
            whyItWorks:
              'Combining internal notes + live search + a clear “stop for my review” guardrail makes agentic research safe and fast.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Turn a dense research paper or chapter into a multi-step study guide.',
            prompt:
              'Step 1: summarise the attached chapter into 5 core ideas. Step 2: check which terms are hardest for a beginner and build a mini glossary. Step 3: test me with 3 short questions one at a time.',
            whyItWorks:
              'Sequential steps produce far higher quality than cramming three different tasks into one unordered sentence.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Audit your shop’s seasonal promo plan before launching.',
            prompt:
              'Step 1: read my draft spring promotion below. Step 2: check for missing details a buyer would ask (dates, exclusions, how to book). Step 3: output a revised offer plus a 3-item launch checklist.',
            whyItWorks:
              'Giving the agent a self-check step catches obvious gaps before customers ever see the flyer.',
          },
        ],
        myths: [
          {
            myth: '“AI agents should run 100% unsupervised while you sleep.”',
            reality:
              'Even top engineering teams put human approval checkpoints before irreversible actions (sending emails to clients, paying invoices, or changing live data).',
          },
          {
            myth: '“You need to code in Python to benefit from agentic workflows.”',
            reality:
              'Deep-research modes, workspace projects, and step-by-step prompts already give everyday users 80% of the power of agents without writing code.',
          },
        ],
        safetyTip:
          'Agent Golden Rule: Give agents read-only access first (research, summarise, draft, compare). Always require a human “Approve & Send” click before an agent emails anyone, posts publicly, or touches money.',
        takeaways: [
          'Chatbots reply once; agents plan steps, call tools, check outputs, and iterate.',
          'You can trigger agent-like rigor in any chat by writing explicit Step 1 → Step 2 → Step 3 plans.',
          'Keep irreversible actions (sending, paying, deleting) behind a human approval checkpoint.',
        ],
        glossary: [
          { term: 'AI Agent', plain: 'An AI system that can plan multi-step work, use external tools, and check results toward a goal.' },
          { term: 'Tool use', plain: 'When an AI reaches out to search the web, read files, run calculations, or check a calendar.' },
          { term: 'Human approval gate', plain: 'A deliberate pause where a real person reviews and approves an agent’s draft before action is taken.' },
        ],
        furtherReading: lesson(
          'ReAct loops, tool calling, and bounded autonomy',
          'Production agents operate in an observe–plan–act loop (such as ReAct), invoking typed tool schemas (including Model Context Protocol / MCP servers) and inspecting returned observations. Bounding tool permissions, step budgets, and confirmation hooks for side-effecting calls prevents runaway loops and prompt-injection damage.',
          'A customer-ops agent has read-only access to order lookup tools and can draft refund tickets, while actual payment reversals require a signed human approval step.',
        ),
      },
      {
        title: 'Context engineering: Projects, instructions & memory',
        concept:
          'The secret of power users is not memorising clever prompts — it is Context Engineering: organizing your standing instructions, reference notes, and memory settings once inside dedicated Projects so every new chat already knows your goals, voice, and rules.',
        example:
          'Instead of re-typing “I run a small bakery, keep posts warm and under 60 words, never use hype” twenty times a month, save that 4-line brief inside a “Bakery Marketing” Project along with your seasonal menu PDF.',
        story: {
          heading: 'An everyday analogy: a clean kitchen prep station (mise en place)',
          body: 'Professional chefs do not hunt for salt, knives, and olive oil mid-recipe — they keep each station stocked with the exact ingredients for that dish. Dedicated AI Projects and Custom Instructions work the same way: your tools and reference files sit ready before you type a single word.',
        },
        howItWorks: [
          'Layer 1 — Custom Instructions: Your global personal preferences (plain language, short answers, “ask before guessing”).',
          'Layer 2 — Project / Workspace Files: Specific notes, style samples, or PDFs that apply only to one ongoing goal (e.g., “Job Search 2026” or “Home Renovation”).',
          'Layer 3 — Memory Controls: Review and prune saved memories periodically so outdated facts never distort new replies.',
          'Layer 4 — Fresh Task Prompt: Because Layers 1–3 are already set, your actual message can be just 1–2 effortless sentences!',
        ],
        labId: 'context-stack',
        shortId: 'claude-memory',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Set up a “Home & Travel” Project with family preferences saved once.',
            prompt:
              'Project instructions to save once: “We are a family of 4 (two kids aged 8 and 11). We prefer relaxed pacing, vegetarian-friendly spots, and realistic budgets in euros. Always list opening hours to double-check.”',
            whyItWorks:
              'Every future weekend trip or holiday chat starts personalised automatically — zero repetition.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Create a clean “Weekly Reporting” Project with your team’s exact format.',
            prompt:
              'Project instructions to save once: “Turn my rough Friday bullet notes into a 3-section update: Wins, Next Week, Blockers. Max 120 words total. Never invent metrics or owners — mark missing owners as [TBD].”',
            whyItWorks:
              'Friday updates drop from 25 minutes to 2 minutes with 100% consistent formatting.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Keep one dedicated Project per school subject or certification exam.',
            prompt:
              'Project instructions to save once: “This workspace is for my Intermediate Spanish exam. Always explain grammar in plain English, give 2 everyday examples, and finish with 1 short practice sentence for me to translate.”',
            whyItWorks:
              'Separating subjects keeps notes, vocabulary level, and practice style laser-focused.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Store your real brand voice, pricing policies, and FAQs in one Project.',
            prompt:
              'Project instructions to save once: “You help draft replies for our local bike shop. Tone: warm, neighbourly, concise. Reference only the attached price sheet. If a customer asks for a custom repair quote, ask for a photo first.”',
            whyItWorks:
              'Grounded reference files eliminate generic marketing fluff and prevent accidental pricing mistakes.',
          },
        ],
        myths: [
          {
            myth: '“Dump every file you own into one giant Project so the AI knows everything.”',
            reality:
              'Irrelevant files add noise and confuse answers. Small, curated Projects (1 topic = 1 Project with 2–5 key notes) perform dramatically better.',
          },
          {
            myth: '“Once Memory is turned on, you never need to check it again.”',
            reality:
              'Memory can hold onto temporary topics (like a one-off gift search). A 30-second monthly tidy-up keeps your assistant sharp and accurate.',
          },
        ],
        takeaways: [
          'Context engineering beats repeating long prompts from scratch every day.',
          'Keep global habits in Custom Instructions and topic-specific files in dedicated Projects.',
          'Audit your assistant’s saved Memory monthly and remove stale or private items.',
        ],
        glossary: [
          { term: 'Context engineering', plain: 'Designing the right mix of standing instructions, reference files, and chat history so AI stays accurate.' },
          { term: 'Project / Workspace', plain: 'A dedicated folder inside ChatGPT or Claude that shares custom instructions and files across related chats.' },
          { term: 'Custom instructions', plain: 'Saved default preferences that shape how your assistant writes and answers automatically.' },
        ],
        furtherReading: lesson(
          'Context hierarchy, retrieval hygiene, and instruction precedence',
          'Effective context engineering manages the finite attention budget across system instructions, retrieved documents, memory snippets, and recent turns. Conflicting instructions or stale memory entries degrade grounding, so production systems version prompt templates, enforce recency/relevance filters on retrieval, and keep system rules concise.',
          'An internal support workspace separates immutable policy rules (system layer) from per-ticket customer history (runtime context) and expires stale memory entries after 30 days.',
        ),
      },
      {
        title: 'No-code automations: Trigger → AI → Human approval',
        concept:
          'Modern no-code tools (like Zapier, Make, n8n, or built-in workspace automations) let non-programmers connect everyday apps to AI using a simple 3-block chain: a Trigger starts the flow, AI sorts or drafts the heavy lifting, and a Human checks and approves the final step.',
        example:
          'When a new customer inquiry arrives in a web form (Trigger), AI categorises the topic and drafts a warm reply from your FAQ sheet (AI step), then saves it in your Gmail Drafts folder (Human approval) so you simply glance and click Send.',
        story: {
          heading: 'An everyday analogy: a smart mailroom assistant',
          body: 'Imagine arriving at your desk each morning to find incoming letters already sorted into tidy piles with sticky-note summaries and neat draft replies clipped to each one — nothing mailed out until you sign it. That is what a safe human-in-the-loop automation feels like.',
        },
        howItWorks: [
          'Block 1 — Trigger (When does it start?): A new form submission, a calendar reminder every Monday at 8 AM, or a new row in a spreadsheet.',
          'Block 2 — AI Transform (What is the messy chore?): Summarise, tag category, extract dates, translate, or write a first draft using strict rules.',
          'Block 3 — Safe Destination (Where does it land?): Save to a Drafts folder, a Notion/Docs note, or send a private summary to YOU — not straight to customers!',
          'Test on 5 real examples first (including a weird or incomplete one) before turning the automation on.',
        ],
        labId: 'automation-flow',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Receive a calm Sunday-evening family schedule digest from your shared calendar.',
            prompt:
              'Automation AI step prompt: “Read next week’s calendar events below. Write a friendly 6-line Sunday evening summary highlighting school pickups, appointments, and any days with back-to-back clashes.”',
            whyItWorks:
              'Read-only personal summaries have zero downside risk and immediately cut weekly household stress.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Auto-save clean draft replies for routine inbound requests without auto-sending.',
            prompt:
              'Automation AI step prompt: “Classify this inquiry as Billing, Scheduling, or General. Draft a polite 60-word reply using only our attached FAQ. Save as a draft — if the question is outside the FAQ, write NEEDS HUMAN REVIEW.”',
            whyItWorks:
              'Routing to Drafts + an explicit escalation tag gives you speed with zero embarrassment risk.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Turn saved articles or lecture notes into automatic weekly review flashcards.',
            prompt:
              'Automation AI step prompt: “Take the new notes added to my Study folder this week and generate 8 concise Q&A flashcards formatted as Front | Back for my Friday review.”',
            whyItWorks:
              'Automates the boring formatting work so you spend 100% of your study time actually learning.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Turn new customer reviews into a weekly insight digest + polite draft responses.',
            prompt:
              'Automation AI step prompt: “Read this week’s customer reviews. Group praise vs. improvement ideas in 4 bullets, then draft warm 2-sentence thank-you replies for me to review and post.”',
            whyItWorks:
              'Saves an hour every week while keeping your genuine human voice on every public reply.',
          },
        ],
        myths: [
          {
            myth: '“Automation only works if AI sends emails and messages completely automatically.”',
            reality:
              'Draft-only automations (“save to Drafts” or “send summary to me”) deliver 90% of the time savings with nearly zero risk of awkward mistakes.',
          },
          {
            myth: '“Automate everything on day one.”',
            reality:
              'Only automate a task you ALREADY do manually at least once a week with a proven prompt — never automate a broken or unclear process.',
          },
        ],
        safetyTip:
          'Start every new automation in “Draft / Notify Me Only” mode for two weeks. Check 10 outputs in a row before ever letting an automated workflow write to shared sheets or customer channels.',
        takeaways: [
          'Every no-code AI automation follows three blocks: Trigger → AI Transform → Safe Destination.',
          'Save AI outputs to Drafts or private digests so a human stays in control.',
          'Only automate tasks that repeat weekly and already work reliably with a manual prompt.',
        ],
        glossary: [
          { term: 'Trigger', plain: 'The event that starts an automated workflow (like a new form entry or a scheduled time).' },
          { term: 'No-code automation', plain: 'Connecting apps together visually (e.g. Forms → AI → Gmail Drafts) without writing code.' },
          { term: 'Escalation fallback', plain: 'A rule telling the automation to stop and flag a human whenever an input looks unusual or risky.' },
        ],
        furtherReading: lesson(
          'Deterministic orchestration, structured schemas, and dead-letter handling',
          'Reliable agentic pipelines combine deterministic workflow engines (triggers, retries, JSON schema validation, rate limits) with narrow LLM calls for unstructured transformation. Adding confidence thresholds, dead-letter queues for parse failures, and audit logs keeps automated systems debuggable in production.',
          'An intake pipeline validates the LLM’s JSON output against a strict schema; malformed or low-confidence records route to a manual review queue rather than failing silently.',
        ),
      },
      {
        title: 'Vibe coding: Build a mini-tool with AI (Zero coding required)',
        concept:
          'Today anyone — a teacher, parent, small shop owner, or retiree — can describe a small, useful interactive tool in plain English (a family budget calculator, a flashcard quiz, a recipe scaler, or a booking checklist) and watch AI build a working preview you can click, test, and refine together.',
        example:
          'Instead of hunting through ads for a simple recipe converter, tell an AI workspace: “Build a clean one-page Recipe Scaler where I paste ingredients, slide servings from 2 to 12, and check off items while cooking. Keep text large and mobile-friendly.”',
        story: {
          heading: 'An everyday analogy: sketching on a napkin with a friendly carpenter',
          body: 'You do not need to know how to weld hinges or mill timber to explain “I need a narrow shoe bench by the front door that fits six pairs and has a hook for keys.” When you test the first prototype and say “make the top shelf 5 cm taller”, the carpenter adjusts it in minutes. Building small tools with AI works the exact same way.',
        },
        howItWorks: [
          'Step 1 — Describe the 1 job clearly: Who uses it, what they type or click, and what result appears on screen.',
          'Step 2 — Keep version 1 tiny: Ask for 3 core features max (not a giant social network!). Small tools work reliably on the first try.',
          'Step 3 — Click & test like a real user: Try weird inputs (0, empty fields, mobile screen) and tell AI in plain English what broke or felt confusing.',
          'Step 4 — Know the safety boundary: Personal calculators, study quizzes, and local checklists are ideal for vibe coding; apps handling real passwords, payments, or medical/private databases still need a professional developer.',
        ],
        labId: 'vibe-builder',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Build a personal “Holiday Packing & Budget Splitter” page for a family trip.',
            prompt:
              'Build a simple single-page Family Trip Checklist & Cost Splitter. Features: (1) add travellers, (2) log shared expenses and see who owes what, (3) interactive packing checklist saved in my browser. Clean, large readable buttons, no login needed.',
            whyItWorks:
              'Specific 3-feature scope + “saved in my browser, no login” keeps it simple, private, and instantly usable.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Create an interactive Meeting Cost & Agenda Timer for your team.',
            prompt:
              'Build a clean Meeting Agenda Timer where I paste 4 agenda items with minute limits, press Start, and get a calm visual progress bar plus a “Copy meeting summary notes” button at the end.',
            whyItWorks:
              'Solves one concrete daily annoyance with zero backend or security complexity.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Turn your vocabulary or exam facts into a custom interactive flashcard app.',
            prompt:
              'Build a clean interactive Flashcard Trainer for 15 French travel phrases. Include a flip animation, “Got it / Review again” buttons, a score counter, and a toggle to switch English→French or French→English.',
            whyItWorks:
              'Turns static notes into a personalised mini-app you can practise on phone or laptop.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Build a quick interactive “Estimate Calculator” for your local service.',
            prompt:
              'Build a clean Service Estimate Calculator for a house-painting business: sliders for number of rooms, ceiling height, and paint tier, displaying an instant estimated price range with a clear disclaimer “Final quote confirmed after site visit.”',
            whyItWorks:
              'Gives customers instant clarity while protecting your business with a clear estimate disclaimer.',
          },
        ],
        myths: [
          {
            myth: '“You can build a secure banking or e-commerce app in 5 minutes with zero security review.”',
            reality:
              'AI excels at personal tools, prototypes, calculators, and static pages. Anything handling user logins, real payments, or sensitive personal data requires proper engineering and security audits.',
          },
          {
            myth: '“If the first version has a bug, I need to know how to read code to fix it.”',
            reality:
              'Just describe what you clicked and what went wrong in plain English (“When I enter 0 guests, it shows NaN — please show a helpful message instead”).',
          },
        ],
        safetyTip:
          'Safe Building Boundary: Use AI-built mini-apps freely for local calculators, study tools, prototypes, and personal checklists. Never deploy an unreviewed AI app that collects strangers’ passwords, health records, or credit cards.',
        takeaways: [
          'Start tiny: 1 clear job + 3 simple features beats a vague mega-app request every time.',
          'Test edge cases (empty inputs, zero, small screens) and report bugs in plain English.',
          'Keep vibe-coded tools for personal utilities & prototypes — bring in engineering review for auth, payments, or sensitive data.',
        ],
        glossary: [
          { term: 'Vibe coding', plain: 'Building small interactive software tools by describing what you want in plain English and refining through conversation.' },
          { term: 'Prototype', plain: 'A quick working first version you can click and test to see if an idea actually feels useful.' },
          { term: 'Edge case', plain: 'An unusual input (like typing 0, leaving a box blank, or opening on a tiny phone) that reveals hidden bugs.' },
        ],
        furtherReading: lesson(
          'Spec-driven AI coding, automated verification, and security boundaries',
          'Scaling AI-assisted development beyond personal prototypes relies on written specifications, automated unit/E2E tests (such as Vitest and Playwright), strict secret hygiene, and human architectural review. Tests act as an objective feedback loop so iterative AI edits cannot silently break working behavior.',
          'A team writes a short spec plus three automated tests before asking a coding agent to implement a pricing calculator, ensuring zero regressions across decimal and zero-quantity edge cases.',
        ),
      },
    ],
    questions: [
      q(
        'What is the main difference between a standard chatbot reply and an AI agent?',
        ['An agent plans multi-step work, uses tools, and checks progress toward a goal', 'An agent only works without internet access', 'A chatbot always writes computer code'],
        0,
        'Unlike a single Q&A reply, an AI agent breaks a goal into steps, uses tools (like search or files), and verifies outputs.',
      ),
      q(
        'Which action should ALWAYS stay behind a human approval gate when using AI agents?',
        ['Brainstorming dinner ideas', 'Sending client emails, paying invoices, or deleting records', 'Sorting a personal packing list'],
        1,
        'Irreversible actions involving real people, money, or permanent deletion should always pause for human approval.',
      ),
      q(
        'What is the biggest benefit of using a dedicated Project with saved instructions and reference files?',
        ['You never have to check AI facts again', 'Every new chat starts with clean, relevant context without repeating yourself', 'It makes every answer ten pages long'],
        1,
        'Context engineering keeps relevant instructions and files ready while keeping unrelated chats cleanly separated.',
      ),
      q(
        'What is the safest destination for a brand-new no-code email automation?',
        ['Auto-sending straight to every customer immediately', 'Saving replies to your Drafts folder for a quick human glance first', 'Deleting incoming emails after reading'],
        1,
        'Routing automated replies to Drafts delivers almost all the time savings with minimal risk of awkward errors.',
      ),
      q(
        'Which project is the BEST fit for a beginner building a mini-tool with AI (“vibe coding”)?',
        ['A personal recipe scaler, study flashcard app, or trip cost splitter', 'A public banking app storing credit card numbers', 'A hospital patient database'],
        0,
        'Personal calculators, study trainers, and prototypes are safe, fast wins — while apps handling logins, payments, or sensitive records need professional security review.',
      ),
    ],
    furtherQuestions: [
      q(
        'Why do production agent workflows cap tool permissions and step budgets?',
        ['To prevent runaway loops and limit damage from prompt injection', 'To force longer text responses', 'To disable JSON validation'],
        0,
        'Least-privilege tools and bounded step limits contain errors and security risks during autonomous execution.',
      ),
      q(
        'Why can dumping dozens of unrelated files into one Project hurt answer quality?',
        ['Irrelevant context creates noise and weakens grounding on the facts that matter', 'AI models refuse to read more than one sentence', 'Projects disable custom instructions'],
        0,
        'Clean, focused retrieval and curated context keep model attention anchored on relevant facts.',
      ),
      q(
        'What makes a no-code AI pipeline safer when parsing structured outputs?',
        ['Validating output schema and routing low-confidence cases to a review queue', 'Turning off error logs', 'Allowing the model to guess missing required fields'],
        0,
        'Schema checks plus fallback routing prevent silent downstream failures.',
      ),
      q(
        'Why are automated tests valuable in spec-driven AI coding?',
        ['They provide an objective check that iterative edits do not break existing behavior', 'They replace the need for clear user requirements', 'They automatically publish apps to production'],
        0,
        'Automated unit and E2E tests catch regressions immediately as AI refines code.',
      ),
      q(
        'Which layer belongs in global Custom Instructions rather than a single-project prompt?',
        ['Standing preferences like plain language, concise structure, and “ask before guessing”', 'A one-off receipt total from yesterday', 'A colleague’s private password'],
        0,
        'Global instructions hold durable personal preferences, while task-specific facts belong in the active project or prompt.',
      ),
    ],
  },
  ...extraFreeCourses,
  ...extraProCourses,
  {
    id: 'generative-ai',
    title: 'Generative AI for Professionals',
    category: 'APPLIED AI',
    description: 'Apply generative AI to everyday work with grounded answers and reliable review.',
    minutes: 35,
    color: 'peach',
    pro: true,
    objectives: [
      'Use retrieval to ground document-based answers.',
      'Design review and escalation steps.',
      'Measure task success alongside time and cost.',
    ],
    lessons: [
      {
        ...lesson(
          'Map a high-value workflow',
          'Choose a frequent task with clear acceptance criteria. Record the current time, quality, and error rate. Identify inputs that can be safely processed and decisions that need an accountable owner.',
          'An operations team pilots first drafts of weekly updates from approved notes. A person verifies names, figures, and decisions before distribution.',
        ),
        labId: 'pro-workflow-map',
      },
      {
        ...lesson(
          'Ground answers with retrieval',
          'A retrieval workflow finds relevant documents and gives the model those passages as context. Track retrieval quality separately from answer quality. Require a reference for important claims and a clear fallback when sources are incomplete.',
          'An internal handbook assistant cites the policy revision date and asks the user to consult HR when two current policies conflict.',
        ),
        labId: 'pro-rag-grounding',
      },
      {
        ...lesson(
          'Evaluate the pilot',
          'Measure accepted output per task, correction time, latency, and cost. Sample failures by task type. Restrict sensitive inputs and log enough information to investigate recurring errors within the organization’s data rules.',
          'A drafting assistant saves ten minutes on routine requests but adds review time on exceptions. Keep the pilot for routine requests and route exceptions to staff.',
        ),
        labId: 'pro-pilot-eval',
      },
    ],
    questions: [
      q(
        'Which task makes a strong first pilot?',
        ['An irreversible decision with no review', 'A frequent task with clear acceptance criteria', 'A task without any baseline'],
        1,
        'Repeatable tasks with measurable quality provide a clear evaluation target.',
      ),
      q(
        'What should happen when retrieved sources do not answer a policy question?',
        ['Invent a policy', 'Remove all source references', 'Declare insufficient evidence and escalate'],
        2,
        'A grounded assistant surfaces gaps rather than producing unsupported policy.',
      ),
      q(
        'Which measure captures the value of automating drafting?',
        ['Time per accepted draft including review', 'Number of words produced', 'Number of available prompts'],
        0,
        'The total cost of a usable output includes the human review step.',
      ),
      q(
        'What should you check first when the model cannot find a policy clause?',
        ['Increase response length', 'Whether retrieval surfaced the right passage', 'Remove citation requirements'],
        1,
        'Retrieval failure and poor use of retrieved evidence require different fixes.',
      ),
      q(
        'Who owns approval for a customer-facing policy response?',
        ['The text generator', 'The embedding index', 'A designated reviewer or policy owner'],
        2,
        'Assign accountability to a person or team with authority to approve the response.',
      ),
    ],
  },
  {
    id: 'statistics',
    title: 'Statistics and Probability',
    category: 'QUANTITATIVE METHODS',
    description: 'Develop the statistical intuition needed to interpret uncertainty and experiments.',
    minutes: 40,
    color: 'lavender',
    pro: true,
    objectives: [
      'Interpret conditional probability and base rates.',
      'Distinguish sampling uncertainty from bias.',
      'Explain a confidence interval and a p-value.',
    ],
    lessons: [
      {
        ...lesson(
          'Probability and base rates',
          'Conditional probability updates a proportion after conditioning on new information. Begin with frequencies if the direction of conditioning is unclear. Rare events can generate many false alarms even when a detector has high sensitivity.',
          'Among 1,000 customers, 10 churn next month. A detector flags 8 churners and 99 retained customers. Its precision is 8/107, even though it detects 8/10 actual churners.',
        ),
        labId: 'pro-base-rate',
      },
      {
        ...lesson(
          'Confidence intervals',
          'A confidence interval is constructed by a procedure that covers the true parameter a specified proportion of the time over repeated samples under its assumptions. More data often narrows sampling intervals, while systematic selection bias remains.',
          'If 100 of 2,000 visitors subscribe, the observed rate is 5%. An interval estimates the precision of that rate if the sampled visitors reflect the target population.',
        ),
        labId: 'pro-confidence-int',
      },
      {
        ...lesson(
          'Design an A/B test',
          'Randomly assign eligible users to variants at the user level. Predefine a primary metric, minimum worthwhile effect, sample size, and stopping rule. Compare absolute percentage-point differences first, then consider whether the impact is worth shipping.',
          'A paywall increases conversion from 5% to 6%. That is +1 percentage point and +20% relative lift. Check the interval and retention before making a rollout decision.',
        ),
        labId: 'pro-ab-design',
      },
    ],
    questions: [
      q(
        'What is precision if 8 true churners are found among 107 flagged users?',
        ['8/107', '8/10', '107/1,000'],
        0,
        'Precision conditions on being flagged, so its denominator is the 107 flagged users.',
      ),
      q(
        'What usually narrows a sampling interval, all else equal?',
        ['Changing the chart scale', 'Increasing sample size', 'Selecting favorable observations'],
        1,
        'Standard errors generally decrease as the sample size grows.',
      ),
      q(
        'What is the absolute change from 5% to 6%?',
        ['20 percentage points', '0.2 percentage points', '1 percentage point'],
        2,
        'Subtract 5% from 6% to get 1 percentage point. Relative lift is 20%.',
      ),
      q(
        'What does a p-value measure under the null and test assumptions?',
        ['Probability of data at least as extreme as observed', 'Probability the null hypothesis is true', 'Probability a rollout will earn money'],
        0,
        'The p-value is a tail probability conditional on the null model.',
      ),
      q(
        'What can random assignment reduce?',
        ['All measurement error', 'Confounding from systematic group differences', 'The cost of every experiment'],
        1,
        'Randomization balances confounders in expectation when assignment and measurement are sound.',
      ),
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics and Visualization',
    category: 'PRODUCT ANALYTICS',
    description: 'Define trustworthy metrics, select useful charts, and turn data into decisions.',
    minutes: 40,
    color: 'sand',
    pro: true,
    objectives: [
      'Define grain and denominators before querying.',
      'Choose charts that match an analytical question.',
      'Diagnose mix shifts using segments.',
    ],
    lessons: [
      {
        ...lesson(
          'Define the measurement first',
          'Write each metric as a numerator, denominator, population, time window, and observation grain. Validate event uniqueness and flag delayed ingestion. Track subscription activity by user when your question is about users.',
          'For paywall conversion, count unique exposed users who subscribe within seven days, divided by unique exposed users whose observation window has closed.',
        ),
        labId: 'pro-metric-grain',
      },
      {
        ...lesson(
          'Choose the right visual',
          'Use lines for trends and bars for comparisons across categories. Label units and time windows. Keep missing values visible as gaps and start bar axes at zero when lengths express magnitude.',
          'Use a line chart for monthly MRR and a horizontal bar chart for subscriber counts by acquisition channel. Annotate launch dates when they explain a visible change.',
        ),
        labId: 'pro-chart-pick',
      },
      {
        ...lesson(
          'Break down the aggregate',
          'A change in segment weights can move an overall metric even if every segment is stable. Compare like-for-like segment rates and segment sizes before attributing an aggregate movement to product quality.',
          'Organic users convert at 8% and paid users at 2%. If paid traffic rises from 20% to 70% of visits, total conversion falls even when both rates stay fixed.',
        ),
        labId: 'pro-mix-shift',
      },
    ],
    questions: [
      q(
        'What is the best denominator for seven-day paywall conversion?',
        ['All page views', 'Current paid subscriptions', 'Unique exposed users with a full seven-day window'],
        2,
        'The denominator should represent eligible users with enough time to convert.',
      ),
      q(
        'Which chart fits a monthly MRR trend?',
        ['Line chart', 'A pie chart for each month', 'An unlabeled scatterplot'],
        0,
        'A line chart uses chronological position to reveal trend, spikes, and seasonality.',
      ),
      q(
        'Why might total conversion fall while both segment rates are stable?',
        ['A different currency symbol', 'More traffic comes from the lower-converting segment', 'The chart title changed'],
        1,
        'The aggregate is a weighted average and shifts as the segment mix changes.',
      ),
      q(
        'What should you check when a join doubles revenue?',
        ['Whether the title uses the right currency', 'The font size on the dashboard', 'Whether the tables have compatible grain and join keys'],
        2,
        'A one-to-many join can multiply revenue records before aggregation.',
      ),
      q(
        'How should you display missing MRR observations?',
        ['Show a gap with an explanation', 'Set them to zero by default', 'Interpolate without disclosure'],
        0,
        'A gap communicates that the observation is unavailable.',
      ),
    ],
  },
  {
    id: 'business-decisions',
    title: 'AI-Powered Business Decision Making',
    category: 'PRODUCT STRATEGY',
    description: 'Connect evidence, unit economics, and AI recommendations to business outcomes.',
    minutes: 35,
    color: 'aqua',
    pro: true,
    objectives: [
      'Use unit economics to prioritize experiments.',
      'Separate recognized revenue from cash collection.',
      'Create guardrails and ownership for AI-supported decisions.',
    ],
    lessons: [
      {
        ...lesson(
          'Start with a decision',
          'Write down the decision, available actions, evidence, and cost of being wrong. Use AI to collect alternatives and assumptions. Assign a decision owner, trigger conditions, and the next review date.',
          'A subscription team can adjust onboarding or increase discounts. It chooses onboarding first after measuring that most visitors leave before seeing the premium value proposition.',
        ),
        labId: 'pro-decision-tree',
      },
      {
        ...lesson(
          'Model subscription economics',
          'Normalize annual subscriptions to a monthly contribution when reporting MRR. Annual up-front cash is recognized over the service period in a simplified model. Separate new customers, renewal cohorts, and churn when projecting revenue.',
          'An $84 annual plan contributes $7 to MRR. It generates $84 of modeled cash at purchase, with $7 of modeled revenue in each service month.',
        ),
        labId: 'pro-mrr-cash',
      },
      {
        ...lesson(
          'Use experiments and guardrails',
          'Estimate the impact needed to justify a change, then track possible negative effects. Define a rollback rule and document what remains uncertain. Compare scenario outcomes across plausible churn and acquisition assumptions.',
          'Annual-first messaging increases initial cash and reduces monthly conversion. The team compares revenue per visitor and tracks refund rate before broadening the change.',
        ),
        labId: 'pro-guardrail-rollout',
      },
    ],
    questions: [
      q(
        'What is the MRR contribution of a $84 annual subscription?',
        ['$84', '$7', '$12'],
        1,
        'MRR monthly-normalizes the annual value by dividing it by 12.',
      ),
      q(
        'Which is a sensible guardrail for an annual-first offer?',
        ['Button label length', 'Number of dashboard tiles', 'Refund rate'],
        2,
        'Refund rate can reveal regret or confusion after payment.',
      ),
      q(
        'Which outcome best compares different plan prices and conversion rates?',
        ['Revenue per exposed visitor over a fixed window', 'The number of paywall colors', 'Raw signups without exposure counts'],
        0,
        'Revenue per visitor combines participation and monetization over a defined time window.',
      ),
      q(
        'What should a decision owner document before an experiment?',
        ['A winning variant', 'A minimum worthwhile effect and a stop rule', 'Only the most optimistic scenario'],
        1,
        'A predefined threshold and stopping rule reduce decision bias.',
      ),
      q(
        'What belongs in a responsible AI recommendation?',
        ['An instruction to skip review', 'A single unsupported numerical prediction', 'Sources, uncertainty, alternatives, and a decision owner'],
        2,
        'Decision-makers need evidence and responsibility to assess trade-offs.',
      ),
    ],
  },
]

export function scoreQuiz(questions: Question[], answers: Record<number, number>) {
  const answered = questions.filter((question, index) => question.choices[answers[index]] !== undefined).length
  const correct = questions.filter((question, index) => answers[index] === question.correct).length
  return { answered, correct, passed: answered === questions.length && correct >= Math.ceil(questions.length * 0.8) }
}
