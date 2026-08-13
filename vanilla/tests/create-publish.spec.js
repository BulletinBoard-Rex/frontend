import { expect, test } from '@playwright/test'
import { createAndPublish, createDraft } from './helpers.js'

test('creating a bulletin saves it as a draft', async ({ page }) => {
  const { title } = await createDraft(page)

  await expect(page.locator('#bulletin-title')).toHaveText(title)
  await expect(page.locator('#status-badge')).toHaveText('Draft')
  await expect(page.locator('#published-date')).toHaveText('—')
  await expect(page.locator('#publish-btn')).toBeVisible()

  await page.goto('/index.html')
  const row = page.locator('tr', { hasText: title })
  await expect(row.locator('.badge')).toHaveText('Draft')
})

test('publishing a bulletin sets its status and published date', async ({ page }) => {
  const { title } = await createAndPublish(page)

  await expect(page.locator('#status-badge')).toHaveText('Published')
  await expect(page.locator('#published-date')).not.toHaveText('—')
  await expect(page.locator('#publish-btn')).toBeHidden()

  await page.goto('/index.html')
  const row = page.locator('tr', { hasText: title })
  await expect(row.locator('.badge')).toHaveText('Published')
  await expect(row.locator('td').nth(2)).not.toHaveText('—')
})
