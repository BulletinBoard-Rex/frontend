import { STATUS, isExpired } from '../data/bulletins.js'

function StatusBadge({ bulletin }) {
  if (bulletin.status === STATUS.DRAFT) {
    return <span className="badge text-bg-secondary">Draft</span>
  }
  if (isExpired(bulletin)) {
    return <span className="badge text-bg-danger">Expired</span>
  }
  return <span className="badge text-bg-success">Published</span>
}

export default StatusBadge
