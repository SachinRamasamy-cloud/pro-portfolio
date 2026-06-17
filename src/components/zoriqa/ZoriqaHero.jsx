export default function ZoriqaHero() {
  const stats = [
    { value: '27', label: 'Built-in UI Components' },
    { value: '7+', label: 'CLI Commands' },
    { value: '2', label: 'Syntax Layout Modes' },
    { value: '0px', label: 'Unused JIT CSS Overhead' },
    { value: 'SPA', label: 'Dynamic Client Router' }
  ]

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface/40 via-surface/10 to-transparent py-20 px-6 md:px-12">
      {/* Decorative Blur Backdrops */}
      <div className="absolute right-[10%] top-[10%] -z-10 h-72 w-72 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute left-[5%] bottom-[10%] -z-10 h-64 w-64 rounded-full bg-[#b38b56]/5 blur-3xl pointer-events-none" />

      <div className="mx-auto w-full max-w-none text-center">
        {/* Release Version Kicker */}
        <div className="hero-kicker inline-flex gap-2 items-center">
          <span className="relative flex h-2 w-2">
            <span className="zq-live-indicator absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          <span>Zoriqa Language V1.2 (Beta)</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-display text-5xl tracking-tight text-text-primary md:text-7xl">
          Zoriqa Documentation
        </h1>
        
        {/* Hero Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-text-secondary leading-relaxed">
          A compilable frontend language for websites and single-page apps (SPAs). 
          Synthesize layouts, reactivity, and JIT styles directly using a powerful Rust compiler toolchain.
        </p>

        {/* CTA Actions */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => scrollToSection('syntax')}
            className="btn-primary"
          >
            <i className="fa-solid fa-code mr-2" /> View Syntax
          </button>
          <button
            onClick={() => scrollToSection('built-in-components')}
            className="btn-secondary"
          >
            <i className="fa-solid fa-cubes mr-2" /> View Components
          </button>
          <button
            onClick={() => scrollToSection('reactivity')}
            className="btn-secondary"
          >
            <i className="fa-solid fa-arrows-spin mr-2" /> Reactivity Engine
          </button>
        </div>

        {/* Stats Summary Panel */}
        <div className="mx-auto mt-16 w-full max-w-none rounded-xl border border-border bg-white/50 p-6 backdrop-blur-sm shadow-sm grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {stats.map((item) => (
            <article key={item.label} className="flex flex-col justify-center">
              <p className="font-display text-3xl font-bold text-accent">{item.value}</p>
              <p className="mt-1.5 text-[10px] uppercase tracking-wider text-text-secondary font-semibold">
                {item.label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
