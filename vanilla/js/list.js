import { STATUS, getAllBulletins, isExpired, paginate } from './bulletins.js'
import { formatDate, getQueryParam } from './utils.js'

const PAGE_SIZE = 10

function buildStatusBadge(bulletin) {
  const span = document.createElement('span')
  if (bulletin.status === STATUS.DRAFT) {
    span.className = 'badge text-bg-secondary'
    span.textContent = 'Draft'
  } else if (isExpired(bulletin)) {
    span.className = 'badge text-bg-danger'
    span.textContent = 'Expired'
  } else {
    span.className = 'badge text-bg-success'
    span.textContent = 'Published'
  }
  return span
}

function buildRow(bulletin) {
  const tr = document.createElement('tr')

  const titleTd = document.createElement('td')
  const link = document.createElement('a')
  link.href = `detail.html?id=${encodeURIComponent(bulletin.id)}`
  link.textContent = bulletin.title
  titleTd.appendChild(link)

  const statusTd = document.createElement('td')
  statusTd.appendChild(buildStatusBadge(bulletin))

  const publishedTd = document.createElement('td')
  publishedTd.textContent = formatDate(bulletin.publishedAt)

  const expiresTd = document.createElement('td')
  expiresTd.textContent = formatDate(bulletin.expirationDate)

  tr.append(titleTd, statusTd, publishedTd, expiresTd)
  return tr
}

function buildPageItem(label, targetPage, { disabled = false, active = false } = {}) {
  const li = document.createElement('li')
  li.className = `page-item${disabled ? ' disabled' : ''}${active ? ' active' : ''}`
  const a = document.createElement('a')
  a.className = 'page-link'
  a.href = `index.html?page=${targetPage}`
  a.textContent = label
  if (disabled) {
    a.setAttribute('tabindex', '-1')
    a.setAttribute('aria-disabled', 'true')
  }
  li.appendChild(a)
  return li
}

function renderPagination(page, totalPages) {
  const nav = document.getElementById('pagination')
  nav.innerHTML = ''
  if (totalPages <= 1) return

  const ul = document.createElement('ul')
  ul.className = 'pagination justify-content-center'

  ul.appendChild(buildPageItem('Previous', page - 1, { disabled: page === 1 }))
  for (let p = 1; p <= totalPages; p++) {
    ul.appendChild(buildPageItem(String(p), p, { active: p === page }))
  }
  ul.appendChild(buildPageItem('Next', page + 1, { disabled: page === totalPages }))

  nav.appendChild(ul)
}

function render() {
  const bulletins = getAllBulletins()
  const requestedPage = parseInt(getQueryParam('page') || '1', 10)
  const { items, page, totalPages } = paginate(bulletins, requestedPage, PAGE_SIZE)

  const tableWrapper = document.getElementById('table-wrapper')
  const emptyMessage = document.getElementById('empty-message')
  const tbody = document.getElementById('bulletin-rows')

  if (bulletins.length === 0) {
    tableWrapper.classList.add('d-none')
    emptyMessage.classList.remove('d-none')
    return
  }

  tableWrapper.classList.remove('d-none')
  emptyMessage.classList.add('d-none')

  tbody.innerHTML = ''
  for (const bulletin of items) {
    tbody.appendChild(buildRow(bulletin))
  }

  renderPagination(page, totalPages)
}

render()
