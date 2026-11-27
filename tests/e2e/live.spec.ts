import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('RevenueCat Test Store records failures, cancellation, purchase, identity isolation and recovery', async ({ page }) => {
  await page.goto('/demo#customer')
  const id = (await page.getByLabel('Existing demo customer ID').inputValue()).trim()
  const monthly = page.getByRole('button', { name: 'Test monthly checkout' })
  await page.getByRole('link', { name: 'Open Test Store checkout' }).click()
  await expect(page.getByText('Test Mode', { exact: true })).toBeVisible()
  await expect(page.getByText('$9.99', { exact: true })).toBeVisible()
  await expect(page.getByText('$79.99', { exact: true })).toBeVisible()

  await monthly.click()
  await page.getByRole('button', { name: 'Cancel', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('Checkout cancelled')
  await expect(page.getByText('Free access', { exact: true })).toBeVisible()
  await monthly.click()
  await page.getByRole('button', { name: 'Test failed purchase' }).click()
  await expect(page.getByRole('alert')).toContainText('Checkout did not complete')
  await expect(page.getByText('Free access', { exact: true })).toBeVisible()
  await monthly.click()
  await page.getByRole('button', { name: 'Test valid purchase' }).click()
  await expect(page.getByText('Test purchase confirmed. Pro access is active.')).toBeVisible()
  await page.getByRole('link', { name: 'Inspect customer', exact: true }).click()
  const sandboxRow = page.getByRole('row', { name: /aml_pro_monthly/ })
  await expect(sandboxRow).toContainText('Active')
  const transaction = await sandboxRow.locator('td').first().textContent()
  expect(transaction).toMatch(/^test_/)
  if (process.env.AML_EVIDENCE === '1') {
    const payload = JSON.stringify({ demoAppUserId: id, transaction })
    await test.info().attach('sandbox-record', { body: payload, contentType: 'application/json' })
    console.log('Sandbox identity for dashboard cross-check:', id)
    await page.locator('#customer').screenshot({
      path: 'output/playwright/13-verified-entitlement.png',
      mask: [page.locator('.detail-grid > div:first-child code'), page.getByLabel('Existing demo customer ID'), sandboxRow.locator('td').first()],
      maskColor: '#aebab0',
      animations: 'disabled',
    })
  }
  await page.goto('/learn/generative-ai')
  await expect(page.getByRole('heading', { name: 'Map a high-value workflow' })).toBeVisible()
  await page.getByRole('button', { name: 'Applied exercise' }).click()
  await page.getByLabel('Review time per report').fill('9')
  await page.getByRole('button', { name: 'Check scenario' }).click()
  await expect(page.getByRole('status')).toContainText('meets both conditions')

  await page.goto('/demo#customer')
  await page.getByRole('button', { name: 'New demo customer' }).click()
  await expect(page.getByText('This demo customer has no Test Store subscriptions.')).toBeVisible()
  await page.goto('/learn/generative-ai')
  await expect(page.getByRole('heading', { name: 'This module requires Pro' })).toBeVisible()
  await page.goto('/demo#customer')
  await page.getByLabel('Existing demo customer ID').fill(id)
  await page.getByRole('button', { name: 'Switch customer' }).click()
  await expect(page.getByText('Pro active', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Refresh customer' }).click()
  await expect(sandboxRow).toContainText('Active')
  test.info().annotations.push({ type: 'evidence', description: 'RevenueCat Test Store transaction ID and active sandbox entitlement verified for a generated demo identity.' })
})

test('annual fallback checkout records a separate real sandbox subscription', async ({ page }) => {
  await page.goto('/plans')
  await page.getByRole('button', { name: 'Test annual checkout' }).click()
  await page.getByRole('button', { name: 'Test valid purchase' }).click()
  await expect(page.getByText('Test purchase confirmed. Pro access is active.')).toBeVisible()
  await page.getByRole('navigation', { name: 'Switch workspace' }).getByRole('link', { name: 'Product demo' }).click()
  const row = page.getByRole('row', { name: /aml_pro_annual/ })
  await expect(row).toContainText('Active')
  expect(await row.locator('td').first().textContent()).toMatch(/^test_/)
})

test('published RevenueCat paywall completes SDK checkout in Test Store', async ({ page }) => {
  test.skip(process.env.AML_HOSTED_PAYWALL !== '1', 'Requires a published paywall and VITE_REVENUECAT_HOSTED_PAYWALL=true.')
  await page.goto('/product/plans')
  await page.getByRole('button', { name: 'Open RevenueCat paywall' }).click()
  const paywall = page.locator('.hosted-mount')
  await expect(paywall.getByText('Put AI skills to work', { exact: true })).toBeVisible()
  await expect(paywall.getByRole('button', { name: 'Close paywall' })).toBeVisible()
  const axe = await new AxeBuilder({ page }).include('.hosted-mount').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(axe.violations.map(violation => violation.id)).toEqual([])
  await expect(paywall.getByText('$79.99 billed yearly', { exact: true })).toBeVisible()
  await expect(paywall.getByText('$9.99 billed monthly', { exact: true })).toBeVisible()
  if (process.env.AML_EVIDENCE === '1') {
    await paywall.screenshot({ path: 'output/playwright/14-hosted-paywall.png', animations: 'disabled' })
  }
  await paywall.getByRole('button', { name: 'Start Mastering AI' }).click()
  await page.getByRole('button', { name: 'Test valid purchase' }).click()
  await expect(page.getByText('Test purchase confirmed. Pro access is active.')).toBeVisible()
  await page.getByRole('link', { name: 'Inspect customer', exact: true }).click()
  const row = page.getByRole('row', { name: /aml_pro_annual/ })
  await expect(row).toContainText('Active')
  expect(await row.locator('td').first().textContent()).toMatch(/^test_/)
})

test('isolated customer override serves the treatment paywall without changing the default', async ({ page }) => {
  const overrideId = process.env.AML_OVERRIDE_APP_USER_ID
  test.skip(!overrideId, 'Requires a dedicated Test Store customer with the demo_monthly_first offering override.')
  await page.goto('/experiments')
  await expect(page.getByText('default', { exact: true })).toBeVisible()
  await page.goto('/demo#customer')
  await page.getByLabel('Existing demo customer ID').fill(overrideId!)
  await page.getByRole('button', { name: 'Switch customer' }).click()
  await expect(page.getByText('demo_monthly_first', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Open Test Store checkout' }).click()
  await page.getByRole('button', { name: 'Open RevenueCat paywall' }).click()
  await page.locator('.hosted-mount').getByRole('button', { name: 'Start Mastering AI' }).click()
  await expect(page.getByRole('heading', { name: 'Test Store Purchase' })).toBeVisible()
  await expect(page.getByText('aml_pro_monthly', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Cancel', exact: true }).click()
})
