import { Link } from 'react-router-dom'

const CONTACT_EMAIL = 'sacs7808@gmail.com'

export default function ResumePage() {
  return (
    <section className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl rounded-xl border border-border bg-white p-8 md:p-12">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">Resume</p>
          <h1 className="font-display text-4xl text-text-primary md:text-5xl">Professional Snapshot</h1>
          <p className="mt-4 text-text-secondary">
            Experience summary for recruiters and clients evaluating role fit, technical depth, and project ownership.
          </p>
        </div>

        <div className="mt-8 grid gap-5 text-text-secondary">
          <p><strong className="text-text-primary">Role Focus:</strong> Full Stack SaaS and Web Application Development</p>
          <p><strong className="text-text-primary">Core Stack:</strong> React, Node.js, Express, MongoDB, REST APIs, Redis</p>
          <p><strong className="text-text-primary">Work Model:</strong> Freelance, contract, and long-term product collaboration</p>
          <p><strong className="text-text-primary">Location:</strong> India (IST, overlap friendly)</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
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
  )
}
