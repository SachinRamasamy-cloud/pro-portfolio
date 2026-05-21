import { Link } from 'react-router-dom'
import PageSeo from '../components/PageSeo'

const CONTACT_EMAIL = 'dev.sachinramasamy@gmail.com'

const EXPERIENCE_SUMMARY = [
  {
    role: 'Freelance SaaS & Web Application Developer',
    period: '2025 - Present',
    highlights: ['MVP delivery from scope to deployment', 'Backend API and auth architecture', 'Client-facing iteration cycles'],
  },
  {
    role: 'Full Stack Developer, Dromolys',
    period: 'February 2026 - Present',
    highlights: ['MERN feature development', 'REST API task flows', 'Production debugging and bug resolution'],
  },
]

const SKILL_MATRIX = [
  { area: 'Frontend', stack: 'React, Responsive UI, Component Architecture' },
  { area: 'Backend', stack: 'Node.js, Express, REST APIs, Authentication' },
  { area: 'Database', stack: 'MongoDB, Redis, Data Modeling' },
  { area: 'Delivery', stack: 'GitHub Workflow, Deployment Support, Feature Iteration' },
]

export default function ResumePage() {
  return (
    <>
      <PageSeo
        title="Resume | Sachin Portfolio"
        description="Recruiter-focused resume page covering experience timeline, skill matrix, and full-stack SaaS delivery profile."
        path="/resume"
      />
      <section className="px-6 pb-14 pt-20 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-border bg-white p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Resume</p>
          <h1 className="mt-3 font-display text-4xl text-text-primary md:text-6xl">Recruiter-Friendly Professional Profile</h1>
          <p className="mt-5 max-w-3xl text-text-secondary">
            Snapshot of experience, stack depth, and delivery ownership for full stack SaaS and web application roles.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Experience</p>
              <p className="mt-2 text-sm font-medium text-text-primary">2+ Years Practical Build Work</p>
            </article>
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Focus</p>
              <p className="mt-2 text-sm font-medium text-text-primary">SaaS + Product Web Apps</p>
            </article>
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Stack</p>
              <p className="mt-2 text-sm font-medium text-text-primary">MERN + Redis</p>
            </article>
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Location</p>
              <p className="mt-2 text-sm font-medium text-text-primary">India (IST)</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-6 py-12 md:px-12">
        <div className="mx-auto max-w-6xl grid gap-8 md:grid-cols-2">
          <article className="rounded-xl border border-border bg-white p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Career Summary</p>
            <div className="mt-5 space-y-5">
              {EXPERIENCE_SUMMARY.map((item) => (
                <div key={item.role} className="rounded-lg border border-border bg-surface p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-3xl text-text-primary">{item.role}</h2>
                    <span className="text-sm text-text-muted">{item.period}</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    {item.highlights.map((point) => (
                      <li key={point}>
                        <i className="fa-solid fa-check mr-2 text-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-xl border border-border bg-white p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Skill Matrix</p>
            <div className="mt-5 space-y-4">
              {SKILL_MATRIX.map((item) => (
                <div key={item.area} className="rounded-lg border border-border bg-surface p-4">
                  <p className="text-xs uppercase tracking-[0.1em] text-text-muted">{item.area}</p>
                  <p className="mt-2 text-sm text-text-secondary">{item.stack}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="bg-surface/40 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-border bg-white p-8 md:p-10">
          <h3 className="font-display text-4xl text-text-primary">Interested In Full Resume PDF?</h3>
          <p className="mt-3 text-text-secondary">
            Request the complete CV with project-by-project breakdown, role responsibilities, and technology specifics.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn-primary">
              <i className="fa-regular fa-envelope mr-2" aria-hidden="true" />
              Request Full CV
            </a>
            <Link to="/contact" className="btn-secondary">
              <i className="fa-regular fa-message mr-2" aria-hidden="true" />
              Discuss Opportunity
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
