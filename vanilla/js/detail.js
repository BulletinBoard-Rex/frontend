import { deleteBulletin, getBulletin, publishBulletin, toAbsoluteImageUrl } from './api.js'
import { formatDate, getQueryParam } from './utils.js'

const id = getQueryParam('id')
let bulletin = null

const $notFound = $('#not-found')
const $content = $('#detail-content')
const $publishBtn = $('#publish-btn')
const $editLink = $('#edit-link')
const $deleteBtn = $('#delete-btn')
const $deleteModal = $('#delete-modal')
const $deleteBackdrop = $('#delete-backdrop')
const $cancelDeleteBtn = $('#cancel-delete-btn')
const $confirmDeleteBtn = $('#confirm-delete-btn')
const $deleteConfirmText = $('#delete-confirm-text')

function renderStatusBadge() {
  const $badge = $('#status-badge')
  if (bulletin.status === 'DRAFT') {
    $badge.attr('class', 'badge text-bg-secondary').text('Draft')
  } else if (bulletin.expired) {
    $badge.attr('class', 'badge text-bg-danger').text('Expired')
  } else {
    $badge.attr('class', 'badge text-bg-success').text('Published')
  }
}

function render() {
  if (!bulletin) {
    $notFound.removeClass('d-none')
    $content.addClass('d-none')
    return
  }

  $notFound.addClass('d-none')
  $content.removeClass('d-none')

  document.title = `${bulletin.title} - Bulletin Board`
  $('#bulletin-title').text(bulletin.title)
  renderStatusBadge()

  $('#published-date').text(formatDate(bulletin.publishedAt))
  $('#expiration-date').text(formatDate(bulletin.expirationDate))
  $('#bulletin-body').text(bulletin.body)

  const $image = $('#bulletin-image')
  if (bulletin.imageUrl) {
    $image.attr('src', toAbsoluteImageUrl(bulletin.imageUrl)).removeClass('d-none')
  } else {
    $image.addClass('d-none')
  }

  $publishBtn.toggleClass('d-none', bulletin.status !== 'DRAFT')
  $editLink.attr('href', `edit.html?id=${encodeURIComponent(bulletin.id)}`)
  $deleteConfirmText.text(`Are you sure you want to delete "${bulletin.title}"? This cannot be undone.`)
}

function load() {
  getBulletin(id)
    .done((data) => {
      bulletin = data
      render()
    })
    .fail(() => {
      bulletin = null
      render()
    })
}

$publishBtn.on('click', () => {
  publishBulletin(id).done((updated) => {
    bulletin = updated
    render()
  })
})

function openDeleteModal() {
  $deleteModal.removeClass('d-none').addClass('d-block')
  $deleteBackdrop.removeClass('d-none')
}

function closeDeleteModal() {
  $deleteModal.addClass('d-none').removeClass('d-block')
  $deleteBackdrop.addClass('d-none')
}

$deleteBtn.on('click', openDeleteModal)
$cancelDeleteBtn.on('click', closeDeleteModal)
$confirmDeleteBtn.on('click', () => {
  deleteBulletin(id).done(() => {
    window.location.href = 'index.html'
  })
})

load()
