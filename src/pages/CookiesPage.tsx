import { Link } from 'react-router-dom'
import { LegalDoc, type LegalSection } from '../components/LegalDoc'

const sections: LegalSection[] = [
  {
    id: 'what',
    title: '1. What are cookies?',
    body: (
      <p>
        Cookies are small text files stored on your device. We also use similar technologies such as
        local storage, pixels, and SDKs (together, &quot;Cookies&quot;) to operate Norrow, remember
        preferences, and understand how the Services are used.
      </p>
    ),
  },
  {
    id: 'types',
    title: '2. Types we use',
    body: (
      <>
        <ul>
          <li>
            <strong>Strictly necessary:</strong> authentication, security, load balancing, fraud
            prevention, and cookie-consent storage. These do not require consent where exempted by
            law.
          </li>
          <li>
            <strong>Functional:</strong> remember theme, locale, and UI preferences.
          </li>
          <li>
            <strong>Analytics:</strong> understand feature usage and performance (e.g., page views,
            errors). Where required, we load these only after consent.
          </li>
          <li>
            <strong>Marketing:</strong> measure campaigns if you opt in. We do not use invasive
            cross-site advertising profiles by default.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'examples',
    title: '3. Examples',
    body: (
      <>
        <ul>
          <li>
            <code>norrow_session</code> — keeps you signed in (necessary)
          </li>
          <li>
            <code>norrow_csrf</code> — protects forms (necessary)
          </li>
          <li>
            <code>norrow_consent</code> — stores cookie choices (necessary)
          </li>
          <li>
            <code>norrow_theme</code> — UI preference (functional)
          </li>
          <li>Analytics IDs — aggregated product analytics (analytics, consent where required)</li>
        </ul>
      </>
    ),
  },
  {
    id: 'manage',
    title: '4. Managing cookies',
    body: (
      <>
        <p>
          You can manage preferences in our cookie banner (where shown) or via browser settings.
          Blocking necessary cookies may break sign-in and core features.
        </p>
        <p>
          For more on personal data, see our <Link to="/privacy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: '5. Duration',
    body: (
      <p>
        Session cookies expire when you close the browser. Persistent cookies remain for the period
        specified (typically 1 day to 24 months) or until you delete them.
      </p>
    ),
  },
  {
    id: 'updates',
    title: '6. Updates',
    body: (
      <p>
        We may update this Cookie Policy as our practices change. The &quot;Last updated&quot; date
        reflects the latest revision.
      </p>
    ),
  },
]

export function CookiesPage() {
  return (
    <LegalDoc
      title="Cookie Policy"
      updated="August 6, 2026"
      summary="How Norrow uses cookies and similar technologies on our site and product."
      sections={sections}
    />
  )
}
