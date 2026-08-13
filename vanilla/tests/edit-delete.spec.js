import { expect, test } from '@playwright/test'
import { createDraft } from './helpers.js'

test('editing updates the bulletin without changing its status', async ({ page }) => {
  const { id, title } = await createDraft(page)

  await page.goto(`/edit.html?id=${id}`)
  await expect(page.locator('#title')).toHaveValue(title)

  const newTitle = `${title} (edited)`
  await page.fill('#title', newTitle)
  await page.fill('#body', 'Updated body text')
  await page.click('#save-draft-btn')

  await page.waitForURL(`**/detail.html?id=${id}`)
  await expect(page.locator('#bulletin-title')).toHaveText(newTitle)
  await expect(page.locator('#bulletin-body')).toHaveText('Updated body text')
  await expect(page.locator('#status-badge')).toHaveText('Draft')
})

test('deleting removes the bulletin from the list and 404s its pages', async ({ page }) => {
  const { id, title } = await createDraft(page)

  await page.goto(`/detail.html?id=${id}`)
  await page.click('#delete-btn')
  await page.click('#confirm-delete-btn')

  await page.waitForURL('**/index.html')
  await expect(page.locator('tr', { hasText: title })).toHaveCount(0)

  await page.goto(`/detail.html?id=${id}`)
  await expect(page.locator('#not-found')).toBeVisible()
  await expect(page.locator('#detail-content')).toBeHidden()

  await page.goto(`/edit.html?id=${id}`)
  await expect(page.locator('#not-found')).toBeVisible()
  await expect(page.locator('#bulletin-form')).toBeHidden()
})
