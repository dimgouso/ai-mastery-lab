import { useState } from 'react'

export type ProLabId =
  | 'pro-socratic'
  | 'pro-language'
  | 'pro-deep-research'
  | 'pro-excel-formula'
  | 'pro-pdf-compare'
  | 'pro-slide-arc'
  | 'pro-brand-voice'
  | 'pro-reel-hooks'
  | 'pro-faq-cluster'
  | 'pro-workflow-map'
  | 'pro-rag-grounding'
  | 'pro-pilot-eval'
  | 'pro-base-rate'
  | 'pro-confidence-int'
  | 'pro-ab-design'
  | 'pro-metric-grain'
  | 'pro-chart-pick'
  | 'pro-mix-shift'
  | 'pro-decision-tree'
  | 'pro-mrr-cash'
  | 'pro-guardrail-rollout'

export const proLabIds = new Set<string>([
  'pro-socratic', 'pro-language', 'pro-deep-research',
  'pro-excel-formula', 'pro-pdf-compare', 'pro-slide-arc',
  'pro-brand-voice', 'pro-reel-hooks', 'pro-faq-cluster',
  'pro-workflow-map', 'pro-rag-grounding', 'pro-pilot-eval',
  'pro-base-rate', 'pro-confidence-int', 'pro-ab-design',
  'pro-metric-grain', 'pro-chart-pick', 'pro-mix-shift',
  'pro-decision-tree', 'pro-mrr-cash', 'pro-guardrail-rollout',
])

interface VisualConfig {
  kicker: string
  caption: string
  tabs: Array<{ label: string; title: string; badge: string; good: boolean; body: string }>
}

interface LabConfig {
  heading: string
  sub: string
  prompt: string
  options: Array<{ label: string; good: boolean; note: string }>
}

const proVisuals: Record<ProLabId, VisualConfig> = {
  'pro-socratic': {
    kicker: 'RETENTION COMPARISON',
    caption: 'Passive AI reading vs. Socratic one-question active recall',
    tabs: [
      { label: 'Passive summary (25% recall)', title: 'Reading a 10-paragraph AI essay', badge: 'Feels easy · fades fast', good: false, body: 'Your eyes skim clean prose, creating an “illusion of competence” — yet 3 days later you struggle to recall the core mechanism.' },
      { label: 'Socratic tutor (75% recall)', title: 'One question at a time + teach-back', badge: '3× stronger memory', good: true, body: 'AI asks one diagnostic question, waits for your own words, gently fixes gaps, and quizzes you again until it sticks.' },
    ],
  },
  'pro-language': {
    kicker: 'CEFR VOICE SIMULATOR',
    caption: 'Adapt AI dialogue length and correction style to your level',
    tabs: [
      { label: 'A2 Beginner', title: 'Short 1–2 sentence turns · slow pace', badge: 'Confidence builder', good: true, body: '“¡Hola! ¿Un café con leche o solo?” — keeps vocabulary simple and translates only when you ask.' },
      { label: 'B1 Intermediate', title: 'Natural everyday problem-solving', badge: 'Sweet spot', good: true, body: '“El tren de las 10:15 tiene retraso. ¿Prefieres cambiar al regional?” — followed by 3 gentle grammar fixes at the end.' },
      { label: 'C1 Professional', title: 'Nuance, idioms & debate coaching', badge: 'Fluency polish', good: true, body: 'Challenges your phrasing with native alternatives and sharper workplace connectors.' },
    ],
  },
  'pro-deep-research': {
    kicker: '3-STEP VERIFICATION FILTER',
    caption: 'How to audit AI research before citing a single number',
    tabs: [
      { label: '1. Primary links', title: 'Click the original source', badge: 'Mandatory', good: true, body: 'Never cite a statistic directly from a chat summary — open the linked paper or official report and check the exact table.' },
      { label: '2. Steel-man counterview', title: 'Ask for opposing evidence', badge: 'Kills blind spots', good: true, body: 'Prompt: “What are the 2 strongest criticisms or methodological limits of these studies?”' },
      { label: '3. Date & scope check', title: 'Verify year and sample', badge: 'Prevents stale facts', good: true, body: 'Confirm whether a figure comes from 2019 vs. 2026 and whether it covers your market or another region.' },
    ],
  },
  'pro-excel-formula': {
    kicker: 'PLAIN ENGLISH → FORMULA',
    caption: 'Give column letters + 2 sample rows for bug-free formulas',
    tabs: [
      { label: 'Vague request', title: '“Write an Excel formula for travel spend”', badge: 'Breaks on paste', good: false, body: 'The AI guesses wrong column letters, date formats, and sheet syntax — forcing 10 minutes of #VALUE! debugging.' },
      { label: 'Structured spec', title: 'Cols A/B/C + 2 rows + test case', badge: 'Works first try', good: true, body: '=SUMIFS(C2:C200, B2:B200, "Travel", A2:A200, ">=2026-04-01", A2:A200, "<=2026-06-30") — plus a 3-row manual check.' },
    ],
  },
  'pro-pdf-compare': {
    kicker: 'NORMALISED COMPARISON MATRIX',
    caption: 'Force identical rows & page citations across vendor quotes',
    tabs: [
      { label: 'Vendor A (PDF 1)', title: '$1,200 setup · $240/mo · 30-day cancel', badge: 'Cited p. 3 & p. 9', good: true, body: 'Total Year-1 cost: $4,080. Onboarding included. Support SLA: 4 business hours (p. 7).' },
      { label: 'Vendor B (PDF 2)', title: '$0 setup · $390/mo · 12-mo lock-in', badge: 'Hidden fee p. 11', good: false, body: 'Total Year-1 cost: $4,680 + mandatory $450 migration fee buried in Appendix B (p. 11). Auto-renewal: [60 days notice].' },
    ],
  },
  'pro-slide-arc': {
    kicker: 'EXECUTIVE DECK STRUCTURE',
    caption: 'Turn topic labels into action-oriented takeaway slides',
    tabs: [
      { label: 'Weak slide title', title: '“Q2 Onboarding Metrics” + 140 words', badge: 'Audience tunes out', good: false, body: 'Forces executives to hunt through walls of prose to figure out why the slide matters.' },
      { label: 'Executive takeaway', title: '“Guided cards lifted Lesson-1 completion +18%”', badge: '3 bullets · 1 visual', good: true, body: 'Headline states the insight; 3 short bullets (<12 words) give evidence; 1 clean chart anchors the decision.' },
    ],
  },
  'pro-brand-voice': {
    kicker: 'BRAND VOICE CARD',
    caption: 'Replace generic AI fluff with your real writing rhythm',
    tabs: [
      { label: 'Default AI tone', title: '“In today’s fast-paced digital landscape 🚀…”', badge: 'Instant scroll-past', good: false, body: 'Sounds identical to thousands of automated posts and erodes audience trust.' },
      { label: 'Your Voice Card', title: 'Extracted from 3 real emails you wrote', badge: 'Unmistakably human', good: true, body: 'Short active sentences · specific numbers over hype · warm direct “you” · banned cliché list saved inside your Marketing Project.' },
    ],
  },
  'pro-reel-hooks': {
    kicker: '60-SECOND RETENTION ARC',
    caption: '3-second problem hook → 1 concrete demo → 1 crisp takeaway',
    tabs: [
      { label: '0–3s Hook', title: 'Stop the scroll with one relatable pain', badge: 'Critical window', good: true, body: '“Stop paying for 4 AI subscriptions when these 2 free settings do 90% of the job.”' },
      { label: '3–40s Demo', title: 'Show the exact 3 clicks on screen', badge: 'Visual proof', good: true, body: 'One focused workflow with zero detours — every second advances the solution.' },
      { label: '40–55s Payoff', title: 'Give one memorable rule to try today', badge: 'Drives saves', good: true, body: 'End with one simple checklist line viewers immediately bookmark and share.' },
    ],
  },
  'pro-faq-cluster': {
    kicker: 'CUSTOMER INSIGHT ENGINE',
    caption: 'Cluster 30 support emails into FAQs, templates & sharper offers',
    tabs: [
      { label: 'Raw inbox chaos', title: '30 scattered questions answered from scratch', badge: '5 hrs/week lost', good: false, body: 'You re-explain pricing, turnaround times, and revisions over and over.' },
      { label: 'Clustered playbook', title: 'Top 5 themes → 5 templates + 5 site FAQs', badge: 'Cuts tickets 40%', good: true, body: 'Answers buyer objections right on your landing page and gives consistent 4-sentence reply templates.' },
    ],
  },
  'pro-workflow-map': {
    kicker: 'PILOT SELECTION MATRIX',
    caption: 'Pick a high-frequency, low-blast-radius task for your first AI pilot',
    tabs: [
      { label: 'Great first pilot', title: 'Weekly status drafts from approved notes', badge: 'High ROI · safe', good: true, body: 'Happens 40×/week, clear quality rubric, human verifies figures in 8 min before sending.' },
      { label: 'Poor first pilot', title: 'Auto-approving legal contracts with no review', badge: 'Irreversible risk', good: false, body: 'Rare, high liability, and no human verification gate — never automate irreversible decisions first.' },
    ],
  },
  'pro-rag-grounding': {
    kicker: 'RETRIEVAL (RAG) PIPELINE',
    caption: 'Separate retrieval quality from generation quality',
    tabs: [
      { label: '1. Retrieve passages', title: 'Fetch top matching policy clauses', badge: 'Check recall first', good: true, body: 'If the retriever misses the 2026 addendum, even the smartest model cannot cite it.' },
      { label: '2. Ground & cite', title: 'Answer ONLY from supplied passages', badge: 'With revision date', good: true, body: 'Require inline policy section + revision date for every factual claim.' },
      { label: '3. Safe fallback', title: 'Escalate when sources conflict or lack info', badge: 'Zero invented policy', good: true, body: 'When two HR clauses conflict, surface both and direct the employee to HR instead of guessing.' },
    ],
  },
  'pro-pilot-eval': {
    kicker: 'TRUE WORKFLOW COST',
    caption: 'Always measure total time per ACCEPTED output (draft + review)',
    tabs: [
      { label: 'Routine requests', title: '25 min manual → 6 min AI + 8 min review', badge: '+11 min saved ✓', good: true, body: 'Clean net savings with high acceptance rate — scale this workflow.' },
      { label: 'Complex exceptions', title: '25 min manual → 6 min AI + 24 min rewrite', badge: '−5 min lost ✕', good: false, body: 'Exceptions cost more time to fix than writing fresh — route exceptions straight to staff.' },
    ],
  },
  'pro-base-rate': {
    kicker: 'BASE-RATE PARADOX',
    caption: 'Why an 80% accurate detector still produces 92% false alarms on rare events',
    tabs: [
      { label: '10 real churners (1%)', title: '8 caught (True Positives) · 2 missed', badge: '80% sensitivity', good: true, body: 'Out of 1,000 customers, only 10 actually churn next month.' },
      { label: '990 retained (99%)', title: '99 flagged by mistake (10% false alarm rate)', badge: '8 / 107 = 7.5% precision', good: false, body: 'Because 990 is huge compared to 10, 99 false alarms swamp the 8 real churners!' },
    ],
  },
  'pro-confidence-int': {
    kicker: 'PRECISION VS. BIAS',
    caption: 'Bigger samples narrow sampling noise — they never fix selection bias',
    tabs: [
      { label: 'n = 200 visitors', title: '5.0% observed (95% CI: 2.0% to 8.0%)', badge: 'Wide uncertainty', good: false, body: 'Too noisy to tell if conversion is 3% or 7%.' },
      { label: 'n = 2,000 visitors', title: '5.0% observed (95% CI: 4.0% to 6.0%)', badge: 'Tight precision', good: true, body: '10× more data shrinks the margin of error sharply — provided the sample is unbiased.' },
    ],
  },
  'pro-ab-design': {
    kicker: 'ABSOLUTE VS. RELATIVE LIFT',
    caption: 'Always inspect percentage-point lift + guardrails before shipping',
    tabs: [
      { label: 'Control (5.0%)', title: '100 subscribers out of 2,000 visitors', badge: 'Baseline', good: true, body: 'Current monthly paywall with 2.1% refund rate.' },
      { label: 'Variant (6.0%)', title: '+1.0 percentage point (+20% relative lift)', badge: 'Check retention', good: true, body: 'Looks strong! Confirm sample size reached pre-committed target and refund rate stayed flat before rollout.' },
    ],
  },
  'pro-metric-grain': {
    kicker: 'METRIC SPECIFICATION',
    caption: 'Numerator + Denominator + Window + Grain prevent broken dashboards',
    tabs: [
      { label: 'Broken metric', title: '“Subscriptions / Total Page Views”', badge: 'Wrong grain', good: false, body: 'One user refreshing 10 times shrinks conversion artificially; includes users who saw the paywall 5 minutes ago.' },
      { label: 'Trustworthy metric', title: 'Unique 7d buyers / Unique exposed users (closed 7d window)', badge: 'User-grain · clean', good: true, body: 'Every user is counted once, and only cohorts whose full 7-day window has closed enter the denominator.' },
    ],
  },
  'pro-chart-pick': {
    kicker: 'VISUAL ENCODING GUIDE',
    caption: 'Match the chart geometry to the analytical question',
    tabs: [
      { label: 'Trend over time', title: 'Line chart with annotated launch dates', badge: 'Show missing gaps', good: true, body: 'Chronological x-axis reveals seasonality and spikes; leave missing months as visible gaps instead of fake zeros.' },
      { label: 'Channel comparison', title: 'Horizontal bar chart starting at 0', badge: 'Honest length', good: true, body: 'Bar lengths encode magnitude — truncating the axis at 80% exaggerates tiny differences.' },
    ],
  },
  'pro-mix-shift': {
    kicker: 'SIMPSON’S MIX-SHIFT EXPLORER',
    caption: 'Watch total conversion drop even while every channel stays unchanged',
    tabs: [
      { label: '20% Paid / 80% Organic', title: 'Blended conversion: 6.8%', badge: 'Organic-heavy mix', good: true, body: 'Organic holds steady at 8% and Paid holds steady at 2% → 0.8×8% + 0.2×2% = 6.8%.' },
      { label: '70% Paid / 30% Organic', title: 'Blended conversion: 3.8%', badge: '−3.0 pp from mix alone!', good: false, body: 'Neither channel worsened — Paid traffic simply grew to 70% of visits! Always segment before blaming the product.' },
    ],
  },
  'pro-decision-tree': {
    kicker: 'DECISION-FIRST FRAMING',
    caption: 'Define the decision, owner, and cost of error before querying data',
    tabs: [
      { label: 'Data-fishing trap', title: '“AI, find interesting patterns in our dashboard”', badge: 'No action owner', good: false, body: 'Produces trivia slides nobody acts on.' },
      { label: 'Decision-led memo', title: 'Onboarding fix vs. 20% discount · Owner: PM · Review: May 30', badge: 'Actionable', good: true, body: 'Evidence shows 72% drop off before seeing value — fix onboarding first instead of cutting price.' },
    ],
  },
  'pro-mrr-cash': {
    kicker: 'MRR VS. UP-FRONT CASH',
    caption: 'Separate monthly recurring revenue from day-one cash collection',
    tabs: [
      { label: 'Up-front Cash (Day 1)', title: '$84 collected immediately on annual signup', badge: 'Funds growth now', good: true, body: 'Improves cash runway and lowers payback period — yet is NOT $84 of recurring monthly revenue.' },
      { label: 'Recognised MRR', title: '$84 ÷ 12 = $7 / month across 12 service months', badge: 'True run-rate', good: true, body: 'Normalising annual plans by 12 lets you compare Monthly and Annual cohorts honestly.' },
    ],
  },
  'pro-guardrail-rollout': {
    kicker: 'EXPERIMENT GUARDRAILS',
    caption: 'Ship when Revenue per Visitor rises AND guardrails stay healthy',
    tabs: [
      { label: 'Primary metric', title: 'Revenue per exposed visitor (+14%)', badge: 'Captures price × conv', good: true, body: 'Combines conversion rate and plan mix into one comparable outcome.' },
      { label: 'Guardrail check', title: '14-day refund rate (2.0% → 5.4%)', badge: 'Rollback trigger!', good: false, body: 'A spike in refunds signals buyer confusion on the annual toggle — clarify billing copy before rolling out.' },
    ],
  },
}

const proLabs: Record<ProLabId, LabConfig> = {
  'pro-socratic': {
    heading: 'Pick the higher-retention AI study prompt',
    sub: 'Compare passive reading against active Socratic recall.',
    prompt: 'You have an economics exam in 5 days on monetary policy.',
    options: [
      { label: '“Be my Socratic tutor: ask me ONE concept question at a time, wait for my explanation, fix gaps, and re-test anything I miss.”', good: true, note: 'Active retrieval builds 2–3× stronger exam recall than reading summaries.' },
      { label: '“Write a 2,000-word summary of monetary policy so I can highlight it.”', good: false, note: 'Passive highlighting feels smooth but fades rapidly under exam pressure.' },
    ],
  },
  'pro-language': {
    heading: 'Configure an effective Voice language drill',
    sub: 'Choose the prompt that maximizes spoken fluency.',
    prompt: 'You want 10 minutes of daily B1 Italian speaking practice while walking.',
    options: [
      { label: '“Role-play an Italian hotel receptionist at B1 level. Keep replies to 2 short sentences; after 6 turns, switch to English and list my top 3 grammar tweaks.”', good: true, note: 'Short natural turns keep dialogue flowing while end-of-session recaps lock in improvements.' },
      { label: '“Correct every single syllable mid-sentence and send 3 paragraphs of grammar rules after each word.”', good: false, note: 'Constant interruptions break speaking confidence and kill momentum.' },
    ],
  },
  'pro-deep-research': {
    heading: 'Audit an AI research synthesis safely',
    sub: 'Choose the habit that catches fabricated or outdated citations.',
    prompt: 'AI cites a “2025 Stanford study showing a 47% productivity jump” with no link.',
    options: [
      { label: 'Demand the direct primary link via live web search and verify the exact figure inside the original paper before citing it.', good: true, note: 'Primary-source verification eliminates embarrassing hallucinated stats.' },
      { label: 'Paste “According to a 2025 Stanford study (47%)” straight into your executive report.', good: false, note: 'Unverified statistics destroy credibility the moment someone asks for the PDF.' },
    ],
  },
  'pro-excel-formula': {
    heading: 'Spot the cleaner spreadsheet prompt',
    sub: 'Give the AI exact structure so formulas paste cleanly.',
    prompt: 'You need a Google Sheets formula summing “Paid” invoices from Q2.',
    options: [
      { label: '“In Google Sheets, Col A = Date (YYYY-MM-DD), Col B = Status, Col C = Amount. Write a SUMIFS for Paid rows in Apr–Jun 2026 and a 2-row test example.”', good: true, note: 'Exact columns, date format, and a tiny test case make verification effortless.' },
      { label: '“Give me a formula to add up my paid invoices.”', good: false, note: 'Missing app name, columns, and date criteria forces manual trial and error.' },
    ],
  },
  'pro-pdf-compare': {
    heading: 'Compare two vendor PDFs without missing fine print',
    sub: 'Choose the instruction that surfaces hidden fees and gaps.',
    prompt: 'Comparing two 18-page software vendor quotes for your team.',
    options: [
      { label: '“Compare both anonymised quotes across: Setup Fee, Monthly Cost, SLA, Lock-in, and Cancellation Notice. Cite page numbers and mark omitted rows [Not stated].”', good: true, note: 'Forced rows + page citations + [Not stated] expose hidden renewal traps fast.' },
      { label: '“Read both quotes and tell me which company seems friendlier.”', good: false, note: 'Vague tone summaries miss mandatory fees and auto-renewal windows.' },
    ],
  },
  'pro-slide-arc': {
    heading: 'Upgrade a dense slide into an executive takeaway',
    sub: 'Pick the slide headline that drives fast decisions.',
    prompt: 'Presenting results of a 4-week onboarding improvement to leadership.',
    options: [
      { label: 'Headline: “Guided cards raised Lesson-1 completion +18%” · 3 short evidence bullets · 1 before/after bar chart.', good: true, note: 'Executives grasp the conclusion in 3 seconds and can immediately approve rollout.' },
      { label: 'Headline: “Onboarding Update” · 160-word paragraph explaining every meeting you held.', good: false, note: 'Buries the core metric under dense text.' },
    ],
  },
  'pro-brand-voice': {
    heading: 'Eliminate robotic marketing copy',
    sub: 'Choose the fastest way to make AI sound like your real brand.',
    prompt: 'Drafting a monthly newsletter for 1,200 small-business subscribers.',
    options: [
      { label: 'Store a Brand Voice Card extracted from 3 real emails you wrote inside a Marketing Project — including banned buzzwords.', good: true, note: 'Anchoring on your real writing samples keeps rhythm and tone authentic.' },
      { label: 'Prompt: “Write an exciting viral newsletter about our product with emojis.”', good: false, note: 'Produces generic hype that seasoned readers immediately delete.' },
    ],
  },
  'pro-reel-hooks': {
    heading: 'Pick the higher-retention 3-second Reel opener',
    sub: 'Strong hooks start inside a concrete problem, not a slow intro.',
    prompt: 'Filming a 45-second vertical Short on turning off ChatGPT model training.',
    options: [
      { label: '“One hidden ChatGPT toggle shares your chats by default — here is how to switch it off in 10 seconds.”', good: true, note: 'Immediate curiosity + concrete 10-second payoff hooks viewers in the first 2 seconds.' },
      { label: '“Hey guys, welcome back to my channel, today we are going to talk a bit about AI privacy settings…”', good: false, note: 'Most viewers swipe away before the topic even starts.' },
    ],
  },
  'pro-faq-cluster': {
    heading: 'Turn support tickets into growth assets',
    sub: 'Pick the highest-leverage workflow for recurring customer questions.',
    prompt: 'You answered the same 5 questions 30 times this month.',
    options: [
      { label: 'Anonymise the 30 emails, cluster the top 5 themes with AI, publish clear landing-page FAQs, and save 5 warm reply templates.', good: true, note: 'Improves conversion upfront AND cuts weekly support hours.' },
      { label: 'Keep typing fresh replies from scratch every evening.', good: false, note: 'Repeats avoidable work and leaves prospective buyers guessing on your site.' },
    ],
  },
  'pro-workflow-map': {
    heading: 'Select the right first AI workflow pilot',
    sub: 'Evaluate frequency, measurable baseline, and review safety.',
    prompt: 'Your team wants to launch its first internal AI pilot this quarter.',
    options: [
      { label: 'Drafting 40 weekly status summaries from approved notes, with an 8-minute human accuracy check before sending.', good: true, note: 'High frequency, clear quality rubric, and accountable human sign-off.' },
      { label: 'Automatically sending binding customer refund rulings without human review.', good: false, note: 'High financial and legal risk with no review loop.' },
    ],
  },
  'pro-rag-grounding': {
    heading: 'Debug a failing internal policy assistant',
    sub: 'Separate retrieval gaps from prompt phrasing.',
    prompt: 'Your HR handbook assistant gave an outdated 2024 parental-leave answer even though the 2026 PDF exists.',
    options: [
      { label: 'Inspect the retrieved passages first to verify whether the index surfaced the 2026 PDF, and require inline revision-date citations.', good: true, note: 'Most “hallucinations” in RAG are actually stale or missed retrieval chunks.' },
      { label: 'Tell the model to “sound more confident and stop citing dates.”', good: false, note: 'Hiding dates masks stale retrieval and worsens trust.' },
    ],
  },
  'pro-pilot-eval': {
    heading: 'Make the right ship/no-ship call on a pilot',
    sub: 'Measure net time saved across routine vs. exception cases.',
    prompt: 'Routine drafts save 11 min net; complex legal exceptions take 5 min LONGER with AI because of rewrites.',
    options: [
      { label: 'Roll out AI drafting for routine requests and route complex exceptions directly to human specialists.', good: true, note: 'Segmenting by task complexity captures real ROI without dragging down edge cases.' },
      { label: 'Force staff to use AI on every complex exception anyway to boost usage numbers.', good: false, note: 'Vanity usage metrics harm both speed and quality.' },
    ],
  },
  'pro-base-rate': {
    heading: 'Check your base-rate intuition',
    sub: 'Condition carefully on who was flagged.',
    prompt: 'A churn model flags 107 users: 8 real churners and 99 retained users. If you call a flagged user, what is the chance they will actually churn?',
    options: [
      { label: '8 / 107 (~7.5%) — precision divides true positives by all flagged users.', good: true, note: 'Rare base rates create many false alerts even when sensitivity (8/10) is 80%.' },
      { label: '80% — because the detector catches 8 out of 10 real churners.', good: false, note: '8/10 is sensitivity (recall), not the probability a flagged user actually churns.' },
    ],
  },
  'pro-confidence-int': {
    heading: 'Diagnose sampling noise vs. selection bias',
    sub: 'Know what bigger samples fix — and what they cannot.',
    prompt: 'An optional survey of only your happiest power users gets 50,000 responses showing 96% satisfaction.',
    options: [
      { label: 'The sampling interval is tiny, yet selection bias still skews the result because dissatisfied churned users did not answer.', good: true, note: 'More biased observations yield a very precise estimate of the wrong population.' },
      { label: '50,000 responses guarantees the score represents every visitor accurately.', good: false, note: 'Sample size reduces random variance, never systematic selection bias.' },
    ],
  },
  'pro-ab-design': {
    heading: 'Avoid the classic A/B peeking trap',
    sub: 'Choose the disciplined experiment decision.',
    prompt: 'Day 2 of a 14-day paywall test shows p = 0.03 with only 250 visitors per arm.',
    options: [
      { label: 'Keep running to the pre-committed sample size and full weekly cycle before calling a winner.', good: true, note: 'Stopping early on tiny samples inflates false-positive ship rates dramatically.' },
      { label: 'Stop the test immediately on Day 2 and ship to 100% of users.', good: false, note: 'Early noise and weekday/weekend effects frequently reverse by Day 14.' },
    ],
  },
  'pro-metric-grain': {
    heading: 'Fix a double-counted revenue dashboard',
    sub: 'Audit table grain before trusting totals.',
    prompt: 'Joining an Orders table (1 row per order) to an Events table (multiple clicks per order) suddenly doubles reported MRR.',
    options: [
      { label: 'Aggregate or deduplicate to a matching user/order grain before joining so each payment is counted once.', good: true, note: 'One-to-many join fan-out is the #1 silent bug in analytics SQL.' },
      { label: 'Divide the dashboard total by 2 and move on.', good: false, note: 'Fan-out multipliers vary by user activity — fix the grain properly.' },
    ],
  },
  'pro-chart-pick': {
    heading: 'Spot the misleading chart choice',
    sub: 'Pick the honest visualization for executives.',
    prompt: 'Comparing conversion rates across 4 acquisition channels (Organic 8.0%, Referral 7.4%, Social 4.1%, Paid 2.0%).',
    options: [
      { label: 'A sorted horizontal bar chart with the x-axis starting cleanly at 0% and clear % labels.', good: true, note: 'Honest zero-baseline bars let readers compare channel performance accurately at a glance.' },
      { label: 'A 3D pie chart with an exploded slice and no percentage labels.', good: false, note: 'Pie charts cannot compare independent conversion rates and 3D perspective distorts areas.' },
    ],
  },
  'pro-mix-shift': {
    heading: 'Explain an aggregate conversion drop',
    sub: 'Check segment weights before changing the product.',
    prompt: 'Overall conversion dropped from 6.8% to 3.8% right after marketing scaled Paid Ads from 20% to 70% of traffic, while both Organic (8%) and Paid (2%) held flat.',
    options: [
      { label: 'It is a channel mix shift — report segment conversion separately alongside blended conversion before touching checkout UX.', good: true, note: 'Simpson’s mix shift moves blended averages even when every segment is healthy.' },
      { label: 'Roll back last week’s website release immediately because checkout broke.', good: false, note: 'Neither channel’s conversion rate actually fell!' },
    ],
  },
  'pro-decision-tree': {
    heading: 'Prioritise the highest-leverage product bet',
    sub: 'Match the intervention to where users actually drop off.',
    prompt: 'Funnel data shows 72% of visitors bounce before ever opening Lesson 1; visitors who finish Lesson 1 convert at a strong 14%.',
    options: [
      { label: 'Focus first on clarifying the landing-page value prop and 1-click onboarding into Lesson 1.', good: true, note: 'Fixing the top-of-funnel bottleneck multiplies downstream conversions without cutting price.' },
      { label: 'Slash the Pro price by 40% before fixing onboarding.', good: false, note: 'Discounts do not rescue visitors who never experienced the product.' },
    ],
  },
  'pro-mrr-cash': {
    heading: 'Calculate MRR vs. Cash accurately',
    sub: 'Keep recurring revenue and cash flow distinct.',
    prompt: 'Ten new customers buy an $84/year Annual Pro plan today.',
    options: [
      { label: 'Up-front cash collected today = $840 · Added Monthly Recurring Revenue (MRR) = $70/month.', good: true, note: 'Each $84 annual plan contributes $84 ÷ 12 = $7 to MRR.' },
      { label: 'Added MRR = $840/month because all ten paid this month.', good: false, note: 'Counting annual cash as MRR overstates monthly run-rate by 12×.' },
    ],
  },
  'pro-guardrail-rollout': {
    heading: 'Evaluate a trade-off with experiment guardrails',
    sub: 'Protect long-term retention alongside short-term revenue.',
    prompt: 'An annual-first paywall raises Revenue per Visitor +14%, but 14-day refund requests jump from 2.0% to 5.4%.',
    options: [
      { label: 'Pause full rollout, clarify the annual billing total on the checkout button, and re-test so refunds return near baseline.', good: true, note: 'Guardrails catch accidental purchases that hurt brand trust and payment-processor disputes.' },
      { label: 'Ignore refund requests and ship immediately because Day-1 revenue is higher.', good: false, note: 'High refunds and chargebacks erode both LTV and customer trust.' },
    ],
  },
}

export function ProLessonVisual({ labId }: { labId: ProLabId }) {
  const cfg = proVisuals[labId]
  const [idx, setIdx] = useState(0)
  const active = cfg.tabs[idx] ?? cfg.tabs[0]

  return (
    <figure className="viz-stage">
      <div className="viz-toolbar">
        <div>
          <span className="viz-kicker">{cfg.kicker}</span>
          <figcaption>{cfg.caption}</figcaption>
        </div>
      </div>
      <div className="viz-pills" role="group" aria-label={cfg.caption}>
        {cfg.tabs.map((tab, i) => (
          <button key={tab.label} type="button" aria-pressed={idx === i} onClick={() => setIdx(i)}>
            {tab.label}
          </button>
        ))}
      </div>
      <div className="viz-card-box" aria-live="polite">
        <div className="viz-pipe-head">
          <strong>{active.title}</strong>
          <span className={active.good ? 'viz-badge-good' : 'viz-badge-warn'}>{active.badge}</span>
        </div>
        <p className="viz-foot">{active.body}</p>
      </div>
    </figure>
  )
}

export function ProLessonLab({ labId }: { labId: ProLabId }) {
  const cfg = proLabs[labId]
  const [picked, setPicked] = useState<number | null>(null)
  const chosen = picked !== null ? cfg.options[picked] : null

  return (
    <section className="rich-block mini-lab" aria-labelledby={`lab-${labId}`}>
      <div className="rich-block-head">
        <p className="eyebrow">APPLIED INTERACTIVE CHECK</p>
        <h3 id={`lab-${labId}`}>{cfg.heading}</h3>
        <p className="rich-sub">{cfg.sub}</p>
      </div>
      <div className="doctor-case">
        <strong>{cfg.prompt}</strong>
        <div className="clickable-lines" role="group" aria-label={`Choose answer for ${cfg.heading}`}>
          {cfg.options.map((opt, idx) => (
            <button
              key={opt.label}
              type="button"
              aria-pressed={picked === idx}
              className={picked === idx ? (opt.good ? 'is-good' : 'is-warn') : ''}
              onClick={() => setPicked(idx)}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {chosen && (
          <p className={'mini-lab-note ' + (chosen.good ? 'is-good' : 'is-warn')} role="status">
            <strong>{chosen.good ? 'Spot on:' : 'Look closer:'}</strong> {chosen.note}
          </p>
        )}
      </div>
    </section>
  )
}
