export function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString()
}

export function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name)
}
