import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

export type LegalSection = {
  id: string
  title: string
  body: ReactNode
}

type LegalDocProps = {
  title: string
  updated: string
  summary: string
  sections: LegalSection[]
}

export function LegalDoc({ title, updated, summary, sections }: LegalDocProps) {
  return (
    <article className="legal-doc">
      <header className="legal-hero">
        <p className="eyebrow">Legal</p>
        <h1>{title}</h1>
        <p className="legal-summary">{summary}</p>
        <p className="legal-updated">Last updated: {updated}</p>
      </header>

      <div className="legal-layout">
        <aside className="legal-toc" aria-label="Table of contents">
          <p>On this page</p>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ul>
          <Link className="legal-back" to="/">
            ← Back to home
          </Link>
        </aside>

        <div className="legal-body">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="legal-section">
              <h2>{s.title}</h2>
              <div className="legal-prose">{s.body}</div>
            </section>
          ))}

          <p className="legal-note">
            These documents are provided for Norrow&apos;s platform. If you have questions, contact{' '}
            <a href="mailto:legal@norrow.dev">legal@norrow.dev</a>.
          </p>
        </div>
      </div>
    </article>
  )
}

type ContentPageProps = {
  eyebrow?: string
  title: string
  lead: string
  children: ReactNode
}

export function ContentPage({ eyebrow = 'Norrow', title, lead, children }: ContentPageProps) {
  return (
    <article className="content-page">
      <header className="content-hero">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="content-lead">{lead}</p>
      </header>
      <div className="content-body">{children}</div>
    </article>
  )
}
