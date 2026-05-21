import { useState } from 'react'
import { Link } from 'react-router-dom'

const CONTACT_EMAIL = 'sacs7808@gmail.com'
const CONTACT_PHONE = '9361453585'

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
    <section className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl rounded-xl border border-border bg-[#f0e7d7] p-8 md:p-12">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Contact</p>
        <h1 className="mt-3 font-display text-4xl text-text-primary md:text-5xl">Let&apos;s Connect</h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Available for SaaS builds, web application projects, and long-term product development support.
        </p>
        <p className="mt-2 text-sm text-text-secondary">Email: {CONTACT_EMAIL} | Phone: {CONTACT_PHONE}</p>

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

        <form onSubmit={onSubmit} className="mt-8 grid gap-4">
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
            rows={5}
            className="rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-accent"
            placeholder="Tell me about your project or opportunity"
          />

          <button type="submit" className="btn-primary w-fit">Send Message</button>
        </form>

        {status && <p className="mt-4 text-sm text-text-secondary">{status}</p>}
      </div>
    </section>
  )
}
