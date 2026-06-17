import { useState } from 'react'
import { zoriqaComponents } from '../../data/zoriqaComponents'
import CodeBlock from './CodeBlock'
import ComponentPreview from './ComponentPreview'

export default function ComponentTable() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [filterQuery, setFilterQuery] = useState('')
  const [expandedComponent, setExpandedComponent] = useState(null)

  const categories = ['All', 'Navigation & Layout', 'Content', 'Cards & Business', 'Feedback', 'Forms & Controls']

  const getFilteredComponents = () => {
    return zoriqaComponents.filter(c => {
      const matchesCategory = activeCategory === 'All' || c.category === activeCategory
      const matchesQuery = c.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
                           c.description.toLowerCase().includes(filterQuery.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }

  const toggleExpand = (name) => {
    if (expandedComponent === name) {
      setExpandedComponent(null)
    } else {
      setExpandedComponent(name)
    }
  }

  return (
    <div className="w-full mt-6 space-y-6">
      {/* Search & Category Filter Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setExpandedComponent(null); }}
              className={`filter-chip filter-chip-sm ${
                activeCategory === cat ? 'filter-chip-active' : ''
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative">
          <span className="absolute inset-y-0 left-3 flex items-center text-text-muted text-xs">
            <i className="fa-solid fa-magnifying-glass" />
          </span>
          <input
            type="text"
            placeholder="Search 27 components..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="w-full md:w-60 rounded-md border border-border bg-white py-1.5 pl-8 pr-3 text-xs text-text-primary placeholder-text-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Grid of Components */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {getFilteredComponents().map((comp) => {
          const isExpanded = expandedComponent === comp.name
          return (
            <article
              key={comp.name}
              className={`rounded-xl border border-border bg-white p-5 transition-all flex flex-col justify-between ${
                isExpanded ? 'sm:col-span-2 lg:col-span-3 border-accent ring-1 ring-accent/10' : 'hover:border-accent/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-accent">{comp.name}</span>
                    <span className="rounded bg-surface px-2 py-0.5 text-[9px] font-medium text-text-secondary">
                      {comp.category}
                    </span>
                  </div>
                  <button
                    onClick={() => toggleExpand(comp.name)}
                    className="text-xs font-semibold text-accent hover:text-accent-hover flex items-center gap-1"
                  >
                    {isExpanded ? 'Show Less' : 'Details & Code'}
                    <i className={`fa-solid ${isExpanded ? 'fa-chevron-up' : 'fa-chevron-down'}`} />
                  </button>
                </div>

                <p className="mt-2 text-xs text-text-secondary leading-relaxed">
                  {comp.description}
                </p>
              </div>

              {!isExpanded && (
                <div className="mt-4 border-t border-border/40 pt-3 flex flex-wrap gap-y-1 items-center justify-between text-[10px] text-text-muted">
                  <span>Tones: {comp.tones ? '✓' : '✗'}</span>
                  <span>Variants: {comp.variants ? '✓' : '✗'}</span>
                </div>
              )}

              {isExpanded && (
                <div className="mt-5 border-t border-border pt-4 grid gap-6 lg:grid-cols-2">
                  <div className="space-y-4">
                    <div>
                      <h5 className="text-xs font-bold text-text-primary">Syntax Signature</h5>
                      <code className="mt-1 block rounded bg-surface p-2 font-mono text-xs text-accent">
                        {comp.syntax}
                      </code>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="font-bold text-text-primary block">Allowed Tones</span>
                        <span className="text-text-secondary text-[11px] block mt-0.5">{comp.tones.toString()}</span>
                      </div>
                      <div>
                        <span className="font-bold text-text-primary block">Allowed Variants</span>
                        <span className="text-text-secondary text-[11px] block mt-0.5">{comp.variants.toString()}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-bold text-text-primary block">Generated Behavior</span>
                      <p className="text-text-secondary text-xs mt-0.5 leading-relaxed">{comp.behavior}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-xs font-bold text-text-primary">Code Example & Live Simulation</h5>
                    <CodeBlock
                      title={`${comp.name}.zq`}
                      code={comp.example}
                      language="zoriqa"
                      previewElement={<ComponentPreview componentName={comp.name} />}
                    />
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>

      {getFilteredComponents().length === 0 && (
        <div className="text-center py-10 rounded-xl border border-border bg-white text-text-secondary">
          No components found matching your search.
        </div>
      )}
    </div>
  )
}
