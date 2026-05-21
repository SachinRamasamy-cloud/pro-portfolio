import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const HOME_SERVICES = [
  {
    title: 'SaaS MVP Development',
    description: 'End-to-end MVP delivery with auth, subscription-ready flow, dashboard, and API integration.',
  },
  {
    title: 'Web App Architecture',
    description: 'Scalable frontend + backend structure with reusable components, modular APIs, and clean database models.',
  },
  {
    title: 'Feature Development',
    description: 'New feature implementation, existing codebase improvements, bug fixing, and optimization.',
  },
]

const HOME_EXPERIENCE = [
  {
    title: 'Freelance SaaS & Web Application Developer',
    company: 'Independent',
    period: '2025 - Present',
    points: [
      'Delivering complete SaaS and web application builds from planning to deployment.',
      'Handling frontend architecture, backend APIs, authentication, and database design.',
      'Supporting clients with feature upgrades, bug fixing, and performance improvements.',
    ],
  },
  {
    title: 'Full Stack Developer',
    company: 'Dromolys',
    period: 'February 2026 - Present',
    points: [
      'Building and maintaining full-stack features across MERN modules.',
      'Working on REST APIs, backend task flows, and production-ready debugging.',
      'Contributing through GitHub workflow, pull requests, and iterative fixes.',
    ],
  },
]

const HOME_SKILLS = {
  SaaSDevelopment: ['MERN Stack', 'React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
  Architecture: ['System Design', 'API Architecture', 'Database Design', 'Authentication Flow', 'Role-Based Access'],
  Delivery: ['GitHub Workflow', 'Deployment Support', 'Debugging', 'Performance Optimization', 'Client Collaboration'],
}

const HOME_PROFILE_DETAILS = [
  { label: 'Primary Expertise', value: 'SaaS Platforms & Web Applications' },
  { label: 'Engagement Model', value: 'Hourly / Fixed Scope' },
  { label: 'Availability', value: 'Open for New Projects' },
  { label: 'Location', value: 'India' },
]

const HOME_BLOG_POSTS = [
  {
    title: 'Designing SaaS MVP APIs Without Overengineering',
    excerpt: 'Structure first-release APIs for fast iteration while keeping validation and scaling paths clean.',
  },
  {
    title: 'React Dashboard Patterns That Stay Maintainable',
    excerpt: 'Component and state patterns that keep dashboards scalable as features grow.',
  },
  {
    title: 'Freelance Delivery Workflow For Faster Client Cycles',
    excerpt: 'A repeatable process for requirements, delivery milestones, and handover.',
  },
]

const CONTACT_EMAIL = 'dev.sachinramasamy@gmail.com'
const CONTACT_PHONE = '9361453585'

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="font-display text-4xl text-text-primary md:text-5xl">{title}</h2>
      <p className="mt-4 text-text-secondary">{description}</p>
    </div>
  )
}

export function HomeServicesSection() {
  return (
    <section className="bg-surface/40 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="What I Can Build For You"
          description="Freelancer-focused services for SaaS products, business web apps, and production-ready feature delivery."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HOME_SERVICES.map((service) => (
            <article key={service.title} className="interactive-panel rounded-xl border border-border bg-white p-6">
              <h3 className="font-display text-2xl text-text-primary">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-text-secondary">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeAboutSection() {
  const groups = useMemo(() => Object.entries(HOME_SKILLS), [])

  return (
    <>
      <section className="px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Experience"
            title="Freelance + Production Experience"
            description="Hands-on delivery experience from internships to freelance SaaS and web app development."
          />
          <div className="mt-12 grid gap-6">
            {HOME_EXPERIENCE.map((item) => (
              <article key={item.title} className="interactive-panel rounded-xl border border-border bg-white p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-3xl text-text-primary">{item.title}</h3>
                  <span className="text-sm text-text-muted">{item.period}</span>
                </div>
                <p className="mt-1 font-medium text-accent">{item.company}</p>
                <ul className="mt-4 space-y-2 text-text-secondary">
                  {item.points.map((point) => (
                    <li key={point}>
                      <i className="fa-solid fa-check mr-2 text-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface/40 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="About"
            title="Freelancer Profile"
            description="I focus on SaaS and custom web applications with practical structure, fast iteration, and clean implementation."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="interactive-panel rounded-xl border border-border bg-white p-6 text-text-secondary md:p-8">
              <p className="leading-relaxed">
                I help clients turn ideas into structured products by handling planning, implementation, and delivery with clear communication and maintainable code.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {HOME_PROFILE_DETAILS.map((item) => (
                  <div key={item.label} className="rounded-lg border border-border bg-surface px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.12em] text-text-muted">{item.label}</p>
                    <p className="mt-1 text-sm font-medium text-text-primary">{item.value}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="interactive-panel rounded-xl border border-border bg-white p-6 md:p-8">
              <h3 className="font-display text-3xl text-text-primary">Core Skills</h3>
              <div className="mt-5 space-y-4">
                {groups.map(([group, items]) => (
                  <div key={group}>
                    <p className="text-sm uppercase tracking-[0.1em] text-text-muted">{group}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span key={skill} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-text-secondary">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}

export function HomeBlogSection() {
  return (
    <section className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Blog"
          title="Engineering Notes"
          description="Focused technical writing for product delivery, architecture, and frontend systems."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {HOME_BLOG_POSTS.map((post) => (
            <article key={post.title} className="interactive-panel rounded-xl border border-border bg-white p-6">
              <h3 className="font-display text-3xl text-text-primary">{post.title}</h3>
              <p className="mt-3 text-text-secondary">{post.excerpt}</p>
            </article>
          ))}
        </div>
        <Link to="/blog" className="btn-secondary mt-8">
          <i className="fa-solid fa-book-open mr-2" aria-hidden="true" />
          View Full Blog Page
        </Link>
      </div>
    </section>
  )
}

export function HomeResumeSection() {
  return (
    <section className="bg-surface/40 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl rounded-xl border border-border bg-white p-8 md:p-12">
        <SectionHeading
          eyebrow="Resume"
          title="Professional Snapshot"
          description="Experience summary for recruiters and clients evaluating role fit and technical depth."
        />
        <div className="mt-8 grid gap-4 text-text-secondary md:grid-cols-2">
          <p><strong className="text-text-primary">Role Focus:</strong> Full Stack SaaS and Web Application Development</p>
          <p><strong className="text-text-primary">Core Stack:</strong> React, Node.js, Express, MongoDB, REST APIs, Redis</p>
          <p><strong className="text-text-primary">Work Model:</strong> Freelance and long-term collaboration</p>
          <p><strong className="text-text-primary">Timezone:</strong> IST with overlap-friendly scheduling</p>
        </div>
        <Link to="/resume" className="btn-primary mt-8">
          <i className="fa-solid fa-file-lines mr-2" aria-hidden="true" />
          View Detailed Resume Page
        </Link>
      </div>
    </section>
  )
}

export function HomeContactSection() {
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

  return (
    <section className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl rounded-xl border border-border bg-[#f0e7d7] p-8 md:p-12">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s Connect"
          description="Available for SaaS builds, web application projects, and long-term product development support."
        />
        <p className="mt-2 text-sm text-text-secondary">Email: {CONTACT_EMAIL} | Phone: {CONTACT_PHONE}</p>

        <form onSubmit={onSubmit} className="mt-8 grid gap-4">
          <label className="text-sm text-text-secondary" htmlFor="home-name">Name</label>
          <input
            id="home-name"
            name="name"
            value={form.name}
            onChange={onChange}
            className="rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-accent"
            placeholder="Your name"
          />

          <label className="text-sm text-text-secondary" htmlFor="home-email">Email</label>
          <input
            id="home-email"
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            className="rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-accent"
            placeholder="you@example.com"
          />

          <label className="text-sm text-text-secondary" htmlFor="home-message">Message</label>
          <textarea
            id="home-message"
            name="message"
            value={form.message}
            onChange={onChange}
            rows={5}
            className="rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-accent"
            placeholder="Tell me about your project or opportunity"
          />

          <div className="flex flex-wrap gap-3">
            <button type="submit" className="btn-primary w-fit">Send Message</button>
            <Link to="/contact" className="btn-secondary">Full Contact Page</Link>
          </div>
        </form>

        {status && <p className="mt-4 text-sm text-text-secondary">{status}</p>}
      </div>
    </section>
  )
}
