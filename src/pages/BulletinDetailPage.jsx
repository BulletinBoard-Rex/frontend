import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  STATUS,
  deleteBulletin,
  getBulletinById,
  publishBulletin,
} from '../data/bulletins.js'
import StatusBadge from '../components/StatusBadge.jsx'

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString()
}

function BulletinDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [bulletin, setBulletin] = useState(() => getBulletinById(id))
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)

  function handlePublish() {
    const updated = publishBulletin(id)
    setBulletin(updated)
  }

  function handleDelete() {
    deleteBulletin(id)
    navigate('/bulletins')
  }

  if (!bulletin) {
    return <p className="text-danger">Bulletin not found.</p>
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h1 className="h3 mb-1">{bulletin.title}</h1>
          <StatusBadge bulletin={bulletin} />
        </div>
        <div className="d-flex gap-2">
          {bulletin.status === STATUS.DRAFT && (
            <button className="btn btn-primary btn-sm" onClick={handlePublish}>
              Publish
            </button>
          )}
          <Link to={`/bulletins/${bulletin.id}/edit`} className="btn btn-outline-secondary btn-sm">
            Edit
          </Link>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => setShowConfirmDelete(true)}
          >
            Delete
          </button>
        </div>
      </div>

      <dl className="row">
        <dt className="col-sm-3">Published</dt>
        <dd className="col-sm-9">{formatDate(bulletin.publishedAt)}</dd>
        <dt className="col-sm-3">Expires</dt>
        <dd className="col-sm-9">{formatDate(bulletin.expirationDate)}</dd>
      </dl>

      {bulletin.imageDataUrl && (
        <img
          src={bulletin.imageDataUrl}
          alt=""
          className="img-fluid rounded mb-3"
          style={{ maxHeight: 400 }}
        />
      )}

      <p style={{ whiteSpace: 'pre-wrap' }}>{bulletin.body}</p>

      <Link to="/bulletins">&larr; Back to list</Link>

      {showConfirmDelete && (
        <div className="modal d-block" tabIndex={-1} role="dialog">
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Delete bulletin?</h5>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete "{bulletin.title}"? This cannot be undone.</p>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowConfirmDelete(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {showConfirmDelete && <div className="modal-backdrop show"></div>}
    </div>
  )
}

export default BulletinDetailPage
