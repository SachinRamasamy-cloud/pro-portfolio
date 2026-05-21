import { motion as Motion } from 'framer-motion'

const SERVICES = [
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

export default function ServicesPage() {
  return (
    <Motion.section
      className="bg-surface/40 px-6 py-24 md:px-12"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.38 }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">Services</p>
          <h1 className="font-display text-4xl text-text-primary md:text-5xl">What I Can Build For You</h1>
          <p className="mt-4 text-text-secondary">
            Freelancer-focused services for SaaS products, business web apps, and production-ready feature delivery.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <article key={service.title} className="interactive-panel rounded-xl border border-border bg-white p-6">
              <h2 className="font-display text-2xl text-text-primary">{service.title}</h2>
              <p className="mt-3 leading-relaxed text-text-secondary">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </Motion.section>
  )
}
