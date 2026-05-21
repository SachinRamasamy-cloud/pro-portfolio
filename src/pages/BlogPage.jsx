const BLOG_POSTS = [
  {
    title: 'Designing SaaS MVP APIs Without Overengineering',
    excerpt:
      'How to structure first-release APIs for fast product iterations while keeping auth, validation, and scaling paths clean.',
    category: 'Backend',
    date: 'May 2026',
  },
  {
    title: 'React Dashboard Patterns That Stay Maintainable',
    excerpt:
      'Practical component and state composition patterns to avoid prop chaos and improve feature delivery speed.',
    category: 'Frontend',
    date: 'April 2026',
  },
  {
    title: 'Freelance Delivery Workflow For Faster Client Cycles',
    excerpt:
      'My repeatable workflow for requirement capture, milestone planning, deployment handover, and post-launch support.',
    category: 'Delivery',
    date: 'March 2026',
  },
]

export default function BlogPage() {
  return (
    <section className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">Blog</p>
          <h1 className="font-display text-4xl text-text-primary md:text-5xl">Engineering Notes And Delivery Insights</h1>
          <p className="mt-4 text-text-secondary">
            Focused articles to build organic search presence for SaaS, React, and backend implementation topics.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article key={post.title} className="interactive-panel rounded-xl border border-border bg-white p-6">
              <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.08em] text-text-muted">
                <span>{post.category}</span>
                <span>{post.date}</span>
              </div>
              <h2 className="font-display text-3xl text-text-primary">{post.title}</h2>
              <p className="mt-3 text-text-secondary">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
