import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getAllBulletins, paginate } from '../data/bulletins.js'
import StatusBadge from '../components/StatusBadge.jsx'
import Pagination from '../components/Pagination.jsx'

const PAGE_SIZE = 10

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString()
}

function BulletinListPage() {
  const [bulletins] = useState(() => getAllBulletins())
  const [searchParams, setSearchParams] = useSearchParams()
  const page = parseInt(searchParams.get('page') || '1', 10)

  const { items, totalPages } = useMemo(
    () => paginate(bulletins, page, PAGE_SIZE),
    [bulletins, page],
  )

  function handlePageChange(newPage) {
    setSearchParams({ page: String(newPage) })
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Bulletins</h1>
        <Link to="/bulletins/new" className="btn btn-primary">
          New Bulletin
        </Link>
      </div>

      {bulletins.length === 0 ? (
        <p className="text-muted">No bulletins yet. Create the first one.</p>
      ) : (
        <>
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Published</th>
                <th>Expires</th>
              </tr>
            </thead>
            <tbody>
              {items.map((b) => (
                <tr key={b.id}>
                  <td>
                    <Link to={`/bulletins/${b.id}`}>{b.title}</Link>
                  </td>
                  <td>
                    <StatusBadge bulletin={b} />
                  </td>
                  <td>{formatDate(b.publishedAt)}</td>
                  <td>{formatDate(b.expirationDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </>
      )}
    </div>
  )
}

export default BulletinListPage
