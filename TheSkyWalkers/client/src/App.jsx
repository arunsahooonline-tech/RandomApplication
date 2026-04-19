import React, { useState } from 'react'
import Banner from './components/Banner'
import Admin from './components/Admin'
import About from './components/About'
import Destinations from './components/Destinations'
import Contact from './components/Contact'

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [passwordInput, setPasswordInput] = useState('')
  const [authError, setAuthError] = useState(null)

  const handlePasswordSubmit = () => {
    const expect = 'Admin@1234'
    if (passwordInput === expect) {
      setShowAdmin(true)
      setShowPasswordModal(false)
      setPasswordInput('')
      setAuthError(null)
    } else {
      setAuthError('Incorrect password')
    }
  }

  return (
    <div>
      <header className="site-header">
        <div className="site-top">
          <div className="logo">The Sky Walkers</div>

          <nav className="site-nav" aria-label="Main navigation">
            <a href="#destinations">Destinations</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <div>
            <button
              className="cta-button"
              onClick={() => {
                if (showAdmin) return setShowAdmin(false)
                setPasswordInput('')
                setAuthError(null)
                setShowPasswordModal(true)
              }}
            >
              {showAdmin ? 'Close Admin' : 'Open Admin'}
            </button>
          </div>
        </div>

        <div className="header-banner">
          <div className="header-banner-content">
            <h1>Explore the world from above</h1>
            <p>Curated trips, high-altitude views, and experiences you'll never forget.</p>
            <div style={{ marginTop: 12 }}>
              <button className="primary">Get Started</button>
            </div>
          </div>
        </div>
      </header>

      {showPasswordModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal" role="document">
            <h3>Admin Access</h3>
            <p>Enter password to open admin panel.</p>
            <input
              className="password-input"
              type="password"
              placeholder="Password"
              value={passwordInput}
              onChange={e => setPasswordInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handlePasswordSubmit()
                }
              }}
            />
            {authError && <div style={{ color: '#ffdddd', marginTop: 8 }}>{authError}</div>}
            <div className="modal-actions">
              <button
                className="primary"
                onClick={() => handlePasswordSubmit()}
              >
                Unlock
              </button>
              <button
                className="cta-button"
                onClick={() => {
                  setShowPasswordModal(false)
                  setPasswordInput('')
                  setAuthError(null)
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="app-main">
    <Banner />
    <Destinations />
    <About />
    <Contact />
        {showAdmin && <Admin />}
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap',justifyContent:'center'}}>
            <div className="footer-name">The Sky Walkers</div>
            <div className="footer-links">
              <a href="#privacy" style={{color:'inherit',textDecoration:'underline',marginRight:12}}>Privacy</a>
              <a href="#terms" style={{color:'inherit',textDecoration:'underline'}}>Terms</a>
            </div>
          </div>
          <div style={{display:'flex',gap:12,alignItems:'center',justifyContent:'center'}}>
            <div className="footer-copy">© {new Date().getFullYear()} The Sky Walkers. All rights reserved.</div>
            <div className="footer-social" aria-hidden>
              <a href="#" style={{color:'inherit',marginLeft:8,display:'inline-block'}} title="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 5.924c-.64.284-1.328.476-2.048.56.736-.44 1.296-1.136 1.56-1.968-.688.408-1.456.704-2.272.864C18.84 4.56 17.744 4 16.528 4c-1.888 0-3.424 1.536-3.424 3.424 0 .272.032.536.088.792C9.728 8.032 6.3 6.256 4.18 3.56c-.296.512-.464 1.104-.464 1.736 0 1.2.612 2.256 1.544 2.872-.568-.016-1.104-.176-1.568-.432v.04c0 1.672 1.192 3.064 2.776 3.376-.288.08-.592.12-.904.12-.224 0-.44-.024-.656-.064.444 1.384 1.72 2.392 3.232 2.424C7.4 17.68 5.6 18.352 3.632 18.352c-.36 0-.712-.016-1.056-.064C2.856 19.32 4.328 20 6.02 20c7.224 0 11.184-5.984 11.184-11.184 0-.176-.004-.352-.012-.528.768-.56 1.432-1.264 1.96-2.064z" fill="currentColor"/></svg>
              </a>
              <a href="#" style={{color:'inherit',marginLeft:8,display:'inline-block'}} title="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zm6.5-.9a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1z" fill="currentColor"/></svg>
              </a>
              <a href="#" style={{color:'inherit',marginLeft:8,display:'inline-block'}} title="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07c0 4.99 3.66 9.12 8.44 9.93v-7.03H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.76-1.61 1.54v1.85h2.74l-.44 2.9h-2.3v7.03C18.34 21.19 22 17.06 22 12.07z" fill="currentColor"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
