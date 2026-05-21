import { Link } from 'react-router-dom'
import Projects from '../Dashboard/Projects'
import PageSeo from '../components/PageSeo'

const PROJECT_FACTS = [
  { label: 'Projects Delivered', value: '10+' },
  { label: 'Primary Domain', value: 'SaaS + Web Apps' },
  { label: 'Typical Stack', value: 'MERN + Redis' },
  { label: 'Delivery Mode', value: 'End-to-End' },
]

const WORK_APPROACH = [
  {
    title: 'Problem-Led Scoping',
    text: 'Every build starts with business use case mapping before writing UI or API code.',
  },
  {
    title: 'Execution With Milestones',
    text: 'Features are shipped in milestones with review checkpoints to avoid late surprises.',
  },
  {
    title: 'Deployment-Ready Handover',
    text: 'Projects are structured with maintainable code, docs, and practical post-launch support.',
  },
]

export default function ProjectsPage() {
  return (
    <>
      <PageSeo
        title="Projects | Sachin Portfolio"
        description="Explore SaaS and web application projects with implementation scope, stack decisions, and delivery outcomes."
        path="/projects"
      />
      <section className="px-6 pb-12 pt-20 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-border bg-white p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Projects</p>
          <h1 className="mt-3 font-display text-4xl text-text-primary md:text-6xl">Implementation-Focused Project Portfolio</h1>
          <p className="mt-5 max-w-3xl text-text-secondary">
            Selected product builds with clear business outcomes, architecture decisions, and delivery scope. This page is designed for clients who need proof of practical execution depth.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PROJECT_FACTS.map((item) => (
              <article key={item.label} className="rounded-lg border border-border bg-surface px-4 py-4">
                <p className="text-xs uppercase tracking-[0.1em] text-text-muted">{item.label}</p>
                <p className="mt-2 text-sm font-medium text-text-primary">{item.value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Projects />

      <section className="bg-surface/40 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">How I Build</p>
            <h2 className="font-display text-4xl text-text-primary md:text-5xl">Delivery Model Behind Every Project</h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {WORK_APPROACH.map((item) => (
              <article key={item.title} className="interactive-panel rounded-xl border border-border bg-white p-6">
                <h3 className="font-display text-3xl text-text-primary">{item.title}</h3>
                <p className="mt-3 text-text-secondary">{item.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">
              <i className="fa-regular fa-message mr-2" aria-hidden="true" />
              Discuss Your Project
            </Link>
            <Link to="/services" className="btn-secondary">
              <i className="fa-solid fa-briefcase mr-2" aria-hidden="true" />
              View Services
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
