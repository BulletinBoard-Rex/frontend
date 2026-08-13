import { listBulletins } from './api.js'
import { formatDate, getQueryParam } from './utils.js'

const PAGE_SIZE = 10

function buildStatusBadge(bulletin) {
  const $badge = $('<span>').addClass('badge')
  if (bulletin.status === 'DRAFT') {
    $badge.addClass('text-bg-secondary').text('Draft')
  } else if (bulletin.expired) {
    $badge.addClass('text-bg-danger').text('Expired')
  } else {
    $badge.addClass('text-bg-success').text('Published')
  }
  return $badge
}

function buildRow(bulletin) {
  const $titleTd = $('<td>').append(
    $('<a>')
      .attr('href', `detail.html?id=${encodeURIComponent(bulletin.id)}`)
      .text(bulletin.title)
  )
  const $statusTd = $('<td>').append(buildStatusBadge(bulletin))
  const $publishedTd = $('<td>').text(formatDate(bulletin.publishedAt))
  const $expiresTd = $('<td>').text(formatDate(bulletin.expirationDate))

  return $('<tr>').append($titleTd, $statusTd, $publishedTd, $expiresTd)
}

function buildPageItem(label, targetPage, { disabled = false, active = false } = {}) {
  const $link = $('<a>')
    .addClass('page-link')
    .attr('href', `index.html?page=${targetPage}`)
    .text(label)
  if (disabled) {
    $link.attr('tabindex', '-1').attr('aria-disabled', 'true')
  }

  return $('<li>')
    .addClass(`page-item${disabled ? ' disabled' : ''}${active ? ' active' : ''}`)
    .append($link)
}

function renderPagination(page, totalPages) {
  const $nav = $('#pagination')
  $nav.empty()
  if (totalPages <= 1) return

  const $list = $('<ul>').addClass('pagination justify-content-center')
  $list.append(buildPageItem('Previous', page - 1, { disabled: page === 1 }))
  for (let p = 1; p <= totalPages; p++) {
    $list.append(buildPageItem(String(p), p, { active: p === page }))
  }
  $list.append(buildPageItem('Next', page + 1, { disabled: page === totalPages }))

  $nav.append($list)
}

function render() {
  const requestedPage = Math.max(1, parseInt(getQueryParam('page') || '1', 10))
  const $tableWrapper = $('#table-wrapper')
  const $emptyMessage = $('#empty-message')
  const $tbody = $('#bulletin-rows')

  listBulletins(requestedPage - 1, PAGE_SIZE).done((response) => {
    if (response.totalElements === 0) {
      $tableWrapper.addClass('d-none')
      $emptyMessage.removeClass('d-none')
      return
    }

    $tableWrapper.removeClass('d-none')
    $emptyMessage.addClass('d-none')

    $tbody.empty()
    response.content.forEach((bulletin) => {
      $tbody.append(buildRow(bulletin))
    })

    renderPagination(response.page + 1, response.totalPages)
  })
}

render()
