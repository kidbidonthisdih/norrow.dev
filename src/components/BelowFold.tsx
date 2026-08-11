import { Link } from 'react-router-dom'
import { Reveal } from './Reveal'

const BUILDS = [
  {
    title: 'Websites',
    desc: 'Landing pages, marketing sites, and portfolios — designed, coded, and ready to publish.',
  },
  {
    title: 'Full-stack apps',
    desc: 'Auth, databases, APIs, and dashboards generated together so you ship working products.',
  },
  {
    title: 'Prototypes',
    desc: 'Turn a rough idea into an interactive prototype in minutes, then iterate by chatting.',
  },
  {
    title: 'Internal tools',
    desc: 'Admin panels, CRMs, and ops tools tailored to your workflow without starting from scratch.',
  },
]

const POWERS = [
  {
    title: 'Product managers',
    desc: 'Go from insight to prototype in hours and test ideas with your team before the day is over.',
  },
  {
    title: 'Entrepreneurs',
    desc: 'Launch a full business in days, not months — from landing page to product in one flow.',
  },
  {
    title: 'Marketers',
    desc: 'Spin up high-performing campaign pages in hours, with SEO and hosting built in.',
  },
  {
    title: 'Agencies',
    desc: 'Deliver more projects, faster, without scaling headcount or stitching tools together.',
  },
]

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    blurb: 'Start building and hosting for free.',
    features: [
      'Public & private projects',
      '1M tokens / month',
      '300K daily token limit',
      'Website hosting',
      'Unlimited databases',
    ],
    cta: 'Get started',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$25',
    period: 'per month',
    blurb: 'For builders who ship every day.',
    features: [
      '10M tokens / month',
      'No daily token limit',
      'Custom domains',
      'Unused tokens roll over',
      'SEO boosting',
      'No branding on sites',
    ],
    cta: 'Upgrade to Pro',
    featured: true,
  },
  {
    name: 'Teams',
    price: '$30',
    period: 'per member / mo',
    blurb: 'Collaborate with shared controls.',
    features: [
      'Everything in Pro',
      'Centralized billing',
      'Team access management',
      'Admin controls',
      'Org-wide sharing',
      'Design system prompts',
    ],
    cta: 'Start a team',
    featured: false,
  },
]

export function BelowFold() {
  return (
    <div className="below">
      <section className="section builds" id="build">
        <Reveal className="section-head">
          <p className="eyebrow">What you can build</p>
          <h2>
            From idea to live product
            <span> in one conversation.</span>
          </h2>
          <p className="section-lead">
            Norrow handles the heavy lifting — generate, design, and ship apps &amp; websites by chatting
            with AI.
          </p>
        </Reveal>

        <div className="build-grid">
          {BUILDS.map((item, i) => (
            <Reveal key={item.title} className="build-card" delay={i * 80}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section powers" id="features">
        <Reveal className="section-head">
          <p className="eyebrow">Built for every role</p>
          <h2>
            Norrow gives you <span>superpowers</span>
          </h2>
          <p className="section-lead">
            From idea to live product, Norrow adapts to the way you work — turning every vision into
            something real &amp; fast.
          </p>
        </Reveal>

        <div className="power-grid">
          {POWERS.map((item, i) => (
            <Reveal key={item.title} className="power-card" delay={i * 70}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section pricing" id="pricing">
        <Reveal className="section-head">
          <p className="eyebrow">Pricing</p>
          <h2>
            Start for free. <span>Upgrade as you go.</span>
          </h2>
          <p className="section-lead">Simple plans that scale with how much you build.</p>
        </Reveal>

        <div className="price-grid">
          {PLANS.map((plan, i) => (
            <Reveal
              key={plan.name}
              className={`price-card${plan.featured ? ' is-featured' : ''}`}
              delay={i * 90}
            >
              {plan.featured ? <span className="price-badge">Most popular</span> : null}
              <h3>{plan.name}</h3>
              <div className="price-amount">
                <span className="price-num">{plan.price}</span>
                <span className="price-period">{plan.period}</span>
              </div>
              <p className="price-blurb">{plan.blurb}</p>
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <button type="button" className={plan.featured ? 'btn-primary price-cta' : 'btn-ghost price-cta'}>
                {plan.cta}
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <Reveal className="cta-inner">
          <h2>Ready to build something amazing?</h2>
          <p>Try it out and start building for free.</p>
          <Link className="btn-primary cta-btn" to="/">
            Build now
          </Link>
        </Reveal>
      </section>
    </div>
  )
}
