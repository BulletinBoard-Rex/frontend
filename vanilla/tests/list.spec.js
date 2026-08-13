import { expect, test } from '@playwright/test'
import { createDraft, uniqueTitle } from './helpers.js'

test('list page shows the expected columns', async ({ page }) => {
  await createDraft(page)

  await page.goto('/index.html')
  const headers = page.locator('thead th')
  await expect(headers).toHaveText(['Title', 'Status', 'Published', 'Expires'])
})

test('paginates when there are more than 10 bulletins', async ({ page }) => {
  const tag = uniqueTitle('Pagination')
  const titles = []
  for (let i = 0; i < 15; i++) {
    const title = `${tag} ${i}`
    await createDraft(page, { title })
    titles.push(title)
  }
  // Newest-first ordering: the first-created (oldest) of our 15 sits at
  // absolute position 15, i.e. row 5 of page 2 - everything else on this
  // page is older leftover data, unaffected by this batch's insert order.
  const oldestOfBatch = titles[0]

  await page.goto('/index.html')
  await expect(page.locator('#bulletin-rows tr')).toHaveCount(10)

  const pagination = page.locator('#pagination')
  await expect(pagination).toBeVisible()
  await expect(pagination.locator('.page-item.disabled', { hasText: 'Previous' })).toBeVisible()
  await expect(pagination.locator('.page-item:not(.disabled)', { hasText: 'Next' })).toBeVisible()

  await pagination.locator('.page-item:not(.disabled)', { hasText: 'Next' }).locator('a').click()

  await expect(page).toHaveURL(/page=2/)
  await expect(page.locator('tr', { hasText: oldestOfBatch })).toBeVisible()
  await expect(pagination.locator('.page-item.disabled', { hasText: 'Next' })).toBeVisible()
})
