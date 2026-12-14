const TECH_BADGES = ['React', 'TypeScript', 'Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Rust', 'Docker']

const ENGINEERING_HIGHLIGHTS = [
  { label: 'Engineering', value: 'Full-Stack' },
  { label: 'Core Focus', value: 'System Design' },
  { label: 'Selected Work', value: '04 Projects' },
]

export default function Hero() {
  return (
    <section id="top" className="relative px-6 py-10 md:px-12 md:py-20 flex items-center justify-center min-h-[calc(100vh-76px)]">
      {/* Decorative Blur Backdrops */}
      <div className="absolute right-[10%] top-[10%] -z-10 h-72 w-72 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute left-[5%] bottom-[10%] -z-10 h-64 w-64 rounded-full bg-[#b38b56]/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-3xl flex flex-col items-center text-center gap-6 z-10">
        <p className="hero-kicker">
          <i className="fa-solid fa-code-branch mr-2" aria-hidden="true" />
          Full-Stack Software Engineer
        </p>

        <h1 className="font-display text-4xl leading-tight text-text-primary md:text-6xl">
          I Build Software That Solves Real Problems.
        </h1>

        <p className="mt-2 text-base leading-relaxed text-text-secondary md:text-lg max-w-2xl">
          I&apos;m Sachin, a Full-Stack Software Engineer building applications from interface to infrastructure. I work across backend systems, intelligent algorithms, databases and product architecture to turn complex problems into practical software solutions.
        </p>

        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {TECH_BADGES.map((tag) => (
            <span key={tag} className="tech-chip">{tag}</span>
          ))}
        </div>

        <div className="mt-5 grid gap-4 grid-cols-1 sm:grid-cols-3 w-full">
          {ENGINEERING_HIGHLIGHTS.map((item) => (
            <article key={item.label} className="hero-highlight-card">
              <p className="hero-highlight-label">{item.label}</p>
              <p className="hero-highlight-value">{item.value}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="#projects" className="btn-primary">
            <i className="fa-solid fa-layer-group mr-2" aria-hidden="true" />
            View Projects
          </a>
          <a href="/Sachin_Ramasamy_Resume.pdf" download className="btn-secondary">
            <i className="fa-solid fa-file-lines mr-2" aria-hidden="true" />
            Download Resume
          </a>
          <a href="#contact" className="btn-secondary">
            <i className="fa-regular fa-message mr-2" aria-hidden="true" />
            Contact
          </a>
        </div>
      </div>
    </section>
  )
}
