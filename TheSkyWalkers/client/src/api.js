const API_BASE = '' // Vite proxy -> relative paths work

export async function fetchImages() {
  const res = await fetch(`${API_BASE}/api/images`)
  if (!res.ok) throw new Error('Failed to fetch images')
  return res.json()
}

export async function uploadImage(file, title, blog) {
  const fd = new FormData()
  fd.append('file', file)
  fd.append('title', title)
  fd.append('blog', blog)

  const res = await fetch(`${API_BASE}/api/images`, {
    method: 'POST',
    body: fd
  })
  if (!res.ok) throw new Error('Upload failed')
  return res.json()
}
