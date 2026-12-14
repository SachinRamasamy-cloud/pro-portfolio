import { Link } from 'react-router-dom'
import PageSeo from '../components/PageSeo'
import { capabilities as SERVICES } from '../data/profile'

const ENGAGEMENT_STEPS = ['Understand the underlying problem', 'Define architecture and trade-offs', 'Implement and validate the solution', 'Document limitations and maintainability']

const SERVICE_FAQ = [
  { q: 'How do I choose an architecture?', a: 'Start with the requirements and constraints, then choose technologies suited to the problem.' },
  { q: 'What systems do I explore?', a: 'Full-stack applications, adaptive learning, API infrastructure, distributed systems and compiler design.' },
  { q: 'How do I assess reliability?', a: 'Use targeted tests, explicit failure scenarios and documented validation evidence.' },
]

export default function ServicesPage() {
  return (
    <>
      <PageSeo
        title="Capabilities | Sachin Portfolio"
        description="Engineering capabilities across full-stack applications, backend systems and applied algorithms."
        path="/capabilities"
      />
      <section className="bg-surface/40 px-6 pb-14 pt-20 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-border bg-white p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Capabilities</p>
          <h1 className="mt-3 font-display text-4xl text-text-primary md:text-6xl">Engineering Capabilities</h1>
          <p className="mt-5 max-w-3xl text-text-secondary">
            A problem-driven approach to application architecture, backend systems and applied algorithms.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl grid gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <article key={service.title} className="interactive-panel rounded-xl border border-border bg-white p-6">
              <h2 className="font-display text-3xl text-text-primary">{service.title}</h2>
              <p className="mt-3 text-text-secondary">{service.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-text-secondary">
                {service.includes.map((item) => (
                  <li key={item}>
                    <i className="fa-solid fa-check mr-2 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface/40 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl grid gap-8 md:grid-cols-2">
          <article className="rounded-xl border border-border bg-white p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Workflow</p>
            <h3 className="mt-3 font-display text-4xl text-text-primary">How I Approach Engineering</h3>
            <ol className="mt-5 space-y-3 text-text-secondary">
              {ENGAGEMENT_STEPS.map((step, index) => (
                <li key={step}>
                  <span className="mr-2 font-semibold text-accent">{index + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </article>

          <article className="rounded-xl border border-border bg-white p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-accent">FAQ</p>
            <h3 className="mt-3 font-display text-4xl text-text-primary">Engineering Approach</h3>
            <div className="mt-5 space-y-4">
              {SERVICE_FAQ.map((item) => (
                <div key={item.q} className="rounded-lg border border-border bg-surface p-4">
                  <p className="font-medium text-text-primary">{item.q}</p>
                  <p className="mt-2 text-sm text-text-secondary">{item.a}</p>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="mx-auto mt-10 max-w-6xl flex flex-wrap gap-3">
          <Link to="/contact" className="btn-primary">
            <i className="fa-regular fa-message mr-2" aria-hidden="true" />
            Discuss Opportunities
          </Link>
          <Link to="/projects" className="btn-secondary">
            <i className="fa-solid fa-layer-group mr-2" aria-hidden="true" />
            View Engineering Projects
          </Link>
        </div>
      </section>
    </>
  )
}
