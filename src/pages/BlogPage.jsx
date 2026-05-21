import { Link } from 'react-router-dom'
import PageSeo from '../components/PageSeo'

const FEATURED_POST = {
  title: 'Designing SaaS MVP APIs Without Overengineering',
  category: 'Backend',
  readTime: '8 min read',
  date: 'May 2026',
  summary:
    'How to keep your first SaaS API release fast to ship while still making room for role-based access, scaling, and secure validation.',
}

const BLOG_POSTS = [
  {
    title: 'React Dashboard Patterns That Stay Maintainable',
    excerpt: 'Practical component and state composition patterns to avoid prop chaos and improve feature delivery speed.',
    category: 'Frontend',
    date: 'April 2026',
  },
  {
    title: 'Freelance Delivery Workflow For Faster Client Cycles',
    excerpt: 'My repeatable workflow for requirement capture, milestone planning, deployment handover, and post-launch support.',
    category: 'Delivery',
    date: 'March 2026',
  },
  {
    title: 'Rate Limiting Strategies For Public APIs',
    excerpt: 'Balanced throttling patterns that protect API reliability without breaking legitimate user flows.',
    category: 'Infrastructure',
    date: 'February 2026',
  },
]

const TOPICS = ['SaaS Architecture', 'Frontend Systems', 'REST API Design', 'Production Delivery', 'Performance Optimization']

export default function BlogPage() {
  return (
    <>
      <PageSeo
        title="Blog | Sachin Portfolio"
        description="Technical writing on SaaS architecture, frontend systems, API design, and practical product delivery workflows."
        path="/blog"
      />
      <section className="px-6 pb-14 pt-20 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-border bg-white p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Blog</p>
          <h1 className="mt-3 font-display text-4xl text-text-primary md:text-6xl">Technical Writing For Product Builders</h1>
          <p className="mt-5 max-w-3xl text-text-secondary">
            Notes from real delivery work: architecture decisions, engineering tradeoffs, and implementation patterns that help SaaS teams move faster.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-border bg-surface p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.12em] text-text-muted">Featured</p>
          <h2 className="mt-2 font-display text-4xl text-text-primary">{FEATURED_POST.title}</h2>
          <p className="mt-3 text-text-secondary">{FEATURED_POST.summary}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-text-muted">
            <span>{FEATURED_POST.category}</span>
            <span>{FEATURED_POST.date}</span>
            <span>{FEATURED_POST.readTime}</span>
          </div>
        </div>
      </section>

      <section className="px-6 py-12 md:px-12">
        <div className="mx-auto max-w-6xl grid gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article key={post.title} className="interactive-panel rounded-xl border border-border bg-white p-6">
              <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.08em] text-text-muted">
                <span>{post.category}</span>
                <span>{post.date}</span>
              </div>
              <h3 className="font-display text-3xl text-text-primary">{post.title}</h3>
              <p className="mt-3 text-text-secondary">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface/40 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl grid gap-8 md:grid-cols-2">
          <article className="rounded-xl border border-border bg-white p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Topics</p>
            <h3 className="mt-3 font-display text-4xl text-text-primary">What I Write About</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {TOPICS.map((topic) => (
                <span key={topic} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-text-secondary">
                  {topic}
                </span>
              ))}
            </div>
          </article>

          <article className="rounded-xl border border-border bg-white p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Collaboration</p>
            <h3 className="mt-3 font-display text-4xl text-text-primary">Need A Build Partner?</h3>
            <p className="mt-4 text-text-secondary">
              If these technical notes align with how your team builds, we can discuss product execution for your roadmap.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                <i className="fa-regular fa-message mr-2" aria-hidden="true" />
                Contact Me
              </Link>
              <Link to="/projects" className="btn-secondary">
                <i className="fa-solid fa-layer-group mr-2" aria-hidden="true" />
                Review Projects
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
