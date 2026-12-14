import { Link } from 'react-router-dom'
import PageSeo from '../components/PageSeo'
import { experience, skills } from '../data/profile'

const EXPERIENCE_SUMMARY = experience.map(item => ({ role: item.title + ', ' + item.company, period: item.period, highlights: item.points }))
const SKILL_MATRIX = Object.entries(skills).map(([area, values]) => ({ area, stack: values.join(', ') }))

export default function ResumePage() {
  return (
    <>
      <PageSeo
        title="Resume | Sachin Portfolio"
        description="Professional experience, skills, selected projects and downloadable resume."
        path="/resume"
      />
      <section className="px-6 pb-14 pt-20 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-border bg-white p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Resume</p>
          <h1 className="mt-3 font-display text-4xl text-text-primary md:text-6xl">Recruiter-Friendly Professional Profile</h1>
          <p className="mt-5 max-w-3xl text-text-secondary">
            Snapshot of experience, technical skills and end-to-end engineering ownership.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Experience</p>
              <p className="mt-2 text-sm font-medium text-text-primary">Feb 2026 - Present</p>
            </article>
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Focus</p>
              <p className="mt-2 text-sm font-medium text-text-primary">Full-Stack Engineering</p>
            </article>
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Stack</p>
              <p className="mt-2 text-sm font-medium text-text-primary">React / Python / PostgreSQL</p>
            </article>
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Location</p>
              <p className="mt-2 text-sm font-medium text-text-primary">Kochi, Kerala</p>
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
          <h3 className="font-display text-4xl text-text-primary">Download My Resume</h3>
          <p className="mt-3 text-text-secondary">
            B.Sc. Information Technology, Thunchath Ezhuthachan College (2025). Download the one-page resume for experience and selected project details.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/Sachin_Ramasamy_Resume.pdf" download className="btn-primary">
              <i className="fa-solid fa-file-pdf mr-2" aria-hidden="true" />
              Download PDF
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
