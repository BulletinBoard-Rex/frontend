export function uniqueTitle(prefix) {
  return `${prefix} ${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

async function fillBulletinForm(page, { title, body, expirationDate }) {
  await page.fill('#title', title)
  await page.fill('#body', body ?? 'Playwright test body')
  if (expirationDate) {
    await page.fill('#expirationDate', expirationDate)
  }
}

async function idFromDetailUrl(page) {
  await page.waitForURL(/detail\.html\?id=\d+/)
  return new URL(page.url()).searchParams.get('id')
}

export async function createDraft(page, opts = {}) {
  const title = opts.title ?? uniqueTitle('Draft')
  await page.goto('/new.html')
  await fillBulletinForm(page, { ...opts, title })
  await page.click('#save-draft-btn')
  const id = await idFromDetailUrl(page)
  return { id, title }
}

export async function createAndPublish(page, opts = {}) {
  const title = opts.title ?? uniqueTitle('Published')
  await page.goto('/new.html')
  await fillBulletinForm(page, { ...opts, title })
  await page.click('#publish-btn')
  const id = await idFromDetailUrl(page)
  return { id, title }
}
