import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AuthModal } from './AuthModal'

const NAV = [
  { label: 'Community', to: '/community' },
  { label: 'Enterprise', to: '/enterprise' },
  { label: 'Templates', to: '/templates' },
  { label: 'Docs', to: '/docs' },
  { label: 'Pricing', to: '/#pricing' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login')

  const openAuthModal = (tab: 'login' | 'signup') => {
    setAuthTab(tab)
    setAuthModalOpen(true)
  }

  return (
    <header className={`site-header ${authModalOpen ? 'modal-open' : ''}`}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="norrow home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2.5 3.5 7v10L12 21.5 20.5 17V7L12 2.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M12 8.2v7.6M8.4 10.5 12 12.4l3.6-1.9"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-word">norrow</span>
        </Link>

        <nav className="main-nav" aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.label}>
                <NavLink to={item.to} onClick={() => setOpen(false)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button 
            type="button" 
            className="btn-ghost header-login"
            onClick={() => openAuthModal('login')}
          >
            Log in
          </button>
          <Link 
            to="/" 
            className="btn-primary header-cta"
            onClick={(e) => {
              e.preventDefault()
              openAuthModal('signup')
            }}
          >
            Get started
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open ? (
        <div className="mobile-nav">
          {NAV.map((item) => (
            <NavLink key={item.label} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <button 
            className="btn-primary mobile-cta" 
            onClick={() => {
              openAuthModal('signup')
              setOpen(false)
            }}
          >
            Get started
          </button>
        </div>
      ) : null}

      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)}
        defaultTab={authTab}
      />
    </header>
  )
}
