import { Link } from 'react-router-dom'
import PageSeo from '../components/PageSeo'

const SERVICES = [
  {
    title: 'SaaS MVP Development',
    description: 'End-to-end MVP delivery with auth, subscription-ready flow, dashboard, and API integration.',
    includes: ['Requirement Mapping', 'Frontend + Backend Build', 'Deployment Support'],
  },
  {
    title: 'Web App Architecture',
    description: 'Scalable frontend + backend structure with reusable components, modular APIs, and clean database models.',
    includes: ['System Blueprint', 'API Contracts', 'Database Modeling'],
  },
  {
    title: 'Feature Development',
    description: 'New feature implementation, existing codebase improvements, bug fixing, and optimization.',
    includes: ['Feature Upgrades', 'Code Refactors', 'Performance Tuning'],
  },
]

const ENGAGEMENT_STEPS = [
  'Discovery call and scope breakdown',
  'Milestone and estimate planning',
  'Execution with weekly updates',
  'QA, deployment, and handover notes',
]

const SERVICE_FAQ = [
  {
    q: 'Do you work on existing codebases?',
    a: 'Yes. I can join ongoing projects, audit code quality, and ship features without rewriting everything.',
  },
  {
    q: 'Can you handle full product delivery alone?',
    a: 'Yes for many MVPs. For larger scope, I can still own architecture and core modules while coordinating contributors.',
  },
  {
    q: 'Do you provide post-launch support?',
    a: 'Yes. Bug fixes, performance checks, and iterative feature improvements are available after launch.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageSeo
        title="Services | Sachin Portfolio"
        description="Freelance services for SaaS MVP development, web app architecture, feature delivery, and post-launch support."
        path="/services"
      />
      <section className="bg-surface/40 px-6 pb-14 pt-20 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-border bg-white p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Services</p>
          <h1 className="mt-3 font-display text-4xl text-text-primary md:text-6xl">Freelance Services Built For Product Outcomes</h1>
          <p className="mt-5 max-w-3xl text-text-secondary">
            Service offerings focused on helping founders and teams move from idea to working product with production-ready engineering discipline.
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
            <h3 className="mt-3 font-display text-4xl text-text-primary">How Engagement Works</h3>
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
            <h3 className="mt-3 font-display text-4xl text-text-primary">Common Questions</h3>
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
            Start A Service Discussion
          </Link>
          <Link to="/projects" className="btn-secondary">
            <i className="fa-solid fa-layer-group mr-2" aria-hidden="true" />
            View Project Evidence
          </Link>
        </div>
      </section>
    </>
  )
}
