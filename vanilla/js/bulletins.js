const STORAGE_KEY = 'bulletin-board-vanilla:bulletins'

export const STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
}

function daysFromNow(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

function seedData() {
  return [
    {
      id: crypto.randomUUID(),
      title: 'Welcome to the new bulletin board',
      body: 'This is our new bulletin board system. Post announcements, updates, and notices here for everyone to see.',
      imageDataUrl: null,
      status: STATUS.PUBLISHED,
      createdAt: daysFromNow(-10),
      publishedAt: daysFromNow(-10),
      expirationDate: daysFromNow(20),
    },
    {
      id: crypto.randomUUID(),
      title: 'Scheduled maintenance this weekend',
      body: 'The system will be down for maintenance from Saturday 10pm to Sunday 2am.',
      imageDataUrl: null,
      status: STATUS.PUBLISHED,
      createdAt: daysFromNow(-3),
      publishedAt: daysFromNow(-3),
      expirationDate: daysFromNow(-1),
    },
    {
      id: crypto.randomUUID(),
      title: 'Draft: upcoming town hall',
      body: 'Notes for the upcoming town hall meeting. Still gathering agenda items.',
      imageDataUrl: null,
      status: STATUS.DRAFT,
      createdAt: daysFromNow(-1),
      publishedAt: null,
      expirationDate: daysFromNow(30),
    },
  ]
}

function readAll() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    const seeded = seedData()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded))
    return seeded
  }
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function writeAll(bulletins) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bulletins))
}

export function getAllBulletins() {
  return readAll().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export function getBulletinById(id) {
  return readAll().find((b) => b.id === id) || null
}

export function createBulletin({ title, body, imageDataUrl, expirationDate }) {
  const bulletins = readAll()
  const bulletin = {
    id: crypto.randomUUID(),
    title,
    body,
    imageDataUrl: imageDataUrl || null,
    status: STATUS.DRAFT,
    createdAt: new Date().toISOString(),
    publishedAt: null,
    expirationDate,
  }
  bulletins.push(bulletin)
  writeAll(bulletins)
  return bulletin
}

export function updateBulletin(id, { title, body, imageDataUrl, expirationDate }) {
  const bulletins = readAll()
  const index = bulletins.findIndex((b) => b.id === id)
  if (index === -1) return null
  bulletins[index] = {
    ...bulletins[index],
    title,
    body,
    imageDataUrl: imageDataUrl || null,
    expirationDate,
  }
  writeAll(bulletins)
  return bulletins[index]
}

export function publishBulletin(id) {
  const bulletins = readAll()
  const index = bulletins.findIndex((b) => b.id === id)
  if (index === -1) return null
  bulletins[index] = {
    ...bulletins[index],
    status: STATUS.PUBLISHED,
    publishedAt: new Date().toISOString(),
  }
  writeAll(bulletins)
  return bulletins[index]
}

export function deleteBulletin(id) {
  const bulletins = readAll().filter((b) => b.id !== id)
  writeAll(bulletins)
}

export function isExpired(bulletin) {
  if (!bulletin.expirationDate) return false
  return new Date(bulletin.expirationDate) < new Date()
}

export function paginate(items, page, pageSize) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const currentPage = Math.min(Math.max(1, page), totalPages)
  const start = (currentPage - 1) * pageSize
  return {
    items: items.slice(start, start + pageSize),
    page: currentPage,
    totalPages,
    totalItems: items.length,
  }
}
