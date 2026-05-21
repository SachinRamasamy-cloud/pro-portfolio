import { useMemo } from 'react'
import PageSeo from '../components/PageSeo'

const EXPERIENCE = [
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
  {
    title: 'Internship Trainee',
    company: 'Luminar Technolab',
    period: 'June 2025 - November 2025',
    points: [
      'Built practical web applications and strengthened JavaScript + React foundations.',
      'Implemented API integration, form handling, and responsive interfaces.',
      'Moved from learning mode into project execution with real deadlines.',
    ],
  },
]

const SKILLS = {
  SaaSDevelopment: ['MERN Stack', 'React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
  Architecture: ['System Design', 'API Architecture', 'Database Design', 'Authentication Flow', 'Role-Based Access'],
  Delivery: ['GitHub Workflow', 'Deployment Support', 'Debugging', 'Performance Optimization', 'Client Collaboration'],
}

const PROFILE_DETAILS = [
  { label: 'Primary Expertise', value: 'SaaS Platforms & Web Applications' },
  { label: 'Hourly Pricing', value: '$40/hour (editable)' },
  { label: 'Engagement Model', value: 'Hourly / Fixed Scope' },
  { label: 'Availability', value: 'Open for New Projects' },
  { label: 'Timezone', value: 'IST (Flexible with overlap)' },
  { label: 'Location', value: 'India' },
]

const WORK_PRINCIPLES = [
  {
    title: 'Clarity Before Coding',
    description: 'I define scope and expected outcome before implementation to reduce churn and avoid hidden assumptions.',
  },
  {
    title: 'Modular Engineering',
    description: 'Features are built with maintainable structure so teams can iterate quickly without breaking existing behavior.',
  },
  {
    title: 'Production Mindset',
    description: 'I optimize for real usage conditions: reliable APIs, clean data flow, and stable deployment execution.',
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="font-display text-4xl text-text-primary md:text-5xl">{title}</h2>
      <p className="mt-4 text-text-secondary">{description}</p>
    </div>
  )
}

export default function AboutPage() {
  const groups = useMemo(() => Object.entries(SKILLS), [])

  return (
    <>
      <PageSeo
        title="About | Sachin Portfolio"
        description="Learn about Sachin's experience, technical strengths, delivery principles, and SaaS-focused engineering approach."
        path="/about"
      />
      <section className="px-6 pb-14 pt-20 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-border bg-white p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">About</p>
          <h1 className="mt-3 font-display text-4xl text-text-primary md:text-6xl">Freelancer Profile With Product-First Execution</h1>
          <p className="mt-5 max-w-3xl text-text-secondary">
            I help founders and teams ship SaaS and web products by combining architecture discipline with practical, milestone-based delivery.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Build Focus</p>
              <p className="mt-2 text-sm font-medium text-text-primary">SaaS + Business Web Platforms</p>
            </article>
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Stack Style</p>
              <p className="mt-2 text-sm font-medium text-text-primary">MERN, Modular APIs, Secure Auth</p>
            </article>
            <article className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-xs uppercase tracking-[0.1em] text-text-muted">Work Mode</p>
              <p className="mt-2 text-sm font-medium text-text-primary">Freelance and Long-Term Product Support</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-6 py-12 md:px-12">
        <div className="mx-auto grid max-w-6xl items-start gap-8 md:grid-cols-2">
          <SectionHeading
            eyebrow="Profile"
            title="What You Can Expect"
            description="Structured communication, fast iteration, and implementation decisions that map to product goals."
          />
          <article className="interactive-panel rounded-xl border border-border bg-surface p-6 text-text-secondary md:p-8">
            <p className="leading-relaxed">
              I work best in environments where outcomes matter more than vanity complexity. That means pragmatic architecture, measurable progress, and reliable handover.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {PROFILE_DETAILS.map((item) => (
                <div key={item.label} className="rounded-lg border border-border bg-white px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.12em] text-text-muted">{item.label}</p>
                  <p className="mt-1 text-sm font-medium text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="bg-surface/40 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Principles"
            title="How I Approach Delivery"
            description="Three core principles guide every engagement and reduce project risk early."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {WORK_PRINCIPLES.map((item) => (
              <article key={item.title} className="interactive-panel rounded-xl border border-border bg-white p-6">
                <h3 className="font-display text-3xl text-text-primary">{item.title}</h3>
                <p className="mt-3 text-text-secondary">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Journey"
            title="Experience Timeline"
            description="Hands-on roles across internship, product team collaboration, and freelance ownership."
          />

          <div className="mt-10 grid gap-6">
            {EXPERIENCE.map((item) => (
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

      <section className="bg-surface/40 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Skills"
            title="Technical Depth By Domain"
            description="Balanced frontend, backend, architecture, and delivery competencies for production projects."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {groups.map(([group, items]) => (
              <article key={group} className="interactive-panel rounded-xl border border-border bg-white p-6">
                <h3 className="font-display text-2xl text-text-primary">{group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-text-secondary">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
