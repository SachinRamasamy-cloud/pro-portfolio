import { useMemo } from 'react'
import { motion as Motion } from 'framer-motion'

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

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="font-display text-4xl text-text-primary md:text-5xl">{title}</h2>
      <p className="mt-4 text-text-secondary">{description}</p>
    </div>
  )
}

function ProfileSection() {
  return (
    <Motion.section
      className="px-6 py-24 md:px-12"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.38 }}
    >
      <div className="mx-auto grid max-w-6xl items-start gap-8 md:grid-cols-2">
        <SectionHeading
          eyebrow="About"
          title="Freelancer Profile"
          description="I focus on SaaS and custom web applications with practical structure, fast iteration, and clean implementation."
        />
        <article className="interactive-panel rounded-xl border border-border bg-surface p-6 text-text-secondary md:p-8">
          <p className="leading-relaxed">
            I help clients turn ideas into structured products by handling planning, implementation, and delivery with clear communication and maintainable code.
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
    </Motion.section>
  )
}

function ExperienceSection() {
  return (
    <Motion.section
      className="bg-surface/40 px-6 py-24 md:px-12"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.38 }}
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Journey"
          title="Freelance + Production Experience"
          description="Hands-on delivery experience from internships to freelance SaaS and web app development."
        />
        <div className="mt-12 grid gap-6">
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
    </Motion.section>
  )
}

function SkillsSection() {
  const groups = useMemo(() => Object.entries(SKILLS), [])

  return (
    <Motion.section
      className="px-6 py-24 md:px-12"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.38 }}
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="SaaS-Focused Technical Expertise"
          description="Balanced frontend, backend, architecture, and execution skills for client projects."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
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
    </Motion.section>
  )
}

export default function AboutPage() {
  return (
    <>
      <ProfileSection />
      <ExperienceSection />
      <SkillsSection />
    </>
  )
}
