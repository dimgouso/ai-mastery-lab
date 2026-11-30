import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('free lessons and quiz give feedback and persist progress', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Start learning', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'What is artificial intelligence?' })).toBeVisible()
  await page.getByRole('button', { name: 'Write an invitation to a picnic.', exact: true }).click()
  await expect(page.getByText('Come along for a picnic!', { exact: false })).toBeVisible()
  await page.getByRole('button', { name: /Write a one-sentence picnic/ }).click()
  await expect(page.getByText('Neighbours, join us for a picnic this Sunday at noon!')).toBeVisible()
  for (let i = 0; i < 6; i++) await page.getByRole('button', { name: 'Mark complete and continue' }).click()
  const answers = ['Recognising the words you dictate', 'The request you type', 'Put the day and time in your request', 'Test it on new messages with known answers', 'Check the original and correct the day']
  for (const [index, answer] of answers.entries()) {
    await page.getByRole('button', { name: new RegExp(answer) }).click()
    await expect(page.getByRole('status')).toContainText('Correct')
    await page.getByRole('button', { name: index === 4 ? 'See results' : 'Next question' }).click()
  }
  await expect(page.getByRole('heading', { name: '5 of 5 correct' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Continue to Prompt Engineering' })).toHaveAttribute('href', '/learn/prompt-engineering')
  await page.reload()
  await expect(page.getByLabel('Completed lessons')).toHaveAttribute('value', '6')
  await expect(page.getByText('Best quiz 5/5', { exact: false })).toBeVisible()
})

test('missing configuration shows setup, blocks premium and preserves free learning', async ({ page }) => {
  await page.goto('/learn/generative-ai')
  await expect(page.getByRole('heading', { name: 'This module requires Pro' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Map a high-value workflow' })).toHaveCount(0)
  await page.getByRole('link', { name: 'View plans' }).click()
  await expect(page.getByRole('button', { name: 'Test monthly checkout' })).toBeDisabled()
  await expect(page.getByText('Test checkout is currently unavailable.', { exact: false })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Open the setup guide' })).toHaveCount(0)
  await page.getByRole('navigation', { name: 'Switch workspace' }).getByRole('link', { name: 'Product demo' }).click()
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Checkout preview' }).click()
  await expect(page.getByText('Connect RevenueCat Test Store')).toBeVisible()
  await page.getByRole('link', { name: 'Open the setup guide' }).click()
  await expect(page.getByRole('heading', { name: 'Test Store setup' })).toBeVisible()
})

test('mobile navigation, filtering, and theme work without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Open menu' })
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  await expect(nav).toBeHidden()
  await menu.click()
  await expect(nav).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await menu.click()
  await nav.getByRole('link', { name: 'Course library' }).click()
  await expect(nav).toBeHidden()
  await page.getByRole('button', { name: 'Free', exact: true }).click()
  await expect(page.locator('article')).toHaveCount(6)
  await page.getByRole('button', { name: 'Use dark mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
})

test('analytics filters, empty state, and source mode work', async ({ page }) => {
  await page.goto('/analytics')
  const segment = page.getByLabel('Acquisition segment')
  await segment.selectOption('Referral')
  await expect(segment).toHaveValue('Referral')
  const from = page.getByLabel('From', { exact: true })
  const through = page.getByLabel('Through', { exact: true })
  const months = await from.locator('option').allTextContents()
  await through.selectOption(months[0])
  await from.selectOption(months.at(-1)!)
  await expect(page.getByRole('alert')).toContainText('Choose a start month')
  await page.getByRole('button', { name: 'RevenueCat Test Data' }).click()
  await expect(page.getByRole('heading', { name: 'Customer inspector' })).toBeVisible()
  await expect(page.getByText('Estimated LTV')).toHaveCount(0)
})

test('statistical simulation and forecast controls update results', async ({ page }) => {
  await page.goto('/experiments')
  await page.getByRole('button', { name: 'Annual first' }).click()
  await expect(page.getByRole('heading', { name: 'A year to put AI to work.' })).toBeVisible()
  await page.getByLabel('Planned sample per variant').fill('20000')
  await expect(page.getByText(/Estimated power/)).toBeVisible()
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Revenue simulator' }).click()
  await page.getByRole('button', { name: '36 mo' }).click()
  await expect(page.getByText('Projected through month 36')).toBeVisible()
  await page.getByLabel('Monthly active users').fill('0')
  await expect(page.getByRole('row', { name: /36 months/ })).toContainText('$0')
  await page.getByRole('button', { name: 'Reset assumptions' }).click()
  await expect(page.getByLabel('Monthly active users')).toHaveValue('12000')
})

test('major screens render without browser errors or Axe violations', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  for (const path of ['/', '/learn', '/learn/ai-fundamentals', '/learn/prompt-engineering', '/learn/ai-agents-building', '/learn/everyday-life-admin', '/learn/ai-privacy-security', '/learn/career-interviews-meetings', '/analytics', '/experiments', '/simulator', '/demo', '/plans', '/product/plans']) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(axe.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })), path).toEqual([])
  }
  expect(errors).toEqual([])
})

test('dark analytics and the mobile dashboard meet Axe rules and fit the viewport', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/analytics')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  const rules = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']
  for (const [path, width] of [['/analytics', 1280], ['/', 390]] as const) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const axe = await new AxeBuilder({ page }).withTags(rules).analyze()
    expect(axe.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })), path).toEqual([])
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  }
})

test('workspace switch keeps course progress, analytics, and customer tools in the appropriate views', async ({ page }) => {
  await page.goto('/')
  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  const workspace = page.getByRole('navigation', { name: 'Switch workspace' })
  await expect(workspace.getByRole('link', { name: 'Learner' })).toHaveAttribute('aria-current', 'true')
  await expect(navigation.getByRole('link')).toHaveText(['Dashboard', 'Course library', 'My plan'])
  await expect(page.getByRole('link', { name: 'Customer inspector' })).toHaveCount(0)
  await page.getByRole('link', { name: 'Start learning', exact: true }).click()
  await page.getByRole('button', { name: 'Mark complete and continue' }).click()
  await workspace.getByRole('link', { name: 'Product demo' }).click()
  await expect(page.getByRole('heading', { name: 'RevenueCat Product Demo' })).toBeVisible()
  await expect(workspace.getByRole('link', { name: 'Product demo' })).toHaveAttribute('aria-current', 'true')
  await expect(navigation.getByRole('link', { name: 'Course library' })).toHaveCount(0)
  await navigation.getByRole('link', { name: 'A/B testing lab' }).click()
  await expect(page.getByRole('heading', { name: 'A/B testing lab' })).toBeVisible()
  await page.reload()
  await expect(workspace.getByRole('link', { name: 'Product demo' })).toHaveAttribute('aria-current', 'true')
  await page.setViewportSize({ width: 320, height: 780 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await page.getByRole('button', { name: 'Open menu' }).click()
  await workspace.getByRole('link', { name: 'Learner' }).click()
  await expect(page.getByRole('heading', { name: 'Learning dashboard' })).toBeVisible()
  await expect(page.getByRole('region', { name: 'Learning progress' })).toContainText('1 / 49')
  await expect(navigation).toBeHidden()
})

for (const mobile of [false, true]) {
  test('free workshop supports revision, resume and export on ' + (mobile ? 'mobile' : 'desktop'), async ({ page }) => {
    test.setTimeout(65_000)
    const width = mobile ? 320 : 1280
    await page.setViewportSize({ width, height: 850 })
    await page.emulateMedia({ colorScheme: mobile ? 'dark' : 'light' })
    async function checkScreen() {
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      expect(axe.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([])
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
    await page.goto('/')
    await page.getByRole('link', { name: 'Start free workshop' }).click()
    await page.getByRole('button', { name: /^Draft A/ }).click()
    await expect(page.getByRole('button', { name: 'Build your prompt' })).toBeDisabled()
    await page.getByRole('button', { name: /^Draft B/ }).click()
    await checkScreen()
    await page.getByRole('button', { name: 'Build your prompt' }).click()
    await page.getByLabel('Your task instruction').fill('Draft a concise reply to the client.')
    await page.getByRole('button', { name: /^Estimate/ }).click()
    await expect(page.getByRole('button', { name: 'Try the new brief' })).toBeDisabled()
    await page.getByRole('button', { name: /^Clarify/ }).click()
    await checkScreen()
    await page.getByRole('button', { name: 'Try the new brief' }).click()
    await page.getByRole('button', { name: 'The client wants an estimate.' }).click()
    await expect(page.getByRole('button', { name: 'Save my field notes' })).toBeDisabled()
    await page.getByRole('button', { name: /The agreed editing fee/ }).click()
    const revision = 'Could you send the document and describe the editing scope so I can quote?'
    await page.getByLabel('Write the reply you would send').fill(revision)
    await page.goto('/learn')
    await page.getByRole('link', { name: 'Resume free workshop' }).click()
    await expect(page.getByLabel('Write the reply you would send')).toHaveValue(revision)
    await page.getByRole('button', { name: /Compare with a worked reply/ }).click()
    await checkScreen()
    await page.getByRole('button', { name: 'Save my field notes' }).click()
    await checkScreen()
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('link', { name: 'Download field notes' }).click()])
    expect(download.suggestedFilename()).toBe('ai-mastery-field-notes.txt')
    const stream = await download.createReadStream()
    const chunks: Buffer[] = []
    for await (const chunk of stream!) chunks.push(Buffer.from(chunk))
    expect(Buffer.concat(chunks).toString()).toContain(revision)
    await page.goto('/')
    await page.getByRole('link', { name: 'View your field notes' }).click()
    await expect(page.getByRole('heading', { name: 'Your field notes' })).toBeVisible()
  })
}

test('rich free lessons offer guided step-by-step cards, 60s Shorts, interactive mini-labs, audience tabs, and accessible disclosures', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ colorScheme: 'dark' })

  // Dashboard stays focused (short videos live inside lessons only)
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Watch & apply in under a minute/ })).toHaveCount(0)

  await page.goto('/learn/ai-fundamentals')

  // Guided step-by-step card mode is active by default
  await expect(page.getByText('Card 1 of 5')).toBeVisible()

  // Animated explainer pause/play control (WCAG 2.2.2) on Card 1
  await page.getByRole('button', { name: 'Pause animation' }).click()
  await expect(page.getByRole('button', { name: 'Play animation' })).toBeVisible()

  // Step through Guided Cards to Card 3 (Mini-lab)
  await page.getByRole('button', { name: /Next card: 2\./ }).click()
  await expect(page.getByText('Card 2 of 5')).toBeVisible()
  await page.getByRole('button', { name: /Next card: 3\./ }).click()
  await expect(page.getByText('Card 3 of 5')).toBeVisible()

  // Mini-lab 1: Spot AI
  const group = page.getByRole('group', { name: 'Classify Voice-to-text dictation' })
  await group.getByRole('button', { name: 'Learned AI' }).click()
  await expect(page.getByText('Spot on:', { exact: false })).toBeVisible()

  // Card 4: Audience tabs + keyboard navigation
  await page.getByRole('button', { name: '4. Your prompts', exact: true }).click()
  const workTab = page.getByRole('tab', { name: 'Work & office' })
  await workTab.click()
  await expect(workTab).toHaveAttribute('aria-selected', 'true')
  await workTab.press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'Study & learning' })).toHaveAttribute('aria-selected', 'true')

  // Card 5: Glossary & technical disclosure
  await page.getByRole('button', { name: '5. Wrap-up', exact: true }).click()
  await page.getByText('Plain-English glossary (3 key terms)').click()
  await expect(page.getByText('Generative AI', { exact: true })).toBeVisible()

  // Switch to Full page view for fast verification of remaining mini-labs + embedded Shorts
  await page.getByRole('button', { name: 'Full page' }).click()

  // Lesson 2 mini-lab: Training bias simulator
  await page.getByRole('button', { name: 'How does AI learn from examples?' }).click()
  await page.getByRole('button', { name: /Diverse, balanced examples/ }).click()
  await expect(page.getByText('Recognises school context and keeps it safe.')).toBeVisible()

  // Lesson 3 mini-lab: Context window simulator + embedded Short
  await page.getByRole('button', { name: /How AI chatbots actually work/ }).click()
  await expect(page.getByRole('heading', { name: 'Organise chats & files cleanly with Projects' })).toBeVisible()
  await page.getByRole('button', { name: /Fresh New Chat/ }).click()
  await expect(page.getByText('Clean desk = sharp, focused tone!', { exact: false })).toBeVisible()

  // Lesson 4 mini-lab: AI modes
  await page.getByRole('button', { name: /Picking the right AI mode/ }).click()
  await page.getByRole('group', { name: /museum is open today/ }).getByRole('button', { name: 'Web Search' }).click()
  await expect(page.getByText('Best pick:', { exact: false })).toBeVisible()

  // Lesson 5 mini-lab: Fact & privacy check
  await page.getByRole('button', { name: 'When should a person check the result?' }).click()
  await page.getByRole('button', { name: /Saturday at 10:00 AM/ }).click()
  await expect(page.getByText('Hallucination spotted!', { exact: false })).toBeVisible()

  // Lesson 6 mini-lab: Scam radar + embedded Security Short
  await page.getByRole('button', { name: /Privacy, safety & spotting AI scams/ }).click()
  await expect(page.getByRole('heading', { name: 'See every device logged into your ChatGPT' })).toBeVisible()
  await page.getByRole('group', { name: /Urgent call sounding like your nephew/ }).getByRole('button', { name: /Red flag/ }).click()
  await expect(page.getByText('Good call:', { exact: false })).toBeVisible()

  let axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(axe.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)

  // Course 2: Prompt Engineering — all 6 mini-labs
  await page.goto('/learn/prompt-engineering')
  await page.getByRole('button', { name: 'Full page' }).click()
  await page.getByRole('button', { name: /Add Context/ }).click()
  await page.getByRole('button', { name: /Add Format/ }).click()
  await page.getByRole('button', { name: /Add Rules/ }).click()
  await expect(page.getByText('4/4 · Complete G-C-F-R prompt', { exact: false })).toBeVisible()

  await page.getByRole('button', { name: 'Show examples and refine in steps' }).click()
  await page.getByRole('button', { name: 'Turn 3 · Final polish (format & check)' }).click()
  await expect(page.getByText('Three short messages beat', { exact: false })).toBeVisible()

  await page.getByRole('button', { name: /Working with photos, PDFs/ }).click()
  await page.getByRole('button', { name: 'Focused multimodal prompt' }).click()
  await expect(page.getByText('Gives a clean 6-item shortlist', { exact: false })).toBeVisible()

  await page.getByRole('button', { name: /Use AI as a coach, tutor/ }).click()
  await page.getByRole('button', { name: /Friendly Critic/ }).click()
  await expect(page.getByText('Three blind spots to check', { exact: false })).toBeVisible()

  await page.getByRole('button', { name: /Everyday workflows & knowing when NOT/ }).click()
  await page.getByRole('group', { name: /sympathy card/ }).getByRole('button', { name: 'Keep human / pro' }).click()
  await expect(page.getByText('Smart delegation:', { exact: false })).toBeVisible()

  await page.getByRole('button', { name: 'Fix weak prompts and build reusable recipes' }).click()
  await page.getByRole('button', { name: /60-year-old beginner/ }).click()
  await expect(page.getByText('Healthy prompt!', { exact: false })).toBeVisible()

  axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(axe.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)

  // Course 3: AI Agents & Building with AI (No Code) — all 4 mini-labs + embedded Claude Memory Short
  await page.goto('/learn/ai-agents-building')
  await page.getByRole('button', { name: 'Full page' }).click()
  await page.getByRole('group', { name: /Search live reviews/ }).getByRole('button', { name: 'Multi-Step Agent' }).click()
  await expect(page.getByText('Spot on:', { exact: false })).toBeVisible()

  await page.getByRole('button', { name: /Context engineering/ }).click()
  await expect(page.getByRole('heading', { name: 'Control how Claude remembers context across chats' })).toBeVisible()
  await page.getByRole('button', { name: 'Never guess missing facts' }).click()
  await expect(page.getByText('Project standing instructions:', { exact: false })).toBeVisible()

  await page.getByRole('button', { name: /No-code automations/ }).click()
  await page.getByRole('button', { name: /Save to Gmail Drafts/ }).click()
  await expect(page.getByText('Safe workflow:', { exact: false })).toBeVisible()

  await page.getByRole('button', { name: /Vibe coding/ }).click()
  await page.getByRole('group', { name: /public clinic portal/ }).getByRole('button', { name: 'Call a pro developer' }).click()
  await expect(page.getByText('Right call:', { exact: false })).toBeVisible()

  axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(axe.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)

  // Course 4–6 spot checks: Everyday Life, Privacy & Security, Career & Meetings
  await page.goto('/learn/everyday-life-admin')
  await page.getByRole('button', { name: 'Full page' }).click()
  await expect(page.getByRole('heading', { name: 'Top free AI tools that actually save hours' })).toBeVisible()
  await page.getByRole('button', { name: /Plan 4 dinners under 25 min/ }).click()
  await expect(page.getByText('Spot on:', { exact: false })).toBeVisible()

  await page.goto('/learn/ai-privacy-security')
  await page.getByRole('button', { name: 'Full page' }).click()
  await expect(page.getByRole('heading', { name: 'Turn off ChatGPT model training on your chats' })).toBeVisible()
  await page.getByRole('button', { name: /switch OFF/ }).click()
  await expect(page.getByText('Smart privacy:', { exact: false })).toBeVisible()

  // PLG Goal Matcher personalisation persists into new Career & Meetings role tabs
  await page.goto('/')
  await page.getByRole('button', { name: 'Save hours at work' }).click()
  await page.getByRole('link', { name: /Start Career & Meetings/ }).click()
  await page.getByRole('button', { name: '4. Your prompts', exact: true }).click()
  await expect(page.getByRole('tab', { name: 'Work & office' })).toHaveAttribute('aria-selected', 'true')
})

test('product demo provides health check, saved identities, SDK log, webhook simulator, and support triage', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/demo')

  await expect(page.getByRole('region', { name: 'Live RevenueCat configuration health check' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Live SDK event log' })).toBeVisible()

  // 1-click saved identity history grows when creating a new demo customer
  await page.getByRole('button', { name: 'New demo customer' }).click()
  await expect(page.getByRole('group', { name: 'Recent demo identities' }).getByRole('button')).toHaveCount(2)

  // 2-Minute Reviewer Guided Tour
  await expect(page.getByRole('heading', { name: 'Full-stack subscription lifecycle, live in one sandbox.' })).toBeVisible()
  await page.getByRole('button', { name: /Mark step 02 complete/ }).click()
  await expect(page.getByText('1 / 4')).toBeVisible()

  // Targeting & Placements rule engine
  await page.getByRole('button', { name: 'exit_offer', exact: true }).click()
  await expect(page.getByText('Resolved Offering · ofr_winback_annual_30')).toBeVisible()
  await page.getByRole('button', { name: 'pro_course_gate', exact: true }).click()
  await page.getByRole('button', { name: 'Greece / EU', exact: true }).click()
  await expect(page.getByText('Resolved Offering · ofr_web_eu_eur_localized')).toBeVisible()

  // Customer Center churn deflection
  await page.getByRole('button', { name: /Apply 50% off/ }).click()
  await expect(page.getByText('CHURN_DEFLECTED_OFFER_ACCEPTED')).toBeVisible()

  // Cross-Platform Identity & REST API v2 explorer
  await page.getByRole('button', { name: 'Keep with original App User ID' }).click()
  await expect(page.getByText('Never transfers purchases between App User IDs', { exact: false })).toBeVisible()
  await page.getByRole('button', { name: 'REST API v2' }).click()
  await page.getByRole('button', { name: 'POST Grant Entitlement' }).click()
  await expect(page.getByText('actions/grant_entitlement', { exact: false }).first()).toBeVisible()

  // Webhook lifecycle simulator
  await page.getByRole('button', { name: /Billing issue/ }).click()
  await expect(page.getByText('ACTIVE during Grace Period')).toBeVisible()
  await page.getByRole('button', { name: /Expiration/ }).click()
  await expect(page.getByText('Entitlement INACTIVE')).toBeVisible()

  // Support triage debugger
  await page.getByRole('button', { name: /Expected behavior: cancelling turns off renewal/ }).click()
  await expect(page.getByText('Root cause confirmed:', { exact: false })).toBeVisible()

  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(axe.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
})
