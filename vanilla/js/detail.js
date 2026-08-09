import { STATUS, deleteBulletin, getBulletinById, isExpired, publishBulletin } from './bulletins.js'
import { formatDate, getQueryParam } from './utils.js'

const id = getQueryParam('id')
let bulletin = getBulletinById(id)

const notFoundEl = document.getElementById('not-found')
const contentEl = document.getElementById('detail-content')
const publishBtn = document.getElementById('publish-btn')
const editLink = document.getElementById('edit-link')
const deleteBtn = document.getElementById('delete-btn')
const deleteModal = document.getElementById('delete-modal')
const deleteBackdrop = document.getElementById('delete-backdrop')
const cancelDeleteBtn = document.getElementById('cancel-delete-btn')
const confirmDeleteBtn = document.getElementById('confirm-delete-btn')
const deleteConfirmText = document.getElementById('delete-confirm-text')

function renderStatusBadge() {
  const badge = document.getElementById('status-badge')
  if (bulletin.status === STATUS.DRAFT) {
    badge.className = 'badge text-bg-secondary'
    badge.textContent = 'Draft'
  } else if (isExpired(bulletin)) {
    badge.className = 'badge text-bg-danger'
    badge.textContent = 'Expired'
  } else {
    badge.className = 'badge text-bg-success'
    badge.textContent = 'Published'
  }
}

function render() {
  if (!bulletin) {
    notFoundEl.classList.remove('d-none')
    contentEl.classList.add('d-none')
    return
  }

  notFoundEl.classList.add('d-none')
  contentEl.classList.remove('d-none')

  document.title = `${bulletin.title} - Bulletin Board`
  document.getElementById('bulletin-title').textContent = bulletin.title
  renderStatusBadge()

  document.getElementById('published-date').textContent = formatDate(bulletin.publishedAt)
  document.getElementById('expiration-date').textContent = formatDate(bulletin.expirationDate)
  document.getElementById('bulletin-body').textContent = bulletin.body

  const image = document.getElementById('bulletin-image')
  if (bulletin.imageDataUrl) {
    image.src = bulletin.imageDataUrl
    image.classList.remove('d-none')
  } else {
    image.classList.add('d-none')
  }

  publishBtn.classList.toggle('d-none', bulletin.status !== STATUS.DRAFT)
  editLink.href = `edit.html?id=${encodeURIComponent(bulletin.id)}`
  deleteConfirmText.textContent = `Are you sure you want to delete "${bulletin.title}"? This cannot be undone.`
}

publishBtn.addEventListener('click', () => {
  bulletin = publishBulletin(id)
  render()
})

function openDeleteModal() {
  deleteModal.classList.remove('d-none')
  deleteModal.classList.add('d-block')
  deleteBackdrop.classList.remove('d-none')
}

function closeDeleteModal() {
  deleteModal.classList.add('d-none')
  deleteModal.classList.remove('d-block')
  deleteBackdrop.classList.add('d-none')
}

deleteBtn.addEventListener('click', openDeleteModal)
cancelDeleteBtn.addEventListener('click', closeDeleteModal)
confirmDeleteBtn.addEventListener('click', () => {
  deleteBulletin(id)
  window.location.href = 'index.html'
})

render()
