import { createBulletin, getBulletinById, publishBulletin, updateBulletin } from './bulletins.js'
import { getQueryParam } from './utils.js'

const id = getQueryParam('id')
const isEdit = Boolean(id)

const titleInput = document.getElementById('title')
const bodyInput = document.getElementById('body')
const expirationInput = document.getElementById('expirationDate')
const imageInput = document.getElementById('image')
const imagePreview = document.getElementById('image-preview')
const errorAlert = document.getElementById('error-alert')
const notFoundEl = document.getElementById('not-found')
const formEl = document.getElementById('bulletin-form')

let imageDataUrl = null

function todayPlusOneMonth() {
  const d = new Date()
  d.setMonth(d.getMonth() + 1)
  return d.toISOString().slice(0, 10)
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function showImagePreview(dataUrl) {
  imagePreview.src = dataUrl
  imagePreview.classList.remove('d-none')
}

function init() {
  if (!isEdit) {
    expirationInput.value = todayPlusOneMonth()
    return
  }

  const bulletin = getBulletinById(id)
  if (!bulletin) {
    notFoundEl.classList.remove('d-none')
    formEl.classList.add('d-none')
    return
  }

  titleInput.value = bulletin.title
  bodyInput.value = bulletin.body
  expirationInput.value = bulletin.expirationDate.slice(0, 10)
  imageDataUrl = bulletin.imageDataUrl
  if (imageDataUrl) showImagePreview(imageDataUrl)
}

function validate() {
  if (!titleInput.value.trim()) return 'Title is required.'
  if (!expirationInput.value) return 'Expiration date is required.'
  return ''
}

function showError(message) {
  errorAlert.textContent = message
  errorAlert.classList.remove('d-none')
}

function saveBulletin() {
  const payload = {
    title: titleInput.value.trim(),
    body: bodyInput.value.trim(),
    imageDataUrl,
    expirationDate: expirationInput.value,
  }
  return isEdit ? updateBulletin(id, payload) : createBulletin(payload)
}

imageInput.addEventListener('change', async (e) => {
  const file = e.target.files[0]
  if (!file) return
  imageDataUrl = await fileToDataUrl(file)
  showImagePreview(imageDataUrl)
})

document.getElementById('save-draft-btn').addEventListener('click', () => {
  const validationError = validate()
  if (validationError) {
    showError(validationError)
    return
  }
  const bulletin = saveBulletin()
  window.location.href = `detail.html?id=${encodeURIComponent(bulletin.id)}`
})

document.getElementById('publish-btn').addEventListener('click', () => {
  const validationError = validate()
  if (validationError) {
    showError(validationError)
    return
  }
  const bulletin = saveBulletin()
  publishBulletin(bulletin.id)
  window.location.href = `detail.html?id=${encodeURIComponent(bulletin.id)}`
})

document.getElementById('cancel-btn').addEventListener('click', () => {
  window.history.back()
})

init()
