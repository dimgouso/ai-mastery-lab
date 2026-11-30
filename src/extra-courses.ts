import type { Course } from './curriculum'

export const extraFreeCourses: Course[] = [
  {
    id: 'everyday-life-admin',
    title: 'Everyday Life, Home & Personal Admin',
    category: 'EVERYDAY LIFE',
    minutes: 35,
    pro: false,
    color: 'aqua',
    description:
      'Use AI to solve daily headaches: tame chaotic weeks & budgets, decode confusing bills and letters safely, plan stress-free travel, and make custom family visuals.',
    objectives: [
      'Turn mental overload into calm weekly schedules, meal plans, and aisle-grouped shopping lists',
      'Decode confusing bills, renewals, and official letters while masking personal data',
      'Draft calm, firm complaint emails and realistic family travel plans without invented schedules',
      'Create fun, clean custom stickers, cards, and thoughtful gift ideas in seconds',
    ],
    lessons: [
      {
        title: 'Tame weekly chaos: schedules, meal plans & budgets',
        concept:
          'According to large-scale usage studies, over 70% of real-world AI conversations happen outside work — organizing busy weeks, breaking down overwhelming chores, and turning fridge leftovers into fast dinners.',
        story: {
          heading: 'Sunday evening without decision fatigue',
          body: 'Instead of staring at an empty fridge or 18 scattered reminders on Sunday night, spend 90 seconds speaking your real constraints (budget, busy evenings, picky eaters) and let AI assemble a single realistic plan.',
        },
        howItWorks: [
          'Dump your real week in rough bullets or voice dictation: appointments, busy evenings, budget cap, and ingredients you already own.',
          'Ask for one structured output: a 4-dinner plan under 25 minutes + a single shopping list grouped by supermarket aisle.',
          'Give one follow-up constraint (“Swap Thursday to a no-cook meal”) instead of starting over.',
        ],
        example:
          'Prompt: “Plan 4 weeknight dinners under 25 min for 3 people using chicken, pasta, and spinach we already have. Keep extra groceries under €40 and group the shopping list by aisle.”',
        labId: 'life-organizer',
        shortId: 'free-ai-tools',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Planning four quick family dinners on a fixed weekly grocery budget.',
            prompt:
              'Plan 4 simple weeknight dinners under 25 minutes using chicken, rice, eggs, and frozen peas I already have. Keep extra groceries under €35 and group the list by supermarket aisle.',
            whyItWorks: 'Time cap + existing ingredients + budget + aisle grouping turns vague recipes into an instant Sunday checklist.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Protecting focus blocks during a meeting-heavy week.',
            prompt:
              'Here are my 6 fixed meetings and 4 deliverables this week [paste rough list]. Build a realistic Monday–Friday time-block plan leaving two 90-minute focus slots and one buffer afternoon.',
            whyItWorks: 'Separates fixed commitments from deep work so your calendar stays realistic.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Balancing classes, part-time work, and exam prep without burnout.',
            prompt:
              'I have 12 free study hours this week across 3 exams. Build a balanced daily study timetable in 45-minute blocks with active-recall review and Sunday afternoon completely off.',
            whyItWorks: 'Built-in rest and short blocks prevent abandoned marathon schedules.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Batching admin, invoicing, and client replies into two clean windows.',
            prompt:
              'Group these 15 recurring solo-business tasks [paste list] into a weekly rhythm: 2 admin blocks, 3 client-delivery blocks, and 1 Friday review checklist.',
            whyItWorks: 'Eliminates constant context switching between inbox admin and paid client work.',
          },
        ],
        myths: [
          {
            myth: 'You need paid apps to get daily life organisation value from AI.',
            reality: 'Free tiers of ChatGPT, Claude, and Gemini handle weekly planning, budgets, and checklists effortlessly.',
          },
          {
            myth: 'AI plans are always unrealistic and rigid.',
            reality: 'They only feel rigid when you omit your real constraints (commute times, budget, energy levels).',
          },
        ],
        safetyTip: 'Keep household planning generic — no need to include your children’s full names, school addresses, or bank account numbers.',
        takeaways: [
          'Feed real constraints (minutes, budget, what is already in the fridge) for plans you actually follow.',
          'Use AI to triage overwhelming to-do lists into “Must-do”, “10-minute wins”, and “Later”.',
          'Start with free AI tools before paying for any subscription.',
        ],
        glossary: [
          { term: 'Decision fatigue', plain: 'Mental exhaustion caused by making dozens of small daily choices (what to cook, what to do first).' },
          { term: 'Constraint prompt', plain: 'A request that specifies limits like budget, minutes, or ingredients so results fit real life.' },
          { term: 'Triage', plain: 'Sorting a pile of tasks by urgency and effort so you tackle what matters most first.' },
        ],
        furtherReading: {
          title: 'Iterative constraint satisfaction in everyday planning',
          concept: 'Language models perform dramatically better on scheduling and meal planning when hard constraints (budget, time caps, inventory) are stated explicitly at the top of the prompt.',
          example: 'Adding an explicit output schema (Day | Meal | Prep min | Missing items) cuts follow-up edits by half.',
        },
      },
      {
        title: 'Decode confusing bills, contracts & official letters',
        concept:
          'Dense utility bills, insurance renewals, warranty fine print, and government letters are written in legalese. AI excels at translating jargon into plain-English checklists — once you mask private numbers first.',
        story: {
          heading: 'Ten seconds of masking saves an hour of confusion',
          body: 'Before uploading or pasting a photo of a confusing renewal letter, blur or delete your account number, IBAN, and home address. Ask the AI to list only the key changes, fees, deadlines, and exact clause numbers.',
        },
        howItWorks: [
          'Mask or remove personal identifiers (account number, tax ID, IBAN, street address) before pasting or uploading.',
          'Ask AI to explain the document at a 6th-grade reading level and list deadlines, price changes, and cancellation rules.',
          'Require exact section/clause quotes so you can double-check every important point on the real paper.',
        ],
        example:
          'Prompt: “From this anonymised insurance renewal, extract: (1) new annual price vs. last year, (2) cancellation deadline, (3) what is NOT covered. Quote the exact clause number for each.”',
        labId: 'bill-decoder',
        shortId: 'export-data',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Understanding why a monthly utility or internet bill jumped.',
            prompt:
              'Here is the anonymised text of my electricity bill [paste]. Explain in plain English why the total rose, list any one-off fees, and give me 3 specific questions to ask customer support.',
            whyItWorks: 'Turns confusing line items into 3 concrete questions before you call support.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Reading a long HR benefits guide or expense policy.',
            prompt:
              'Summarise this employee travel policy into a 6-bullet quick reference: meal limits, hotel caps, approval steps, and non-reimbursable items. Cite the section heading for each.',
            whyItWorks: 'Citations let you verify exact limits in seconds.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Unpacking scholarship or university enrollment requirements.',
            prompt:
              'From these university guidelines [paste], build a chronological checklist of required documents, deadlines, and disqualifying mistakes. Mark anything unclear as [CHECK OFFICE].',
            whyItWorks: 'Prevents missing a hidden deadline buried on page 7.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Reviewing a new supplier agreement before sending it to a lawyer.',
            prompt:
              'Highlight payment terms, auto-renewal windows, late fees, and termination clauses in this anonymised draft supplier contract. List 5 questions I should ask before signing.',
            whyItWorks: 'Prepares sharper questions for your supplier or legal advisor.',
          },
        ],
        myths: [
          {
            myth: 'AI can replace a lawyer or accountant on binding contracts.',
            reality: 'AI is a brilliant reading aid and question-preparer, never a licensed legal or tax advisor.',
          },
          {
            myth: 'You have to upload the full raw PDF with your personal details for AI to read it.',
            reality: 'Masking names, addresses, and account numbers keeps 100% of the clause clarity with zero exposure.',
          },
        ],
        safetyTip: 'Never upload unmasked passports, tax IDs, bank IBANs, or medical record numbers into consumer chat tools.',
        takeaways: [
          'Mask personal numbers in 10 seconds before pasting or photographing paperwork.',
          'Always ask for exact clause or section references so you verify against the original.',
          'Back up your useful notes and prompts anytime with Settings → Export data.',
        ],
        glossary: [
          { term: 'Redaction / Masking', plain: 'Hiding or deleting private identifiers (names, IBANs, IDs) before sharing text with a tool.' },
          { term: 'Auto-renewal clause', plain: 'Fine print that automatically extends a contract for another year unless you cancel ahead of time.' },
          { term: 'Data export', plain: 'Downloading a full archive copy of your own chat history so you always own your notes.' },
        ],
        furtherReading: {
          title: 'Grounded clause extraction and citation verification',
          concept: 'Requesting verbatim section references forces the model to anchor summaries to supplied text and makes human verification immediate.',
          example: 'Always add “If a fee or deadline is not stated in the text, write Not mentioned.”',
        },
      },
      {
        title: 'Plan stress-free travel & write difficult everyday emails',
        concept:
          'Two of the highest-stress personal tasks — planning multi-generation trips and writing firm complaint or negotiation emails — become effortless when you speak your messy thoughts and let AI structure them calmly.',
        story: {
          heading: 'Keep your firmness, lose the frustration',
          body: 'When a flight is cancelled or a landlord delays a repair, writing while angry produces long rants that get ignored. Dictate your raw facts in 30 seconds and ask AI for a calm, polite, firm 5-sentence message with clear next steps.',
        },
        howItWorks: [
          'For trips: specify travellers’ ages, walking pace, neighbourhood grouping, and ask AI to flag hours/prices you must verify online.',
          'For difficult emails: paste your rough venting draft and ask for a calm, factual, 5-sentence version stating dates, receipts, and the exact outcome you want.',
          'Use Voice Mode hands-free to brainstorm itineraries or practise tricky phone calls aloud.',
        ],
        example:
          'Prompt: “Rewrite my rough notes about a 5-hour flight delay into a polite, firm 5-sentence compensation request citing Booking #4921 and asking for a reply within 7 business days.”',
        labId: 'travel-email',
        shortId: 'voice-mode',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Following up calmly on a delayed refund or home repair.',
            prompt:
              'Turn these rough notes [paste] into a calm, polite, firm 5-sentence email to customer support. Include my dates and order number, state clearly what refund I expect, and avoid angry language.',
            whyItWorks: 'Calm, structured facts get routed to resolution faster than emotional complaints.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Planning a tight 2-day client conference trip with minimal transit stress.',
            prompt:
              'Build a practical 2-day schedule near [Venue/Area] grouping meals and transit realistically, leaving 45-minute buffers before key meetings, and flag train timetables I should confirm live.',
            whyItWorks: 'Buffer times and live-check reminders prevent missed connections.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Emailing a professor to request an extension respectfully.',
            prompt:
              'Draft a concise, respectful 4-sentence email to Professor [Name] requesting a 48-hour extension on [Assignment] due to [reason], proposing a clear new submission time without over-explaining.',
            whyItWorks: 'Short, respectful messages with a concrete new deadline get quick yeses.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Politely chasing an overdue invoice without damaging a client relationship.',
            prompt:
              'Write a warm, professional 4-sentence reminder for Invoice #204 (€650, due 10 days ago). Keep the tone friendly and assume it was simply overlooked, ending with an easy payment confirmation question.',
            whyItWorks: 'Preserves goodwill while making the overdue amount and next step unmistakable.',
          },
        ],
        myths: [
          {
            myth: 'AI itineraries always have accurate live opening hours and ticket prices.',
            reality: 'Plain chat can guess outdated museum hours — always verify live times via official sites or Web Search.',
          },
          {
            myth: 'Using AI for personal emails makes them sound cold.',
            reality: 'You supply the real story and tell AI the exact warmth level — you stay the author.',
          },
        ],
        safetyTip: 'Double-check booking numbers, dates, and live opening hours before sending emails or locking travel reservations.',
        takeaways: [
          'Use AI as an emotional buffer: dictate raw frustration, send calm firmness.',
          'Group travel plans by neighbourhood and pace — then verify live hours independently.',
          'Voice Mode turns a walk into effortless trip brainstorming or phone-call rehearsal.',
        ],
        glossary: [
          { term: 'Emotional buffer', plain: 'Using AI to rewrite a frustrated draft into calm, factual wording before hitting Send.' },
          { term: 'Voice Mode', plain: 'Hands-free spoken conversation with an AI assistant for natural brainstorming or practice.' },
          { term: 'Live verification', plain: 'Checking official websites for opening hours, prices, and schedules that change frequently.' },
        ],
        furtherReading: {
          title: 'Pragmatic tone transfer in personal and customer communications',
          concept: 'Separating factual claims from emotional tone during rewriting yields higher response rates in support disputes and negotiations.',
          example: 'Ask for two variants — “Warm & collaborative” and “Brief & firm” — and pick the sentences that sound most like you.',
        },
      },
      {
        title: 'Creative daily fun: custom stickers, gifts & family projects',
        concept:
          'AI is not only for chores and spreadsheets — it makes everyday creativity accessible to anyone: custom WhatsApp stickers, personalised bedtime stories, family trivia nights, and thoughtful gift brainstorming.',
        story: {
          heading: 'Three parts to clean AI visuals',
          body: 'Most beginners type “draw a cat with coffee” and get a cluttered photo. Adding just three cues — Subject + Visual Style + Plain Background — produces crisp stickers, invitations, and cards ready in seconds.',
        },
        howItWorks: [
          'Use the 3-part visual formula: Subject (what) + Style (bold cartoon sticker, watercolour card) + Clean Background (plain white, thick border, no text).',
          'For gifts or family games: give budget, personality, hobbies, and ask for 3 distinct categories (practical, experience, funny).',
          'Keep kids’ creative sessions collaborative and age-appropriate by sitting together and guiding the story.',
        ],
        example:
          'Prompt: “Create a cute vector sticker of a sleepy golden retriever holding a coffee cup, thick white sticker outline, warm colours, solid plain background, no text.”',
        labId: 'creative-daily',
        shortId: 'whatsapp-stickers',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Creating custom stickers or a 10-question family dinner trivia game.',
            prompt:
              'Create a fun 10-question family trivia quiz suitable for ages 10 to 70 mixing cinema, world food, and 90s music — include answers right below each question.',
            whyItWorks: 'Age range + mixed topics keeps everyone at the table engaged.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Brainstorming a thoughtful team farewell card or light icebreaker.',
            prompt:
              'Give me 5 light, genuinely fun 2-minute team icebreakers for a remote Friday call — zero cringe corporate clichés.',
            whyItWorks: 'Explicitly banning clichés produces warm, human ideas.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Turning dry textbook concepts into memorable visual analogies.',
            prompt:
              'Describe 3 vivid everyday visual analogies (cooking, sports, or traffic) to help me remember how electrical voltage, current, and resistance work together.',
            whyItWorks: 'Concrete visual metaphors stick far longer than abstract definitions.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Generating cohesive thank-you card copy or seasonal social graphics.',
            prompt:
              'Write 3 warm, 2-sentence handwritten thank-you card notes for repeat local bakery customers — friendly, authentic, and never salesy.',
            whyItWorks: 'Short, warm touches build loyalty without sounding automated.',
          },
        ],
        myths: [
          {
            myth: 'You need graphic design skills to make fun stickers, cards, or event graphics.',
            reality: 'A 1-sentence Subject + Style + Background prompt creates clean graphics anyone can cut out on their phone.',
          },
          {
            myth: 'AI image tools always spell long text on posters accurately.',
            reality: 'Always ask for “no text” in the image and add crisp titles yourself in WhatsApp, Canva, or Photos.',
          },
        ],
        safetyTip: 'Never upload photos of other people’s children or generate realistic images of real people without their clear consent.',
        takeaways: [
          'Use Subject + Style + Clean Background (+ “no text”) for crisp stickers and cards.',
          'Give budget + hobbies + 3 categories to turn generic gift ideas into thoughtful hits.',
          'Playful everyday uses are the fastest way to build natural AI confidence for the whole family.',
        ],
        glossary: [
          { term: 'Image generation', plain: 'Creating a brand-new illustration, sticker, or visual from a plain-English description.' },
          { term: 'Negative constraint', plain: 'Telling the AI what to leave out (e.g. “no text, no busy background”) for cleaner art.' },
          { term: 'Sticker cutout', plain: 'Removing the plain background around a subject so it drops cleanly into chats.' },
        ],
        furtherReading: {
          title: 'Visual prompt composition for diffusion models',
          concept: 'Specifying foreground subject, medium/style, lighting, and background simplicity reduces compositional artifacts.',
          example: 'Adding “centred subject, thick white die-cut border, solid neutral background” reliably outputs cut-ready stickers.',
        },
      },
    ],
    questions: [
      {
        prompt: 'What makes an AI weekly meal & shopping plan actually usable on a busy Sunday?',
        choices: [
          'Asking “give me healthy recipes” with no details',
          'Giving prep-time limits, budget, ingredients already in the fridge, and asking for an aisle-grouped list',
          'Asking for 30 gourmet dishes for the month',
        ],
        correct: 1,
        explanation: 'Real-world constraints (minutes, budget, current fridge items) turn generic recipes into an immediately actionable plan.',
      },
      {
        prompt: 'What should you do FIRST before pasting or photographing a confusing utility bill or contract?',
        choices: [
          'Mask or delete personal identifiers like your account number, IBAN, and home address',
          'Include your full passport number so the AI knows it is yours',
          'Sign the document first and ask AI later',
        ],
        correct: 0,
        explanation: 'Masking private identifiers keeps 100% of the plain-English clarity while protecting your personal data.',
      },
      {
        prompt: 'Why is AI helpful when writing a complaint email to an airline or landlord?',
        choices: [
          'It automatically issues legal fines to the company',
          'It acts as an emotional buffer, turning raw frustration into a calm, factual, firm message with clear next steps',
          'It hides your booking number from support',
        ],
        correct: 1,
        explanation: 'Calm, specific facts get resolved far faster than angry walls of text.',
      },
      {
        prompt: 'When planning a family trip with AI, what must you still verify independently?',
        choices: [
          'Live opening hours, ticket prices, and transport timetables on official websites',
          'Whether the city exists',
          'Nothing — AI chat always knows today’s holiday closures',
        ],
        correct: 0,
        explanation: 'Hours, closures, and prices change frequently; always verify them on official sites before locking plans.',
      },
      {
        prompt: 'Which visual prompt produces the cleanest custom WhatsApp sticker?',
        choices: [
          '“Draw a dog in a crowded city street”',
          '“Cute cartoon dog holding coffee, thick white border, bold colours, plain solid background, no text”',
          '“Make something cool”',
        ],
        correct: 1,
        explanation: 'Subject + Style + Plain Background + “no text” makes cutting out clean stickers effortless.',
      },
    ],
  },

  {
    id: 'ai-privacy-security',
    title: 'AI Privacy, Security & Scam Defense',
    category: 'SAFETY & PRIVACY',
    minutes: 30,
    pro: false,
    color: 'peach',
    description:
      'Lock down your AI accounts in 10 minutes: turn off model training, audit logged-in devices and shared links, separate work vs. personal accounts, and stop AI voice scams.',
    objectives: [
      'Switch off model training and protect sensitive chats on shared devices',
      'Audit active sessions, revoke forgotten shared links, and back up your data',
      'Separate personal, work, and incognito/temporary chats cleanly',
      'Protect parents and family members from AI voice-cloning and flawless phishing scams',
    ],
    lessons: [
      {
        title: 'Turn off model training & protect private chats',
        concept:
          'Most people never open their AI privacy settings. Two 10-second adjustments — turning off “Improve the model for everyone” and using Temporary Chat / device locks — dramatically tighten your everyday privacy.',
        story: {
          heading: 'Typing “keep this private” in chat does nothing',
          body: 'A common mistake is writing “do not train on this” inside the prompt box. Model training preferences live strictly inside Settings → Data controls — one toggle you flip once.',
        },
        howItWorks: [
          'Open Settings → Data controls and toggle OFF “Improve the model for everyone”.',
          'Use device passcodes / Face ID and archive or delete sensitive threads on shared tablets or laptops.',
          'Even with training turned off, never paste passwords, bank PINs, or private ID numbers into chat.',
        ],
        example:
          '10-second routine: Settings → Data controls → Improve the model for everyone: OFF. Done once, protects future chats automatically.',
        labId: 'training-off',
        shortId: 'stop-training',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Setting up a brand-new personal AI account safely on day one.',
            prompt:
              'Give me a simple 5-point privacy checklist for a family member setting up their first AI chat app on a phone (plain English, zero tech jargon).',
            whyItWorks: 'Creates a printable fridge-ready checklist for parents or relatives.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Anonymising notes before drafting a routine status update.',
            prompt:
              'Rewrite this internal project update using neutral placeholders ([Client A], [Vendor B]) so no customer names appear while keeping all timeline milestones clear.',
            whyItWorks: 'Lets you get drafting speed without exposing client names.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Checking what is safe to share when getting feedback on essays.',
            prompt:
              'Review this essay draft [paste without student ID or email] for clarity and argument flow. Suggest 3 concrete edits without rewriting my voice.',
            whyItWorks: 'Stripping header info (ID number, email, phone) takes 3 seconds.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Drafting a 1-page team AI usage policy for a small company.',
            prompt:
              'Write a clear, friendly 1-page AI safety policy for a 10-person business covering: approved tools, data never to paste, human review before client emails, and training opt-out.',
            whyItWorks: 'Gives every employee clear guardrails instead of guessing.',
          },
        ],
        myths: [
          {
            myth: 'Typing “this is confidential, do not save” in a prompt changes privacy settings.',
            reality: 'Chat text does not control account settings — you must toggle Data controls or use Temporary Chat.',
          },
          {
            myth: 'Turning off training deletes your sidebar chat history.',
            reality: 'Your history stays convenient in your sidebar while opting out of public model training.',
          },
        ],
        safetyTip: 'Enable 2-Factor Authentication (2FA) on your AI account just like your email — your chat history often holds sensitive personal context.',
        takeaways: [
          'Switch off “Improve the model for everyone” in Data controls once.',
          'Never rely on typing privacy requests inside the chat box.',
          'Keep device locks active and avoid pasting secrets regardless of settings.',
        ],
        glossary: [
          { term: 'Model training opt-out', plain: 'An account setting that stops your chats from being used to train future AI versions.' },
          { term: '2-Factor Authentication (2FA)', plain: 'A second verification code on your phone so a stolen password alone cannot open your account.' },
          { term: 'Data controls', plain: 'The settings menu where you manage training, shared links, and data exports.' },
        ],
        furtherReading: {
          title: 'Consumer vs. Enterprise data retention policies',
          concept: 'Consumer free/plus tiers require explicit opt-out for training, whereas Business/Enterprise and API tiers typically exclude prompts from training by default with zero-data-retention options.',
          example: 'Check your workspace billing tier before deciding which company documents may be uploaded.',
        },
      },
      {
        title: 'Audit active devices, shared links & clean data backups',
        concept:
          'Just like checking who is logged into your Netflix or email, a 2-minute monthly AI account audit reveals forgotten logins, old public shared links, and lets you export a backup of your best work.',
        story: {
          heading: 'The forgotten public link',
          body: 'Many users click “Share chat” once to show a colleague a cool prompt and forget that the public URL stays alive indefinitely — until they open Settings → Shared links and clean it up.',
        },
        howItWorks: [
          'Open Settings → Security → Active sessions to inspect every logged-in phone or laptop and log out unknown devices.',
          'Open Settings → Data controls → Shared links and revoke any public links you no longer need.',
          'Use Settings → Data controls → Export data periodically to save an offline backup of your favourite prompts.',
        ],
        example:
          'Monthly 2-minute check: Active sessions (clean?) → Shared links (revoked?) → Export backup (saved?).',
        labId: 'account-audit',
        shortId: 'shared-links',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Checking an account after signing in on a shared hotel or family computer.',
            prompt:
              'Give me a calm 4-step recovery checklist if I think I left my AI account signed in on a shared computer.',
            whyItWorks: 'Clear sequence: Log out all sessions → change password → check shared links → enable 2FA.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Cleaning up public chat links shared during an old project.',
            prompt:
              'Write a quick 3-bullet reminder for our team Slack channel on how to audit Active sessions and Shared links in 60 seconds.',
            whyItWorks: 'Helps the whole team avoid accidental lingering public links.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Saving your best semester study guides before clearing old chats.',
            prompt:
              'Summarise the 10 best study frameworks and prompts from our notes below into one clean reference sheet I can save offline.',
            whyItWorks: 'Keeps your strongest study assets permanently in your own files.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Offboarding a contractor or rotating shared tool access cleanly.',
            prompt:
              'Create a 6-item digital security offboarding checklist for a small business covering AI workspaces, shared links, cloud drives, and 2FA.',
            whyItWorks: 'Closes common forgotten access gaps in minutes.',
          },
        ],
        myths: [
          {
            myth: 'Shared chat links expire automatically after a day.',
            reality: 'Shared links stay accessible until you manually revoke them in Settings.',
          },
          {
            myth: 'If you forget to log out on another laptop, changing your password always signs it out instantly.',
            reality: 'Always click “Log out all devices” explicitly in Security settings in addition to changing your password.',
          },
        ],
        safetyTip: 'Never share a chat link that contains names, email addresses, or private attachments earlier in the same thread.',
        takeaways: [
          'Inspect Active sessions whenever you sign in on a borrowed or work device.',
          'Revoke old Shared links regularly — they do not expire on their own.',
          'Export your data periodically so your prompt library always belongs to you.',
        ],
        glossary: [
          { term: 'Active sessions', plain: 'The live list of phones, browsers, and computers currently signed into your account.' },
          { term: 'Shared link', plain: 'A public snapshot URL of a chat conversation that anyone with the link can read until revoked.' },
          { term: 'Session revocation', plain: 'Forcing every logged-in device to sign out immediately.' },
        ],
        furtherReading: {
          title: 'Token lifetimes and session hygiene in web applications',
          concept: 'Modern SaaS sessions persist via refresh tokens across devices until explicitly revoked server-side.',
          example: 'Combining “Log out all” with password rotation and MFA invalidates both active sessions and stolen credentials.',
        },
      },
      {
        title: 'Incognito chats & separating personal vs. work accounts',
        concept:
          'Using one AI account for everything — employer spreadsheets, family medical questions, and surprise gifts — mixes your saved memory and creates workplace policy risk. Clean lane separation fixes both.',
        story: {
          heading: 'Three lanes, zero awkward leaks',
          body: 'Think of your AI tools like your email: you keep personal life on personal email, company files on work email, and private one-off searches in Incognito/Temporary Chat.',
        },
        howItWorks: [
          'Keep personal life (travel, family, side learning) strictly on your personal account.',
          'Use only employer-approved workspaces for company files, client drafts, and internal policies.',
          'Toggle Temporary Chat (ChatGPT) or Incognito Mode (Claude) for private one-off questions so nothing saves to history or Memory.',
        ],
        example:
          'Quick rule: Personal life → Personal account · Client/Company work → Work workspace · One-off private check → Incognito / Temporary Chat.',
        labId: 'dual-accounts',
        shortId: 'claude-incognito',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Asking a sensitive one-off question without saving it to sidebar history.',
            prompt:
              '(In Temporary / Incognito Chat) Explain the difference between these two general travel insurance terms in 4 plain bullets — keep it simple.',
            whyItWorks: 'Incognito mode keeps one-off topics out of your sidebar and Memory.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Checking whether a workflow belongs in your work or personal workspace.',
            prompt:
              'Create a simple 2-column “Work Account vs. Personal Account” quick guide I can stick next to my monitor so I never mix contexts.',
            whyItWorks: 'Clear visual boundaries prevent accidental shadow-AI mistakes.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Keeping internship work strictly separate from university study chats.',
            prompt:
              'Help me organise two clean Project folders — one for university coursework and one for general career prep — without storing employer files.',
            whyItWorks: 'Clean separation keeps saved memory sharp and compliant.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Separating client workspaces so Client A’s notes never bleed into Client B.',
            prompt:
              'Outline a simple folder and Project naming convention for a freelancer managing 5 clients so instructions and drafts never mix.',
            whyItWorks: 'Prevents embarrassing cross-client name or pricing mix-ups.',
          },
        ],
        myths: [
          {
            myth: 'Having two accounts (personal + work) is overly complicated.',
            reality: 'Separate browser profiles make switching takes 1 click — and saves you from policy violations or mixed memory.',
          },
          {
            myth: 'Incognito / Temporary Chat makes it safe to paste passwords or bank PINs.',
            reality: 'Incognito keeps chats out of history and memory, but passwords and PINs still never belong in any chat.',
          },
        ],
        safetyTip: 'Check the companion Short “Why separating personal & work AI accounts matters” in the Daily Guides rail for a 40-second walkthrough.',
        takeaways: [
          'Keep Personal, Work, and Incognito/Temporary chats in three clean lanes.',
          'Use Claude Incognito or ChatGPT Temporary Chat whenever you do not want history or Memory updated.',
          'Never paste employer confidential files into an unapproved personal free account.',
        ],
        glossary: [
          { term: 'Incognito / Temporary Chat', plain: 'A one-off private session that does not appear in your history or update saved Memory.' },
          { term: 'Shadow AI', plain: 'Using unapproved personal AI accounts for confidential workplace data.' },
          { term: 'Context bleed', plain: 'When saved memories from one part of your life unexpectedly influence replies in another.' },
        ],
        furtherReading: {
          title: 'Workspace isolation and enterprise AI governance',
          concept: 'Separating identity boundaries (personal vs. managed enterprise SSO) ensures legal data-processing addenda apply where required.',
          example: 'Use separate Chrome/Edge profiles (Personal vs. Work) so logins and extensions never cross.',
        },
      },
      {
        title: 'Defend your family against AI voice clones & phishing scams',
        concept:
          'Modern scammers no longer send typo-filled emails. With 3 seconds of voice audio from social media and an LLM, they can mimic a relative’s voice or write flawless bank alerts. One 60-second family rule beats every single one.',
        story: {
          heading: 'The 3-second voice clone vs. the family safe word',
          body: 'A short video on Instagram or a voicemail greeting gives scammers enough audio to clone a voice. Yet no voice clone can survive hanging up and calling back — or answering a private family safe word.',
        },
        howItWorks: [
          'Recognise the 3-part scam recipe: Urgent panic + Secrecy (“don’t tell anyone”) + Instant payment/code request.',
          'Hang up immediately and call the person back on their real saved phone number (never trust Caller ID).',
          'Agree on one private offline family safe word today — never write it in social posts or cloud notes.',
        ],
        example:
          'Family rule: “If anyone calls sounding like me asking for urgent money or codes, hang up, call my saved number, and ask for our safe word.”',
        labId: 'family-shield',
        shortId: 'lock-chats',
        audienceExamples: [
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Explaining modern AI phone scams kindly to parents or grandparents.',
            prompt:
              'Write a warm, reassuring 6-line WhatsApp message for my family group explaining AI voice scams without scaring anyone, and inviting everyone to pick our private family safe word tonight.',
            whyItWorks: 'Reassuring tone turns fear into one empowering family habit.',
          },
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Verifying an urgent wire or gift-card email that looks like it came from the CEO.',
            prompt:
              'Write a 4-bullet verification rule for our office team whenever someone receives an urgent email or voice note requesting bank changes or gift cards.',
            whyItWorks: 'Out-of-band phone verification stops business email compromise cold.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Spotting fake scholarship, job-offer, or rental-deposit scams targeting students.',
            prompt:
              'List the 5 red flags of AI-written rental and remote-job scams targeting university students, plus how to verify each in under 2 minutes.',
            whyItWorks: 'Highlights upfront-fee and urgency traps students face most.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Training staff to verify vendor bank-detail change requests.',
            prompt:
              'Draft a strict 3-step “Call-Back Before Changing Bank Details” SOP for a small business handling supplier invoices.',
            whyItWorks: 'One mandatory callback prevents devastating invoice-redirection fraud.',
          },
        ],
        myths: [
          {
            myth: 'You can always spot a scam email by bad spelling and broken grammar.',
            reality: 'AI writes flawless, polite phishing emails in every language — verify via official apps, never by grammar.',
          },
          {
            myth: 'If it sounds exactly like your child’s voice on the phone, it must be them.',
            reality: 'AI voice cloning needs only a few seconds of public audio — always hang up and call back independently.',
          },
        ],
        safetyTip: 'Never share a 6-digit SMS verification code with anyone who calls you — real banks and support agents never ask for it.',
        takeaways: [
          'Artificial urgency + secrecy + money/codes = hang up immediately.',
          'Always verify out-of-band: call the real saved number or open the official app yourself.',
          'Set one private offline family safe word tonight.',
        ],
        glossary: [
          { term: 'Voice cloning', plain: 'AI software that mimics someone’s voice from just a few seconds of recorded audio.' },
          { term: 'Out-of-band verification', plain: 'Confirming a suspicious request through a separate trusted channel (like calling a saved number).' },
          { term: 'Phishing', plain: 'A fake email, SMS, or call designed to trick you into handing over passwords, codes, or money.' },
        ],
        furtherReading: {
          title: 'Deepfake social engineering and multi-channel verification',
          concept: 'As synthetic audio and text eliminate traditional linguistic cues, cryptographic and out-of-band callback protocols become the primary defense.',
          example: 'Never rely on inbound Caller ID (easily spoofed) — initiate a fresh outbound call or in-app message.',
        },
      },
    ],
    questions: [
      {
        prompt: 'How do you stop ChatGPT from using your future chats to train public models?',
        choices: [
          'Type “please keep this private” at the start of every chat',
          'Open Settings → Data controls and switch OFF “Improve the model for everyone”',
          'Use all capital letters in your prompt',
        ],
        correct: 1,
        explanation: 'Chat text never changes account privacy controls — toggle Data controls in Settings once.',
      },
      {
        prompt: 'What happens to a ChatGPT Shared Link after you create it?',
        choices: [
          'It deletes itself automatically after 1 hour',
          'It stays accessible until you explicitly revoke it in Settings → Data controls → Shared links',
          'Only people in your house can open it',
        ],
        correct: 1,
        explanation: 'Shared links stay live until you delete them in Settings, so audit them regularly.',
      },
      {
        prompt: 'Why should you keep personal AI chats separate from your employer’s work workspace?',
        choices: [
          'It prevents accidental company data leaks, shadow-AI policy issues, and mixed saved memories',
          'Personal accounts cannot answer emails',
          'Work accounts only work on Mondays',
        ],
        correct: 0,
        explanation: 'Clean lane separation keeps employer data governed properly and prevents context bleed.',
      },
      {
        prompt: 'When is Temporary Chat or Claude Incognito mode most useful?',
        choices: [
          'When you want a private one-off answer without saving to sidebar history or updating Memory',
          'When you want to paste your bank PIN safely',
          'When you want to build a long-term project archive',
        ],
        correct: 0,
        explanation: 'Temporary/Incognito sessions leave zero history or memory trace — though secrets like PINs still never belong in chat.',
      },
      {
        prompt: 'Someone calls sounding exactly like your nephew asking for an urgent €500 transfer. What is the safest move?',
        choices: [
          'Send half the money first to be safe',
          'Ask what city he lives in',
          'Hang up, call your nephew back on his saved number, and confirm with your private family safe word',
        ],
        correct: 2,
        explanation: 'Out-of-band callback + a private offline safe word defeats AI voice cloning 100% of the time.',
      },
    ],
  },

  {
    id: 'career-interviews-meetings',
    title: 'Career, Resumes, Interviews & Meetings',
    category: 'CAREER & WORK',
    minutes: 35,
    pro: false,
    color: 'blue',
    description:
      'Stand out at work without sounding robotic: polish resumes with real proof, rehearse interviews aloud with Voice AI, turn messy meetings into crisp action plans, and write calm workplace emails.',
    objectives: [
      'Upgrade resume bullets and LinkedIn summaries without clichés or invented metrics',
      'Use interactive one-question-at-a-time Voice/Chat role-play to ace job interviews and salary talks',
      'Convert messy meeting notes into Decisions, Owners, Deadlines, and [UNASSIGNED] flags',
      'Draft diplomatic boundary-setting and follow-up workplace emails in under a minute',
    ],
    lessons: [
      {
        title: 'Upgrade your resume & LinkedIn without sounding robotic',
        concept:
          'Recruiters spot raw AI resumes in two seconds — words like “spearheaded”, “synergy”, and “transformative” scream template. The secret is feeding your real facts, banning buzzwords, and forcing crisp human verbs.',
        story: {
          heading: 'Your real story, sharper — never invented',
          body: 'Never ask AI to “write an impressive resume for a manager.” Paste three messy notes about real problems you solved, tell AI to ban buzzwords and never invent a single number, and watch your genuine impact shine.',
        },
        howItWorks: [
          'Paste your real accomplishments (even in rough spoken bullets) alongside the target job description.',
          'Add an explicit anti-cliché rule: “Use plain verbs, keep each bullet under 20 words, ban ‘spearheaded/leveraged/synergy’, and NEVER invent numbers.”',
          'Ask AI to spot genuine skill overlaps and flag any real gaps so you prepare honest stories for the interview.',
        ],
        example:
          'Prompt: “Turn these 3 real achievements into crisp 1-line resume bullets for a Project Coordinator role. Plain English verbs only, no corporate buzzwords, never invent numbers.”',
        labId: 'resume-polish',
        shortId: 'custom-instructions',
        audienceExamples: [
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Turning rough annual accomplishments into crisp performance-review or resume bullets.',
            prompt:
              'Here are 4 rough notes of things I improved this year [paste]. Turn them into 4 crisp, plain-English resume bullets focused on outcomes. Ban buzzwords like spearheaded/synergy and never invent numbers.',
            whyItWorks: 'Banning clichés + grounding in real facts keeps your voice authentic.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Translating university projects and part-time jobs into an entry-level CV.',
            prompt:
              'Help me describe my university capstone project and cafe shift-lead job [paste details] for an entry-level analyst role. Highlight real transferable skills honestly in 3 short bullets each.',
            whyItWorks: 'Shows hiring managers real responsibility without exaggerating.',
          },
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Returning to work after a family break and writing a confident summary.',
            prompt:
              'Write a warm, confident 3-sentence LinkedIn About section for someone returning to customer operations after a 3-year family break, highlighting prior organisation skills and fresh AI upskilling.',
            whyItWorks: 'Frames career breaks calmly and positively in natural human English.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Writing a crisp 4-sentence founder bio for proposals or speaking invites.',
            prompt:
              'Rewrite my rough background [paste] into a grounded 75-word founder bio for client proposals — focus on real client outcomes, zero hype.',
            whyItWorks: 'Concise proof builds far more client trust than inflated titles.',
          },
        ],
        myths: [
          {
            myth: 'AI should invent impressive percentages to make your resume stand out.',
            reality: 'Fake numbers collapse instantly in interviews — use real ranges or concrete scope (“140 customers”, “cut from 3 days to 6 hours”).',
          },
          {
            myth: 'Longer cover letters impress busy recruiters.',
            reality: 'Three crisp paragraphs linking your real experience to their top 2 problems beat a 1-page essay every time.',
          },
        ],
        safetyTip: 'Save your anti-buzzword tone rules in Custom Instructions once so every career draft sounds naturally like you.',
        takeaways: [
          'Feed real achievements and explicitly ban buzzwords + invented statistics.',
          'Match your genuine strengths against the job posting instead of using one generic copy.',
          'Always read every resume line aloud — if you would not say it out loud, simplify it.',
        ],
        glossary: [
          { term: 'ATS (Applicant Tracking System)', plain: 'Software companies use to organise applications; clear standard headings and honest role keywords help.' },
          { term: 'Anti-cliché rule', plain: 'Listing overused AI words to avoid so your writing stays unmistakably human.' },
          { term: 'Evidence-first bullet', plain: 'A resume line showing a real action and concrete outcome instead of vague adjectives.' },
        ],
        furtherReading: {
          title: 'Style constraints and lexical diversity in career writing',
          concept: 'Default LLM decoding over-samples high-frequency corporate clichés; negative word lists and length limits sharply raise perceived authenticity.',
          example: 'Provide 1 paragraph you actually wrote yourself and ask the model to match that exact sentence rhythm.',
        },
      },
      {
        title: 'Rehearse job interviews & salary talks with Voice AI',
        concept:
          'Reading interview questions silently does not prepare you for thinking under pressure. Using Live Dictation or Voice Mode for one-question-at-a-time mock interviews builds calm muscle memory in 15 minutes.',
        story: {
          heading: 'Rehearse the tough follow-up before the real room',
          body: 'Paste the job description and ask AI to act as the hiring manager asking ONE question at a time. Speak your answers aloud — then ask for 1 strength, 1 vague spot, and 1 tough follow-up probe.',
        },
        howItWorks: [
          'Paste the job posting and your resume, then ask AI to play a realistic, fair hiring manager.',
          'Set the coaching rule: “Ask ONE question at a time, wait for my spoken reply, then give 1 strength + 1 concrete improvement.”',
          'Practise your 90-second STAR stories (Situation, Task, Action, Result) and rehearse calm salary range phrasing.',
        ],
        example:
          'Prompt: “Act as the hiring manager for this role [paste]. Ask me ONE behavioural question at a time. After I reply, give 1 strength, 1 place I sounded vague, and 1 realistic follow-up.”',
        labId: 'interview-coach',
        shortId: 'live-dictation',
        audienceExamples: [
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Practising for a promotion panel or new role interview tomorrow.',
            prompt:
              'Act as a realistic hiring manager interviewing me for [Role]. Ask ONE question at a time based on this job posting [paste]. After each answer, tell me what landed well and 1 detail to tighten.',
            whyItWorks: 'Simulates real conversational back-and-forth instead of passive reading.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Rehearsing an internship, scholarship, or university admission interview.',
            prompt:
              'Interview me for a summer internship in [Field]. Ask 5 common questions one by one, coach me to keep answers under 90 seconds, and help me turn class projects into strong STAR stories.',
            whyItWorks: '90-second pacing prevents nervous rambling.',
          },
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Rehearsing a calm salary review or flexible-hours conversation.',
            prompt:
              'Role-play a busy manager when I ask to shift to 2 remote days per week. Help me practise calm, solution-focused responses to 3 likely concerns.',
            whyItWorks: 'Practising objections beforehand removes anxiety in the real meeting.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Practising a discovery call or defending your pricing calmly with a prospect.',
            prompt:
              'Role-play a polite but price-sensitive prospect asking “Can you do this for 30% less?” Coach me through 3 calm ways to hold my value or adjust scope instead of discounting blindly.',
            whyItWorks: 'Builds confident, calm phrasing for high-stakes client calls.',
          },
        ],
        myths: [
          {
            myth: 'You should memorise word-for-word AI scripts for interviews.',
            reality: 'Memorised scripts sound robotic — practise speaking key bullet points naturally with Voice/Dictation.',
          },
          {
            myth: 'AI knows a specific company’s private internal salary band.',
            reality: 'Always check live market ranges via Web Search or public salary sites before negotiating.',
          },
        ],
        safetyTip: 'Never share proprietary projects or confidential client figures from a current employer during interview prep or real interviews.',
        takeaways: [
          'Always specify “ONE question at a time” so the AI coaches you interactively.',
          'Use Live Dictation or Voice Mode so your mouth practises the phrasing, not just your eyes.',
          'Ask the AI for tough follow-up probes — that is where real interviews are won.',
        ],
        glossary: [
          { term: 'STAR method', plain: 'Structuring an interview story into Situation, Task, Action, and Result in under 90 seconds.' },
          { term: 'Follow-up probe', plain: 'A second deeper question an interviewer asks to test if you truly owned the work.' },
          { term: 'Live dictation', plain: 'Speaking naturally into your microphone to convert speech into text faster than typing.' },
        ],
        furtherReading: {
          title: 'Active spoken retrieval and stress inoculation in interview coaching',
          concept: 'Spoken rehearsal under realistic follow-up questioning improves recall fluidity and lowers cognitive load during live interviews.',
          example: 'Ask the AI to grade each answer on Clarity, Specificity, and Conciseness (1–5) after 3 rounds.',
        },
      },
      {
        title: 'Turn chaotic meeting notes into crisp emails & action plans',
        concept:
          'Half of workplace friction comes from meetings that end with vague “let’s circle back” notes. In 20 seconds, AI turns rough scratchpad bullets into Confirmed Decisions, an Owner/Deadline table, and Open Questions.',
        story: {
          heading: 'The [UNASSIGNED] magic trick',
          body: 'Adding one rule — “If an owner or due date is missing in my notes, write [UNASSIGNED] instead of guessing” — immediately spots dropped balls before you ever hit Send on the recap.',
        },
        howItWorks: [
          'Keep rough notes during the call (or dictate 30 seconds of takeaways right after hanging up).',
          'Paste into your approved work AI Project and ask for 3 exact blocks: Decisions, Action Table (Owner | Task | Due Date), and Open Questions.',
          'Scan any [UNASSIGNED] tags, fill in missing owners, and send the recap within 5 minutes of the meeting.',
        ],
        example:
          'Prompt: “Turn these rough call notes into: (1) Confirmed Decisions, (2) Action Table [Owner | Task | Due Date], (3) Open Questions. If an owner or date is missing, write [UNASSIGNED].”',
        labId: 'meeting-actions',
        shortId: 'projects',
        audienceExamples: [
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Sending a crystal-clear recap 3 minutes after a cross-team project call.',
            prompt:
              'Convert these rough notes [paste] into a scannable Slack/email recap: 3-bullet Decisions, an Action Table (Owner | Task | Due Date), and Open Questions. Write [UNASSIGNED] if an owner or date is missing.',
            whyItWorks: 'Makes accountability unmistakable and never invents deadlines.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Following up after a client kickoff call so scope stays crystal clear.',
            prompt:
              'From these kickoff notes [paste], draft a warm 120-word client recap confirming: agreed scope, next 3 milestones, what we need from the client, and any [TBD] items to confirm.',
            whyItWorks: 'Prevents scope creep and shows immediate professionalism.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Dividing a university group project cleanly so nobody disappears.',
            prompt:
              'Turn our messy group chat brainstorm [paste] into a clear division of tasks with owners, draft deadlines, and a 3-point checklist for next Wednesday’s check-in.',
            whyItWorks: 'Replaces vague group-chat promises with clear ownership.',
          },
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Organising a family event, school PTA meeting, or renovation contractor chat.',
            prompt:
              'Summarise these contractor meeting notes [paste] into: Agreed work, Confirmed quotes, Open questions to verify in writing, and Next visit date.',
            whyItWorks: 'Creates a calm paper trail you can text back for confirmation.',
          },
        ],
        myths: [
          {
            myth: 'Longer verbatim transcripts are better to email to your team.',
            reality: 'Nobody reads a 10-page transcript — everyone reads a 10-line Decisions & Action Table.',
          },
          {
            myth: 'AI will reliably infer who should own an unassigned task.',
            reality: 'Force [UNASSIGNED] placeholders so humans assign real accountability.',
          },
        ],
        safetyTip: 'Only paste client or internal meeting notes into company-approved AI workspaces (or anonymise client names first).',
        takeaways: [
          'Structure every meeting recap into Decisions, Action Table, and Open Questions.',
          'Always require [UNASSIGNED] / [TBD] flags so AI never invents owners or dates.',
          'Keep recurring team meetings inside a dedicated Project so context stays clean.',
        ],
        glossary: [
          { term: 'Action item', plain: 'A concrete next step tied to one specific person and one due date.' },
          { term: 'Explicit placeholder', plain: 'Forcing [TBD] or [UNASSIGNED] when source notes omit a detail so nothing gets invented.' },
          { term: 'Project workspace', plain: 'A dedicated folder in ChatGPT or Claude that groups recurring chats and team instructions.' },
        ],
        furtherReading: {
          title: 'Structured information extraction from noisy transcripts',
          concept: 'Supplying an explicit schema (Decisions / Owners / Open Issues) plus null-value markers dramatically lowers hallucinated commitments.',
          example: 'Pair meeting recaps with a 30-second human scan against your own calendar before sending.',
        },
      },
      {
        title: 'Write difficult workplace messages calmly & diplomatically',
        concept:
          'Saying no to extra scope, nudging a silent stakeholder, or pushing back on an unrealistic deadline drains hours of mental energy. AI gives you 3 calm, respectful options in 15 seconds.',
        story: {
          heading: 'Trade-offs beat apologies',
          body: 'Instead of writing a 3-paragraph apology or a tense “I don’t have time”, ask AI to frame a clear trade-off: “I’d love to deliver this properly — should we ship it Tuesday, or pause Project B so this goes first?”',
        },
        howItWorks: [
          'State the real situation, your relationship with the reader, and the exact boundary or outcome you need.',
          'Ask for 2 crisp options under 75 words: “Warm & collaborative” and “Brief & direct”.',
          'Remove any defensive over-explaining, tweak 2 phrases so it sounds like you, and hit Send.',
        ],
        example:
          'Prompt: “Draft a collaborative 4-sentence reply to my manager: I have two urgent tasks due Thursday; offer to deliver the new deck Tuesday or swap priorities.”',
        labId: 'calm-email',
        audienceExamples: [
          {
            audience: 'work',
            label: 'Work & office',
            scenario: 'Protecting quality when a last-minute urgent request lands on your desk.',
            prompt:
              'Write a calm, collaborative 4-sentence reply to my manager. Mention my two Thursday deliverables and ask which one should shift if this new request takes top priority. Under 75 words.',
            whyItWorks: 'Turns friction into a shared prioritisation choice.',
          },
          {
            audience: 'business',
            label: 'Small business',
            scenario: 'Addressing an extra out-of-scope client request warmly while protecting your fee.',
            prompt:
              'Draft a warm, clear 5-sentence reply to a client asking for two extra pages outside our agreed quote. Say yes enthusiastically while stating the added time and €250 fee cleanly.',
            whyItWorks: 'Keeps the relationship upbeat while setting a crisp boundary.',
          },
          {
            audience: 'study',
            label: 'Study & learning',
            scenario: 'Following up calmly with a group-project partner who missed a draft deadline.',
            prompt:
              'Write a friendly, non-accusatory 3-sentence check-in to a teammate whose section was due yesterday, asking if they need help or can share it by tomorrow at 6 PM.',
            whyItWorks: 'Solution-focused nudges get faster replies than guilt-tripping.',
          },
          {
            audience: 'everyday',
            label: 'Everyday life',
            scenario: 'Politely declining a committee, favour, or invitation without guilt.',
            prompt:
              'Write 2 warm, polite 3-sentence ways to decline joining a volunteer committee this season without inventing excuses or over-apologising.',
            whyItWorks: 'Kind, brief boundaries respect everyone’s time.',
          },
        ],
        myths: [
          {
            myth: 'Short emails sound rude at work.',
            reality: 'Warmth + brevity is the most respected workplace style — busy colleagues appreciate clarity.',
          },
          {
            myth: 'You have to send the AI’s exact first draft.',
            reality: 'Always treat AI as a fast sparring partner: steal the best 3 sentences and adjust to your voice.',
          },
        ],
        safetyTip: 'Never paste HR disciplinary details, salaries, or private personal employee records into unapproved tools.',
        takeaways: [
          'Ask for trade-offs (“Option A or swap with B?”) instead of defensive walls of explanation.',
          'Keep tricky messages under 75 words so the main point never gets buried.',
          'Use AI to strip passive-aggressive tone before sending high-stakes replies.',
        ],
        glossary: [
          { term: 'Priority trade-off', plain: 'Responding to new work by showing current commitments and letting stakeholders choose the order.' },
          { term: 'Tone de-escalation', plain: 'Removing defensive or sharp wording while keeping your core request intact.' },
          { term: 'Sparring partner', plain: 'Using AI to test 2–3 ways to phrase a delicate message before choosing one.' },
        ],
        furtherReading: {
          title: 'Politeness framing and executive brevity in async teams',
          concept: 'Framing boundaries around shared goals and explicit trade-offs preserves psychological safety while improving on-time delivery.',
          example: 'Ask AI: “Read this draft from the recipient’s perspective — could any sentence feel defensive?”',
        },
      },
    ],
    questions: [
      {
        prompt: 'What is the biggest mistake people make when using AI to rewrite a resume?',
        choices: [
          'Keeping bullets short and readable',
          'Letting AI add generic buzzwords (“spearheaded synergies”) and invented statistics you cannot defend',
          'Tailoring your real experience to the job description',
        ],
        correct: 1,
        explanation: 'Recruiters spot AI buzzwords instantly, and invented metrics collapse in live interviews.',
      },
      {
        prompt: 'Why should you tell AI “ask me ONE interview question at a time”?',
        choices: [
          'It creates a realistic back-and-forth rehearsal with targeted feedback instead of a wall of 50 questions',
          'AI cannot generate more than one question',
          'It automatically records your video',
        ],
        correct: 0,
        explanation: 'Interactive one-question coaching builds calm, natural spoken phrasing.',
      },
      {
        prompt: 'What instruction stops an AI meeting summary from inventing fake owners or deadlines?',
        choices: [
          '“Make the summary sound very confident”',
          '“If an owner or due date is missing in my notes, write [UNASSIGNED] instead of guessing”',
          '“Keep the email under 500 words”',
        ],
        correct: 1,
        explanation: 'Explicit [UNASSIGNED] flags highlight missing accountability before you send the recap.',
      },
      {
        prompt: 'What is the most effective way to push back on a last-minute urgent request at work?',
        choices: [
          'Write a 4-paragraph apology listing every hour of your week',
          'Ignore the email until Friday',
          'Reply calmly in 3–4 sentences showing your two current priorities and offering a clear trade-off',
        ],
        correct: 2,
        explanation: 'Clear, collaborative trade-offs protect quality while keeping managers aligned.',
      },
      {
        prompt: 'Which tool feature helps you rehearse interview stories faster and more naturally than typing?',
        choices: [
          'Voice Mode / Live Dictation',
          'Spreadsheet pivot tables',
          'Export data',
        ],
        correct: 0,
        explanation: 'Speaking answers aloud builds genuine conversational fluency.',
      },
    ],
  },
]

export const extraProCourses: Course[] = [
  {
    id: 'study-languages-research',
    title: 'Study Faster, Languages & Deep Research',
    category: 'LEARNING & RESEARCH',
    minutes: 35,
    pro: true,
    color: 'mint',
    description:
      'Turn AI into a personal Socratic tutor, daily foreign-language speaking partner, and rigorous source-verified research assistant — without falling for hallucinations.',
    objectives: [
      'Replace passive re-reading with Socratic AI tutoring and active-recall testing',
      'Design daily 10-minute Voice AI language drills with gentle real-time corrections',
      'Synthesise dense papers and web sources while auditing citations and edge cases',
    ],
    lessons: [
      {
        title: 'Socratic AI tutoring & active recall for any subject',
        concept:
          'Asking AI to “explain chapter 4” feels productive, yet passive reading fades within days. Turning AI into a Socratic tutor — one short question at a time, testing your explanation back in your own words — doubles retention.',
        example:
          'Prompt: “Be my Socratic tutor for macroeconomics inflation models. Ask one short diagnostic question at a time, wait for my answer, correct misconceptions kindly, and quiz me again on anything I miss.”',
        labId: 'pro-socratic',
        shortId: 'memory-to-claude',
      },
      {
        title: 'Practise foreign languages daily with Voice & custom corrections',
        concept:
          'The hardest part of learning a new language is speaking without embarrassment. Voice Mode gives you an endlessly patient barista, doctor, or colleague who adapts to your exact CEFR level (A2, B1, B2) and recaps your top 3 grammar tweaks at the end.',
        example:
          'Prompt: “Let’s practise B1 Spanish at a train ticket counter. Keep your replies to 2 short sentences. Stay in character, and after 6 turns switch to English to give my top 3 pronunciation or grammar fixes.”',
        labId: 'pro-language',
      },
      {
        title: 'Verified deep research: cross-checking sources without hallucinations',
        concept:
          'Use AI + Web Search / Deep Research to map a complex topic fast, then apply a 3-step verification filter: demand clickable primary links, ask for counter-arguments, and read the original source for every number you cite.',
        example:
          'Prompt: “Using live web search only, summarise the latest 2025–2026 peer-reviewed findings on spaced repetition. Cite direct URLs, separate consensus from debate, and mark any claim without a primary source.”',
        labId: 'pro-deep-research',
      },
    ],
    questions: [
      {
        prompt: 'Why does Socratic one-question tutoring beat reading a 10-paragraph AI summary?',
        choices: [
          'Active recall forces your brain to retrieve and explain ideas, sharply raising long-term retention',
          'Long summaries use too much battery',
          'Socratic tutoring skips difficult concepts',
        ],
        correct: 0,
        explanation: 'Testing yourself and explaining ideas back cements understanding far better than passive re-reading.',
      },
      {
        prompt: 'How do you keep a Voice AI language session feeling natural instead of overwhelming?',
        choices: [
          'Ask for 2-sentence turns at your exact level (e.g. A2/B1) and request a brief recap of 3 corrections at the end',
          'Ask the AI to lecture for 10 minutes without pausing',
          'Never ask for corrections',
        ],
        correct: 0,
        explanation: 'Short turns match real dialogue rhythm and end-of-session recaps keep speaking fluid.',
      },
      {
        prompt: 'When using AI for serious academic or professional research, what must you always verify?',
        choices: [
          'Every cited statistic, quote, and paper directly at the primary source link',
          'Only the font size of the output',
          'Nothing if the bibliography looks nicely formatted',
        ],
        correct: 0,
        explanation: 'Models can still fabricate or misattribute citations — always verify primary sources directly.',
      },
      {
        prompt: 'What is a smart way to reduce confirmation bias during AI-assisted research?',
        choices: [
          'Ask the AI to summarise the strongest counter-arguments and limitations alongside the main findings',
          'Tell the AI to agree with your thesis',
          'Only read one paragraph',
        ],
        correct: 0,
        explanation: 'Prompting for opposing evidence exposes blind spots early.',
      },
      {
        prompt: 'How can you safely carry your study preferences when moving from one AI tool to another?',
        choices: [
          'Ask for an 8-bullet summary of your learning style, strip private details, and paste into the new tool’s Project or preferences',
          'Share your password between apps',
          'Start from zero without saving anything',
        ],
        correct: 0,
        explanation: 'A curated, privacy-checked preference profile transfers your best learning workflow cleanly.',
      },
    ],
  },

  {
    id: 'office-spreadsheets-pdfs',
    title: 'AI for Spreadsheets, PDFs & Office Work',
    category: 'OFFICE PRODUCTIVITY',
    minutes: 35,
    pro: true,
    color: 'blue',
    description:
      'Eliminate daily office bottlenecks without coding: write & debug Excel/Sheets formulas in plain English, compare vendor PDFs side by side, and turn rough outlines into executive decks.',
    objectives: [
      'Translate plain-English business logic into tested Excel and Google Sheets formulas',
      'Extract structured comparison tables across multiple vendor quotes or dense PDFs',
      'Convert raw project notes into crisp slide-by-slide outlines and executive memos',
    ],
    lessons: [
      {
        title: 'Clean messy tables & write Excel/Sheets formulas in plain English',
        concept:
          'You never need to memorise nested XLOOKUP, INDEX/MATCH, or QUERY syntax again. Describe your exact column letters, give 2 sample rows, and ask AI for both the formula and a 1-line explanation of how to test it.',
        example:
          'Prompt: “In Google Sheets, Column A has dates, Column B has categories, Column C has amounts. Give me a formula for total ‘Travel’ spend in Q2, plus 1 tiny test case so I can verify it works.”',
        labId: 'pro-excel-formula',
        shortId: 'projects',
      },
      {
        title: 'Compare contracts, vendor quotes & dense PDFs side by side',
        concept:
          'When evaluating 3 vendor proposals or 40-page reports, ask AI to build one normalised comparison table across identical rows (Total Cost, Hidden Fees, SLA, Cancellation Notice, Missing Info) with page citations.',
        example:
          'Prompt: “Compare these two anonymised vendor quotes in one table: Upfront Fee, Monthly Cost, Support SLA, Renewal Terms, and Missing Details. Cite the page number for every cell.”',
        labId: 'pro-pdf-compare',
      },
      {
        title: 'Turn raw outlines into executive slides & decision memos',
        concept:
          'Stop staring at blank PowerPoint slides. Feed your key findings and audience, then ask for a 6-slide narrative arc where every slide headline states the takeaway (not just “Q2 Data”) and holds at most 3 short bullets.',
        example:
          'Prompt: “Turn these project metrics into a 6-slide executive deck outline: action-oriented title per slide, max 3 bullets (under 12 words each), and a suggested visual/chart per slide.”',
        labId: 'pro-slide-arc',
      },
    ],
    questions: [
      {
        prompt: 'What information helps AI write a bug-free Excel or Google Sheets formula on the first try?',
        choices: [
          'Your exact spreadsheet app, column letters, 2 sample rows, and the expected answer for one row',
          'Just typing “fix my spreadsheet”',
          'A screenshot of an empty sheet',
        ],
        correct: 0,
        explanation: 'Exact column letters and a tiny expected-output example prevent off-by-one and syntax bugs.',
      },
      {
        prompt: 'Why should you always test an AI-written spreadsheet formula on 2–3 small manual rows first?',
        choices: [
          'Subtle range, date-format, or blank-cell edge cases can silently produce plausible-looking wrong totals',
          'Formulas only work on Mondays',
          'Spreadsheets block AI formulas otherwise',
        ],
        correct: 0,
        explanation: 'A 30-second sanity check on known rows catches silent calculation errors before leadership sees them.',
      },
      {
        prompt: 'What makes an AI side-by-side PDF comparison trustworthy?',
        choices: [
          'Specifying identical comparison rows, requiring page citations, and marking omitted items as [Not stated]',
          'Asking “which vendor looks nicer?”',
          'Uploading unredacted customer credit card lists',
        ],
        correct: 0,
        explanation: 'Uniform criteria + page numbers + explicit missing-data markers allow rapid human verification.',
      },
      {
        prompt: 'How do you keep AI-generated slide outlines executive-ready instead of walls of text?',
        choices: [
          'Require action-oriented takeaway titles and cap each slide at 3 bullets under 12 words',
          'Ask for 200 words per slide',
          'Remove all visuals and charts',
        ],
        correct: 0,
        explanation: 'Takeaway headlines and tight bullet caps produce scannable, decision-ready slides.',
      },
      {
        prompt: 'Before uploading company spreadsheets to a chat tool, what should you check first?',
        choices: [
          'Whether you are inside your company-approved workspace (or have anonymised sensitive names/revenues)',
          'Whether the font is Arial',
          'Nothing — all free tools sign enterprise contracts automatically',
        ],
        correct: 0,
        explanation: 'Always respect company workspace governance and anonymise sensitive identifiers.',
      },
    ],
  },

  {
    id: 'small-business-marketing',
    title: 'Small Business, Content & Marketing with AI',
    category: 'BUSINESS & CONTENT',
    minutes: 40,
    pro: true,
    color: 'lavender',
    description:
      'Build a repeatable, human-sounding marketing engine as a solo founder or small team: lock in your brand voice, script high-retention Reels & newsletters, and systemise customer support.',
    objectives: [
      'Capture your authentic brand voice in a reusable 1-page Style Card so posts never sound generic',
      'Script scroll-stopping 60-second vertical videos and weekly newsletters in half the time',
      'Turn recurring customer questions and competitor reviews into sharper offers and support playbooks',
    ],
    lessons: [
      {
        title: 'Build a consistent brand voice & reusable content engine',
        concept:
          'Generic AI marketing fails because everyone uses the same default tone (“In today’s fast-paced world… 🚀”). Paste 3 pieces you actually wrote, ask AI to extract your Brand Voice Card, and store it inside a dedicated Marketing Project.',
        example:
          'Prompt: “Analyse these 3 emails I wrote [paste]. Extract a 1-page Brand Voice Card: sentence rhythm, words I love, phrases I never use, and how I address customers.”',
        labId: 'pro-brand-voice',
        shortId: 'ai-gifs',
      },
      {
        title: 'Script high-retention Reels, Shorts & weekly newsletters',
        concept:
          'Great 45-second Shorts follow one crisp structure: 3-second problem hook → 1 concrete demonstration → 1 immediate takeaway. Use AI to test 5 hooks per topic, then record in your own natural voice.',
        example:
          'Prompt: “Give me 5 curiosity-driven 3-second hooks and a 90-word spoken script showing how a local bakery saves 2 hours/week with automated order confirmations. Plain spoken English, no hype.”',
        labId: 'pro-reel-hooks',
      },
      {
        title: 'Customer support playbooks, offers & competitor synthesis',
        concept:
          'Paste 30 anonymised customer questions or public market reviews into a Project and ask AI to cluster the top 5 recurring frustrations — instantly giving you FAQ templates, clearer landing-page copy, and new offer ideas.',
        example:
          'Prompt: “Cluster these 25 anonymised customer questions into the top 5 themes. For each theme, write a warm 4-sentence reply template and 1 landing-page FAQ entry.”',
        labId: 'pro-faq-cluster',
      },
    ],
    questions: [
      {
        prompt: 'What is the fastest way to stop AI marketing posts from sounding like generic templates?',
        choices: [
          'Add 10 rocket emojis to every paragraph',
          'Extract a Brand Voice Card from 3 samples of your real writing and store it inside a dedicated Project',
          'Write longer 1,000-word social captions',
        ],
        correct: 1,
        explanation: 'Real writing samples anchor rhythm, vocabulary, and banned clichés far better than vague tone adjectives.',
      },
      {
        prompt: 'What structure drives high retention in a 45–60 second educational Reel or Short?',
        choices: [
          'A 15-second logo intro followed by background theory',
          'A 3-second real-problem hook → 1 concrete step-by-step demo → 1 clear takeaway',
          'Reading a 4-page article verbatim',
        ],
        correct: 1,
        explanation: 'Opening immediately on a relatable problem and demonstrating one crisp fix keeps viewers watching to the end.',
      },
      {
        prompt: 'How can a solo business turn 30 customer emails into higher website conversions?',
        choices: [
          'Anonymise and cluster the top recurring questions to sharpen landing-page copy, FAQs, and reply templates',
          'Publish customer names and emails directly online',
          'Delete old questions every Friday',
        ],
        correct: 0,
        explanation: 'Real customer language reveals the exact objections your landing page and support templates should answer.',
      },
      {
        prompt: 'When using AI to speed up content creation, where should you invest your saved human time?',
        choices: [
          'Adding real personal stories, verifying claims, and polishing the final voice',
          'Publishing 50 unedited AI drafts per day',
          'Skipping proofreads completely',
        ],
        correct: 0,
        explanation: 'Real experience and verified judgment are what make audiences trust and buy from you.',
      },
      {
        prompt: 'Why is generating 5 hook variations before filming a Short so effective?',
        choices: [
          'Testing distinct angles (pain point, myth-bust, 10-second trick) takes 15 seconds and dramatically improves the opening 3 seconds',
          'Algorithms require 5 titles per video',
          'It replaces the need for a clear demo',
        ],
        correct: 0,
        explanation: 'Comparing multiple angles upfront helps you pick the sharpest, most relatable opener.',
      },
    ],
  },
]
