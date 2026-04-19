import React, { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)

  function validate() {
    if (!name.trim()) return 'Please enter your name'
    if (!email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return 'Please enter a valid email'
    if (!message.trim()) return 'Please enter a message'
    return null
  }

  function handleSubmit(e) {
    e.preventDefault()
    const err = validate()
    if (err) return setStatus({ type: 'error', text: err })
    setStatus({ type: 'sending', text: 'Sending...' })

    // Simulate send (no backend route provided). Replace with API call if available.
    setTimeout(() => {
      setStatus({ type: 'success', text: 'Message sent — thank you!' })
      setName('')
      setEmail('')
      setMessage('')
    }, 800)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        <h2>Contact Us</h2>
        <p className="contact-sub">Have a question or want to partner? Drop us a note and we'll get back to you.</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input value={name} onChange={e => setName(e.target.value)} />
          </label>

          <label>
            Email
            <input value={email} onChange={e => setEmail(e.target.value)} />
          </label>

          <label>
            Message
            <textarea value={message} onChange={e => setMessage(e.target.value)} rows={6} />
          </label>

          <div style={{ marginTop: 8 }}>
            <button className="primary" type="submit">Send Message</button>
          </div>

          {status && (
            <div style={{ marginTop: 10, color: status.type === 'error' ? '#ffdddd' : '#d1ffd6' }}>
              {status.text}
            </div>
          )}
        </form>

      </div>
    </section>
  )
}
