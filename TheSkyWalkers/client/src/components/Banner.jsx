import React, { useEffect, useState } from 'react'
import { fetchImages } from '../api'

export default function Banner() {
  const [images, setImages] = useState([])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    fetchImages().then(setImages).catch(err => console.error(err))
  }, [])

  useEffect(() => {
    if (!images.length) return
    const id = setInterval(() => setIndex(i => (i + 1) % images.length), 5000)
    return () => clearInterval(id)
  }, [images])

  if (!images.length) return <div style={{ padding: 24 }}>No banners yet. Admin can upload images.</div>

  const item = images[index]

  return (
    <div style={{ position: 'relative', height: 420, overflow: 'hidden', background: '#eee' }}>
      <img src={item.url} alt={item.title || 'banner'} style={{ width: '100%', height: '420px', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', left: 20, bottom: 20, color: '#fff', textShadow: '0 0 8px rgba(0,0,0,0.6)' }}>
        <h2 style={{ margin: 0 }}>{item.title}</h2>
        <p style={{ maxWidth: 600 }}>{item.blog}</p>
      </div>

      <div style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: 8 }}>
        <button onClick={() => setIndex(i => (i - 1 + images.length) % images.length)}>◀</button>
        <button onClick={() => setIndex(i => (i + 1) % images.length)}>▶</button>
      </div>
    </div>
  )
}
