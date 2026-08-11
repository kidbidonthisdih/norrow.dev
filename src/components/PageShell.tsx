import { Link, NavLink, Outlet } from 'react-router-dom'
import { MeshBackground } from './MeshBackground'
import { Header } from './Header'

const FOOTER = {
  product: [
    { to: '/#build', label: 'What you can build' },
    { to: '/#features', label: 'Features' },
    { to: '/#pricing', label: 'Pricing' },
    { to: '/', label: 'Get started' },
  ],
  resources: [
    { to: '/docs', label: 'Docs' },
    { to: '/templates', label: 'Templates' },
    { to: '/community', label: 'Community' },
    { to: '/support', label: 'Support' },
  ],
  legal: [
    { to: '/privacy', label: 'Privacy Policy' },
    { to: '/terms', label: 'Terms of Service' },
    { to: '/eula', label: 'EULA' },
    { to: '/cookies', label: 'Cookie Policy' },
    { to: '/dpa', label: 'Data Processing' },
  ],
  company: [
    { to: '/about', label: 'About' },
    { to: '/careers', label: 'Careers' },
    { to: '/contact', label: 'Contact' },
    { to: '/security', label: 'Security' },
    { to: '/enterprise', label: 'Enterprise' },
  ],
}

export function PageShell({ home = false }: { home?: boolean }) {
  return (
    <div className={`app${home ? '' : ' app-page'}`} id="top">
      <MeshBackground />
      <div className="landing">
        <Header />
        <main>{home ? <Outlet /> : <div className="page-main"><Outlet /></div>}</main>
        <SiteFooter />
      </div>
    </div>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner reveal is-in">
        <div className="footer-brand">
          <Link className="brand" to="/" aria-label="norrow home">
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
          <p>Build apps &amp; websites by chatting with AI.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          {(
            [
              ['Product', FOOTER.product],
              ['Resources', FOOTER.resources],
              ['Legal', FOOTER.legal],
              ['Company', FOOTER.company],
            ] as const
          ).map(([title, links]) => (
            <div className="footer-col" key={title}>
              <h3>{title}</h3>
              <ul>
                {links.map((l) => (
                  <li key={l.to + l.label}>
                    <NavLink to={l.to}>{l.label}</NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Norrow. All rights reserved.</p>
        <div className="footer-legal-inline">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/eula">EULA</Link>
          <Link to="/cookies">Cookies</Link>
        </div>
      </div>
    </footer>
  )
}
