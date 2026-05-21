import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageSeo from '../components/PageSeo'

const CONTACT_EMAIL = 'dev.sachinramasamy@gmail.com'
const CONTACT_PHONE = '9361453585'

const RESPONSE_INFO = [
  { label: 'Response Window', value: 'Within 24 hours' },
  { label: 'Primary Work Type', value: 'SaaS + Product Web Apps' },
  { label: 'Engagement Mode', value: 'Freelance / Contract' },
  { label: 'Timezone', value: 'IST (Flexible overlap)' },
]

const CONTACT_FAQ = [
  {
    q: 'What should I send in first message?',
    a: 'Share your product idea, current stage, timeline, and must-have features. I can structure the next technical steps from there.',
  },
  {
    q: 'Can we start with a small milestone?',
    a: 'Yes. I typically recommend a scoped first milestone to reduce risk and align execution style.',
  },
  {
    q: 'Do you work with existing teams?',
    a: 'Yes. I can integrate into existing teams and repositories, following your workflow standards.',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setStatus('')
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('Please fill all fields before sending.')
      return
    }

    const subject = encodeURIComponent(`Portfolio Contact - ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setStatus(`Your mail app should open now. If it did not, email me directly at ${CONTACT_EMAIL}.`)
  }

  const onCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setStatus(`Email copied: ${CONTACT_EMAIL}`)
    } catch {
      setStatus(`Could not copy email automatically. Use: ${CONTACT_EMAIL}`)
    }
  }

  const onCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_PHONE)
      setStatus(`Phone copied: ${CONTACT_PHONE}`)
    } catch {
      setStatus(`Could not copy phone automatically. Use: ${CONTACT_PHONE}`)
    }
  }

  return (
    <>
      <PageSeo
        title="Contact | Sachin Portfolio"
        description="Contact Sachin for SaaS and web application development, project collaboration, and freelance engagement."
        path="/contact"
      />
      <section className="px-6 pb-14 pt-20 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-border bg-white p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Contact</p>
          <h1 className="mt-3 font-display text-4xl text-text-primary md:text-6xl">Let&apos;s Discuss Your Product Build</h1>
          <p className="mt-5 max-w-3xl text-text-secondary">
            I work with founders and teams on SaaS and web application delivery. Share your idea, timeline, and constraints to get a practical execution path.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {RESPONSE_INFO.map((item) => (
              <article key={item.label} className="rounded-lg border border-border bg-surface px-4 py-4">
                <p className="text-xs uppercase tracking-[0.1em] text-text-muted">{item.label}</p>
                <p className="mt-2 text-sm font-medium text-text-primary">{item.value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-[#f0e7d7] p-8 md:p-10">
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Direct Connect</p>
            <h2 className="mt-3 font-display text-4xl text-text-primary">Fast Contact Options</h2>
            <p className="mt-4 text-text-secondary">Email: {CONTACT_EMAIL} | Phone: {CONTACT_PHONE}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="btn-secondary" to="/resume">
                <i className="fa-solid fa-file-lines mr-2" aria-hidden="true" />
                Resume
              </Link>
              <button type="button" className="btn-secondary" onClick={onCopyEmail}>
                <i className="fa-regular fa-copy mr-2" aria-hidden="true" />
                Copy Email
              </button>
              <button type="button" className="btn-secondary" onClick={onCopyPhone}>
                <i className="fa-solid fa-phone mr-2" aria-hidden="true" />
                Copy Phone
              </button>
              <a className="btn-secondary" href={`tel:${CONTACT_PHONE}`}>
                <i className="fa-solid fa-phone-volume mr-2" aria-hidden="true" />
                Call
              </a>
              <a className="btn-secondary" href="https://github.com/SachinRamasamy-cloud" target="_blank" rel="noreferrer">
                <i className="fa-brands fa-github mr-2" aria-hidden="true" />
                GitHub
              </a>
              <a className="btn-secondary" href="https://www.linkedin.com/in/sachin-ramasamy-5146092b5/" target="_blank" rel="noreferrer">
                <i className="fa-brands fa-linkedin mr-2" aria-hidden="true" />
                LinkedIn
              </a>
            </div>

            <div className="mt-8 space-y-3">
              {CONTACT_FAQ.map((item) => (
                <article key={item.q} className="rounded-lg border border-border bg-white p-4">
                  <p className="font-medium text-text-primary">{item.q}</p>
                  <p className="mt-2 text-sm text-text-secondary">{item.a}</p>
                </article>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} className="rounded-xl border border-border bg-white p-8 md:p-10">
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Project Form</p>
            <h2 className="mt-3 font-display text-4xl text-text-primary">Share Your Requirement</h2>

            <div className="mt-6 grid gap-4">
              <label className="text-sm text-text-secondary" htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={onChange}
                className="rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-accent"
                placeholder="Your name"
              />

              <label className="text-sm text-text-secondary" htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                className="rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-accent"
                placeholder="you@example.com"
              />

              <label className="text-sm text-text-secondary" htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={onChange}
                rows={7}
                className="rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-accent"
                placeholder="Project overview, current stage, and timeline"
              />

              <button type="submit" className="btn-primary w-fit">Send Message</button>
            </div>

            {status && <p className="mt-4 text-sm text-text-secondary">{status}</p>}
          </form>
        </div>
      </section>
    </>
  )
}
