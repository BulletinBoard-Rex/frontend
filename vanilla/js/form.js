import { createBulletin, getBulletin, publishBulletin, toAbsoluteImageUrl, updateBulletin } from './api.js'
import { getQueryParam } from './utils.js'

const id = getQueryParam('id')
const isEdit = Boolean(id)

const $title = $('#title')
const $body = $('#body')
const $expirationDate = $('#expirationDate')
const $image = $('#image')
const $imagePreview = $('#image-preview')
const $errorAlert = $('#error-alert')
const $notFound = $('#not-found')
const $form = $('#bulletin-form')

let selectedImageFile = null

function todayPlusOneMonth() {
  const d = new Date()
  d.setMonth(d.getMonth() + 1)
  return d.toISOString().slice(0, 10)
}

function showImagePreview(url) {
  $imagePreview.attr('src', url).removeClass('d-none')
}

function init() {
  if (!isEdit) {
    $expirationDate.val(todayPlusOneMonth())
    return
  }

  getBulletin(id)
    .done((bulletin) => {
      $title.val(bulletin.title)
      $body.val(bulletin.body)
      $expirationDate.val(bulletin.expirationDate)
      if (bulletin.imageUrl) {
        showImagePreview(toAbsoluteImageUrl(bulletin.imageUrl))
      }
    })
    .fail((xhr) => {
      if (xhr.status === 404) {
        $notFound.removeClass('d-none')
        $form.addClass('d-none')
      }
    })
}

function validate() {
  if (!$title.val().trim()) return 'Title is required.'
  if (!$expirationDate.val()) return 'Expiration date is required.'
  return ''
}

function showError(message) {
  $errorAlert.text(message).removeClass('d-none')
}

$image.on('change', function () {
  const file = this.files[0]
  if (!file) return
  selectedImageFile = file
  const reader = new FileReader()
  reader.onload = (e) => showImagePreview(e.target.result)
  reader.readAsDataURL(file)
})

function saveBulletin() {
  const payload = {
    title: $title.val().trim(),
    body: $body.val().trim(),
    expirationDate: $expirationDate.val(),
    image: selectedImageFile,
  }
  return isEdit ? updateBulletin(id, payload) : createBulletin(payload)
}

$('#save-draft-btn').on('click', () => {
  const validationError = validate()
  if (validationError) {
    showError(validationError)
    return
  }
  saveBulletin()
    .done((bulletin) => {
      window.location.href = `detail.html?id=${encodeURIComponent(bulletin.id)}`
    })
    .fail(() => showError('Failed to save bulletin.'))
})

$('#publish-btn').on('click', () => {
  const validationError = validate()
  if (validationError) {
    showError(validationError)
    return
  }
  saveBulletin()
    .then((bulletin) => publishBulletin(bulletin.id).then(() => bulletin))
    .then(
      (bulletin) => {
        window.location.href = `detail.html?id=${encodeURIComponent(bulletin.id)}`
      },
      () => showError('Failed to publish bulletin.')
    )
})

$('#cancel-btn').on('click', () => {
  window.history.back()
})

init()
