import { useMemo, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import loadflowImage from '../assets/loadflowImage.png'
import { PROJECTS, FILTERS, filterProjects } from '../data/projects'
import { nextOpenProject } from '../data/projectDisclosure'

function ProjectLink({ href, label, icon }) {
  if (!href) return null
  const external = href.startsWith('https://')
  return (
    <a href={href} className="project-link w-fit" target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      <i className={icon} aria-hidden="true" />
      <span>{label}</span>
    </a>
  )
}

function ProjectCard({ project, isOpen, onAction }) {
  const detailsId = `project-details-${project.id}`
  const isDesktopMouse = (event) => event.pointerType === 'mouse' && window.matchMedia('(min-width: 1024px) and (hover: hover)').matches
  const onToggle = () => onAction('toggle')

  return (
    <Motion.article
      whileHover={{ y: -3 }}
      onPointerEnter={(event) => { if (isDesktopMouse(event)) onAction('preview') }}
      onPointerLeave={(event) => { if (isDesktopMouse(event)) onAction('leave') }}
      className="project-card group rounded-xl border border-border/70 bg-white p-5"
    >
      <div className="relative mb-4 h-44 overflow-hidden rounded-xl transition-all duration-500 group-hover:h-72">
        <img
          src={project.image === 'loadflow' ? loadflowImage : project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full cursor-zoom-in object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={detailsId}
          className={`absolute right-3 top-3 hidden items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-text-primary shadow-sm transition-all duration-300 hover:bg-white focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100 lg:inline-flex ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'}`}
        >
          <i className={`fa-solid ${isOpen ? 'fa-chevron-up' : 'fa-circle-info'}`} aria-hidden="true" />
          {isOpen ? 'Hide Details' : 'View Details'}
        </button>
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs text-text-primary">{project.category}</span>
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs text-text-primary">{project.year}</span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-3xl leading-tight text-text-primary">{project.title}</h3>
        <i className="fa-solid fa-sparkles text-accent" aria-hidden="true" />
      </div>

      <p className="mt-3 text-text-secondary">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="project-tag">{tech}</span>
        ))}
      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={detailsId}
        className="mt-5 inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary transition-all hover:border-accent hover:text-accent lg:hidden"
      >
        <i className={`fa-solid ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`} aria-hidden="true" />
        {isOpen ? 'Hide Details' : 'View Details'}
      </button>

      <div id={detailsId}>
        <AnimatePresence initial={false}>
          {isOpen && (
          <Motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 border-t border-border pt-4">
              <p className="text-sm text-text-secondary"><strong className="text-text-primary">Problem:</strong> {project.details}</p>
              <div className="mt-3 grid gap-2 text-sm text-text-secondary">
                <p><strong className="text-text-primary">Engineering solution:</strong> {project.scope}</p>
                <p><strong className="text-text-primary">Technical challenges:</strong> {project.engagement}</p>
                <p><strong className="text-text-primary">Validation & status:</strong> {project.outcome}</p>
              </div>
              <div className="mt-4 flex gap-5">
                <ProjectLink href={project.repo} label="Repository" icon="fa-brands fa-github" />
                <ProjectLink href={project.live} label="Documentation" icon="fa-solid fa-arrow-up-right-from-square" />
              </div>
            </div>
          </Motion.div>
        )}
        </AnimatePresence>
      </div>
    </Motion.article>
  )
}

export default function Projects() {
  const [mode, setMode] = useState('Featured')
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [openProjectId, setOpenProjectId] = useState(null)

  const visibleProjects = useMemo(() => filterProjects(PROJECTS, mode, filter, query), [filter, mode, query])

  const featuredCount = PROJECTS.filter((project) => project.featured).length

  return (
    <Motion.section
      id="projects"
      className="px-6 py-24 md:px-12"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.38 }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">Projects</p>
            <h2 className="font-display text-4xl text-text-primary md:text-5xl">Selected Work With Strong Implementation Depth</h2>
            <p className="mt-4 text-text-secondary">
              Four independent engineering projects: the problem, design decisions, implementation and validation.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => { setMode('Featured'); setOpenProjectId(null) }}
              className={`filter-chip ${mode === 'Featured' ? 'filter-chip-active' : ''}`}
            >
              <i className="fa-solid fa-star mr-2" aria-hidden="true" />
              Featured ({featuredCount})
            </button>
            <button
              type="button"
              onClick={() => { setMode('All'); setOpenProjectId(null) }}
              className={`filter-chip ${mode === 'All' ? 'filter-chip-active' : ''}`}
            >
              <i className="fa-solid fa-folder-open mr-2" aria-hidden="true" />
              All Projects ({PROJECTS.length})
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
          <div className="relative">
            <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={query}
              onChange={(event) => { setQuery(event.target.value); setOpenProjectId(null) }}
              placeholder="Search by project name, stack, or keyword"
              className="w-full rounded-xl border border-border bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-accent"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => { setFilter(item); setOpenProjectId(null) }}
                className={`filter-chip filter-chip-sm ${filter === item ? 'filter-chip-active' : ''}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-4 text-sm text-text-muted">{visibleProjects.length} project(s) shown</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isOpen={openProjectId === project.id}
              onAction={(action) => setOpenProjectId((prev) => nextOpenProject(prev, project.id, action))}
            />
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <div className="mt-8 rounded-xl border border-border bg-white p-6 text-text-secondary">
            No projects match this filter. Try another category or search term.
          </div>
        )}
      </div>
    </Motion.section>
  )
}
