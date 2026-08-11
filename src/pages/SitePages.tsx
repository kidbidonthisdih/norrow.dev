import { Link } from 'react-router-dom'
import { ContentPage } from '../components/LegalDoc'

export function DocsPage() {
  return (
    <ContentPage
      eyebrow="Resources"
      title="Documentation"
      lead="Everything you need to prompt, ship, and scale projects on Norrow."
    >
      <div className="card-grid">
        {[
          ['Getting started', 'Create an account, write your first prompt, and publish a preview.'],
          ['Prompting guide', 'Patterns for UI, data models, auth, and iterating safely.'],
          ['Imports', 'Bring designs from Figma or repositories from GitHub.'],
          ['Hosting & domains', 'Connect a custom domain and configure SEO basics.'],
          ['Teams', 'Invite collaborators, manage roles, and share design-system prompts.'],
          ['API & tokens', 'Understand token usage, limits, and billing cycles.'],
        ].map(([t, d]) => (
          <div className="info-card" key={t}>
            <h2>{t}</h2>
            <p>{d}</p>
          </div>
        ))}
      </div>
      <p className="content-cta">
        Need help? Visit <Link to="/support">Support</Link> or email{' '}
        <a href="mailto:support@norrow.dev">support@norrow.dev</a>.
      </p>
    </ContentPage>
  )
}

export function TemplatesPage() {
  return (
    <ContentPage
      eyebrow="Resources"
      title="Templates"
      lead="Start faster with curated starters for marketing sites, dashboards, and SaaS apps."
    >
      <div className="card-grid">
        {[
          ['SaaS marketing', 'Hero, pricing, FAQ, and blog-ready layout.'],
          ['Admin dashboard', 'Charts, tables, and auth-ready shell.'],
          ['Portfolio', 'Project grid, case studies, and contact form.'],
          ['Internal tool', 'CRUD views with role-based access scaffolding.'],
        ].map(([t, d]) => (
          <div className="info-card" key={t}>
            <h2>{t}</h2>
            <p>{d}</p>
            <Link className="text-link" to="/">
              Use template →
            </Link>
          </div>
        ))}
      </div>
    </ContentPage>
  )
}

export function CommunityPage() {
  return (
    <ContentPage
      eyebrow="Resources"
      title="Community"
      lead="Learn with other builders, share prompts, and get inspired."
    >
      <div className="card-grid">
        {[
          ['Discord', 'Chat with builders, ask questions, and share launches.'],
          ['Showcase', 'See what the community has shipped with Norrow.'],
          ['Events', 'Office hours, build challenges, and AMAs.'],
        ].map(([t, d]) => (
          <div className="info-card" key={t}>
            <h2>{t}</h2>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </ContentPage>
  )
}

export function SupportPage() {
  return (
    <ContentPage
      eyebrow="Resources"
      title="Support"
      lead="We’re here when you get stuck — from billing to broken builds."
    >
      <div className="card-grid">
        {[
          ['Help center', 'Guides for accounts, tokens, hosting, and teams.'],
          ['Status', 'Live availability for app, preview, and hosting.'],
          ['Contact', 'Email support@norrow.dev — Pro & Teams get priority.'],
        ].map(([t, d]) => (
          <div className="info-card" key={t}>
            <h2>{t}</h2>
            <p>{d}</p>
          </div>
        ))}
      </div>
      <p className="content-cta">
        Enterprise customers: see <Link to="/enterprise">Enterprise</Link> for dedicated support
        options.
      </p>
    </ContentPage>
  )
}

export function AboutPage() {
  return (
    <ContentPage
      eyebrow="Company"
      title="About Norrow"
      lead="We’re building the fastest path from idea to working software."
    >
      <div className="prose-block">
        <p>
          Norrow is an AI-native development platform. Describe what you want — a website, an app, a
          prototype — and iterate in chat until it feels right. We believe great products should start
          as conversations, not empty repos.
        </p>
        <p>
          Our team cares about craft, reliability, and giving builders leverage without locking them
          into a black box. You own your code. We provide the agents, tooling, and infrastructure to
          ship it.
        </p>
      </div>
    </ContentPage>
  )
}

export function CareersPage() {
  return (
    <ContentPage
      eyebrow="Company"
      title="Careers"
      lead="Help us invent how software gets built."
    >
      <div className="card-grid">
        {[
          ['Founding engineer', 'Full-stack · Remote-friendly'],
          ['AI systems', 'Agents, evals, reliability · Remote-friendly'],
          ['Designer', 'Product & brand · Remote-friendly'],
          ['Developer relations', 'Community & content · Remote-friendly'],
        ].map(([t, d]) => (
          <div className="info-card" key={t}>
            <h2>{t}</h2>
            <p>{d}</p>
            <a className="text-link" href="mailto:careers@norrow.dev">
              Apply →
            </a>
          </div>
        ))}
      </div>
    </ContentPage>
  )
}

export function ContactPage() {
  return (
    <ContentPage
      eyebrow="Company"
      title="Contact"
      lead="Sales, support, press, and legal — reach the right team."
    >
      <div className="card-grid">
        {[
          ['General', 'hello@norrow.dev'],
          ['Support', 'support@norrow.dev'],
          ['Sales / Enterprise', 'sales@norrow.dev'],
          ['Privacy', 'privacy@norrow.dev'],
          ['Legal', 'legal@norrow.dev'],
          ['Press', 'press@norrow.dev'],
        ].map(([t, d]) => (
          <div className="info-card" key={t}>
            <h2>{t}</h2>
            <p>
              <a href={`mailto:${d}`}>{d}</a>
            </p>
          </div>
        ))}
      </div>
    </ContentPage>
  )
}

export function SecurityPage() {
  return (
    <ContentPage
      eyebrow="Company"
      title="Security"
      lead="Protecting customer projects and data is foundational to Norrow."
    >
      <div className="prose-block">
        <ul>
          <li>TLS encryption in transit; encryption at rest for primary datastores</li>
          <li>Role-based access, least privilege, and audit-friendly admin controls for Teams</li>
          <li>Isolated project runtimes and continuous dependency monitoring</li>
          <li>Incident response playbooks with customer notification commitments in our DPA</li>
          <li>Employee access limited to what is required to operate and support the Services</li>
        </ul>
        <p>
          Report vulnerabilities to <a href="mailto:security@norrow.dev">security@norrow.dev</a>.
          Review our <Link to="/dpa">DPA</Link> and <Link to="/privacy">Privacy Policy</Link> for
          processing details.
        </p>
      </div>
    </ContentPage>
  )
}

export function EnterprisePage() {
  return (
    <ContentPage
      eyebrow="Company"
      title="Enterprise"
      lead="Security, governance, and scale for organizations building with AI."
    >
      <div className="card-grid">
        {[
          ['SSO & provisioning', 'SAML/OIDC and centralized user management.'],
          ['Admin controls', 'Project visibility, sharing limits, and integration policies.'],
          ['Design systems', 'Package-level prompts that keep every build on-brand.'],
          ['Dedicated support', 'Priority channels and onboarding for your teams.'],
        ].map(([t, d]) => (
          <div className="info-card" key={t}>
            <h2>{t}</h2>
            <p>{d}</p>
          </div>
        ))}
      </div>
      <p className="content-cta">
        Talk to us at <a href="mailto:sales@norrow.dev">sales@norrow.dev</a>.
      </p>
    </ContentPage>
  )
}
