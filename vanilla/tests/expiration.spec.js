import { expect, test } from '@playwright/test'
import { createAndPublish } from './helpers.js'

test('backdating a published bulletin marks it Expired', async ({ page }) => {
  const { id, title } = await createAndPublish(page)
  await expect(page.locator('#status-badge')).toHaveText('Published')

  await page.goto(`/edit.html?id=${id}`)
  await page.fill('#expirationDate', '2020-01-01')
  await page.click('#save-draft-btn')

  await page.waitForURL(`**/detail.html?id=${id}`)
  await expect(page.locator('#status-badge')).toHaveText('Expired')

  await page.goto('/index.html')
  const row = page.locator('tr', { hasText: title })
  await expect(row.locator('.badge')).toHaveText('Expired')
})
