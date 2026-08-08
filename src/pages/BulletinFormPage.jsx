import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  createBulletin,
  getBulletinById,
  publishBulletin,
  updateBulletin,
} from '../data/bulletins.js'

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

function BulletinFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const initialBulletin = isEdit ? getBulletinById(id) : null
  const notFound = isEdit && !initialBulletin

  const [title, setTitle] = useState(initialBulletin?.title ?? '')
  const [body, setBody] = useState(initialBulletin?.body ?? '')
  const [expirationDate, setExpirationDate] = useState(
    initialBulletin ? initialBulletin.expirationDate.slice(0, 10) : todayPlusOneMonth(),
  )
  const [imageDataUrl, setImageDataUrl] = useState(initialBulletin?.imageDataUrl ?? null)
  const [error, setError] = useState('')

  async function handleImageChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const dataUrl = await fileToDataUrl(file)
    setImageDataUrl(dataUrl)
  }

  function validate() {
    if (!title.trim()) return 'Title is required.'
    if (!expirationDate) return 'Expiration date is required.'
    return ''
  }

  function saveBulletin() {
    const payload = { title: title.trim(), body: body.trim(), imageDataUrl, expirationDate }
    if (isEdit) {
      return updateBulletin(id, payload)
    }
    return createBulletin(payload)
  }

  function handleSaveDraft(e) {
    e.preventDefault()
    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }
    const bulletin = saveBulletin()
    navigate(`/bulletins/${bulletin.id}`)
  }

  function handlePublish(e) {
    e.preventDefault()
    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }
    const bulletin = saveBulletin()
    publishBulletin(bulletin.id)
    navigate(`/bulletins/${bulletin.id}`)
  }

  if (notFound) {
    return <p className="text-danger">Bulletin not found.</p>
  }

  return (
    <div>
      <h1 className="h3 mb-3">{isEdit ? 'Edit Bulletin' : 'New Bulletin'}</h1>
      <form>
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="mb-3">
          <label className="form-label" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="body">
            Body
          </label>
          <textarea
            id="body"
            className="form-control"
            rows={6}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="expirationDate">
            Expiration Date
          </label>
          <input
            id="expirationDate"
            type="date"
            className="form-control"
            style={{ maxWidth: 220 }}
            value={expirationDate}
            onChange={(e) => setExpirationDate(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="image">
            Image
          </label>
          <input
            id="image"
            type="file"
            accept="image/*"
            className="form-control"
            onChange={handleImageChange}
          />
          {imageDataUrl && (
            <img
              src={imageDataUrl}
              alt="Preview"
              className="img-thumbnail mt-2"
              style={{ maxHeight: 160 }}
            />
          )}
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary" onClick={handleSaveDraft}>
            Save as Draft
          </button>
          <button className="btn btn-primary" onClick={handlePublish}>
            Publish
          </button>
          <button className="btn btn-link" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default BulletinFormPage
