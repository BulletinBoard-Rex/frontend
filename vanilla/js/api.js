const API_BASE_URL = window.API_BASE_URL || 'http://localhost:8080'

export function toAbsoluteImageUrl(imageUrl) {
  if (!imageUrl) return null
  return `${API_BASE_URL}${imageUrl}`
}

export function listBulletins(page, size) {
  return $.ajax({
    url: `${API_BASE_URL}/api/bulletins`,
    method: 'GET',
    data: { page, size },
  })
}

export function getBulletin(id) {
  return $.ajax({
    url: `${API_BASE_URL}/api/bulletins/${encodeURIComponent(id)}`,
    method: 'GET',
  })
}

function toFormData({ title, body, expirationDate, image }) {
  const formData = new FormData()
  formData.append('title', title)
  formData.append('body', body || '')
  formData.append('expirationDate', expirationDate)
  if (image) {
    formData.append('image', image)
  }
  return formData
}

export function createBulletin(payload) {
  return $.ajax({
    url: `${API_BASE_URL}/api/bulletins`,
    method: 'POST',
    data: toFormData(payload),
    processData: false,
    contentType: false,
  })
}

export function updateBulletin(id, payload) {
  return $.ajax({
    url: `${API_BASE_URL}/api/bulletins/${encodeURIComponent(id)}`,
    method: 'PUT',
    data: toFormData(payload),
    processData: false,
    contentType: false,
  })
}

export function publishBulletin(id) {
  return $.ajax({
    url: `${API_BASE_URL}/api/bulletins/${encodeURIComponent(id)}/publish`,
    method: 'POST',
  })
}

export function deleteBulletin(id) {
  return $.ajax({
    url: `${API_BASE_URL}/api/bulletins/${encodeURIComponent(id)}`,
    method: 'DELETE',
  })
}
