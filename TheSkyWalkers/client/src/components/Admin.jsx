import React, { useState, useEffect } from 'react'
import { uploadImage } from '../api'

export default function Admin() {
  const [file, setFile] = useState(null)
  const [title, setTitle] = useState('')
  const [blog, setBlog] = useState('')
  const [status, setStatus] = useState(null)
  const [preview, setPreview] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!file) return setStatus('Please choose a file')
    setStatus('Uploading...')
    try {
      await uploadImage(file, title, blog)
      setStatus('Uploaded successfully — refresh to see')
      setFile(null)
      setTitle('')
      setBlog('')
    } catch (err) {
      console.error(err)
      setStatus('Upload failed')
    }
  }

  useEffect(() => {
    if (!file) {
      setPreview(null)
      return
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  return (
    <section className="admin-section">
      <h2>Admin — upload banner</h2>

      <div className="upload-card">
        <div className="upload-preview">
          {preview ? (
            <img src={preview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div className="upload-placeholder">Image preview</div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="admin-form">
          <label className="file-label">
            Choose image
            <input className="file-input" type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
          </label>

          <label>
            Title
            <input value={title} onChange={e => setTitle(e.target.value)} />
          </label>

          <label>
            Blog text
            <textarea value={blog} onChange={e => setBlog(e.target.value)} rows={6} />
          </label>

          <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
            <button className="primary" type="submit">Upload</button>
            <button type="button" onClick={() => { setFile(null); setTitle(''); setBlog(''); setStatus(null); }} className="cta-button">Clear</button>
          </div>
        </form>
      </div>

      {status && <p style={{ marginTop: 12 }}>{status}</p>}
    </section>
  )
}
