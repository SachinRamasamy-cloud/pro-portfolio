import { useState } from 'react'
import { zoriqaErrors } from '../../data/zoriqaErrors'
import CodeBlock from './CodeBlock'

export default function ErrorCodeTable() {
  const [filterQuery, setFilterQuery] = useState('')
  const [expandedCode, setExpandedCode] = useState(null)

  const getFilteredErrors = () => {
    return zoriqaErrors.filter(err =>
      err.code.toLowerCase().includes(filterQuery.toLowerCase()) ||
      err.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      err.description.toLowerCase().includes(filterQuery.toLowerCase())
    )
  }

  const toggleExpand = (code) => {
    if (expandedCode === code) {
      setExpandedCode(null)
    } else {
      setExpandedCode(code)
    }
  }

  return (
    <div className="w-full mt-6 space-y-4">
      {/* Search Input Bar */}
      <div className="flex justify-between items-center bg-surface/20 p-3 rounded-lg border border-border/60">
        <span className="text-xs text-text-secondary">
          Compiler validations run during AST generation. Click an error code to view syntax solutions.
        </span>
        <div className="relative w-full sm:w-64 shrink-0 ml-4">
          <span className="absolute inset-y-0 left-3 flex items-center text-text-muted text-xs">
            <i className="fa-solid fa-magnifying-glass" />
          </span>
          <input
            type="text"
            placeholder="Search error codes (e.g. E203)..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="w-full rounded-md border border-border bg-white py-1.5 pl-8 pr-3 text-xs text-text-primary placeholder-text-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Accordion list of Errors */}
      <div className="space-y-2.5">
        {getFilteredErrors().map((err) => {
          const isExpanded = expandedCode === err.code
          return (
            <article
              key={err.code}
              className={`rounded-xl border transition-all ${
                isExpanded ? 'border-accent bg-white shadow-sm' : 'border-border bg-white hover:border-accent/40 shadow-sm'
              }`}
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleExpand(err.code)}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 select-none"
                aria-expanded={isExpanded}
              >
                <div className="flex items-center gap-3">
                  <span className={`rounded px-2.5 py-0.75 font-mono text-xs font-bold border transition-colors ${
                    isExpanded 
                      ? 'bg-red-50 border-red-200 text-red-600'
                      : 'bg-surface border-border text-text-secondary'
                  }`}>
                    {err.code}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-text-primary font-display">{err.name}</h4>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline text-[10px] text-text-muted">Type Check Diagnostic</span>
                  <i className={`fa-solid ${isExpanded ? 'fa-chevron-up text-accent' : 'fa-chevron-down text-text-muted'} text-xs`} />
                </div>
              </button>

              {/* Accordion Content */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-1 border-t border-border/40 space-y-4 animate-in fade-in duration-200">
                  <p className="text-xs text-text-secondary leading-relaxed bg-surface/30 p-3 rounded border border-border/30">
                    {err.description}
                  </p>

                  {/* Bad vs Good Code Comparison */}
                  <div className="grid gap-4 lg:grid-cols-2">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 flex items-center gap-1.5">
                        <i className="fa-solid fa-circle-xmark text-[11px]" /> Syntax Violation
                      </span>
                      <CodeBlock
                        title="invalid_code.zq"
                        code={err.badCode}
                        language="zoriqa"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-green-600 flex items-center gap-1.5">
                        <i className="fa-solid fa-circle-check text-[11px]" /> Resolved Code
                      </span>
                      <CodeBlock
                        title="valid_code.zq"
                        code={err.goodCode}
                        language="zoriqa"
                      />
                    </div>
                  </div>

                  <div className="bg-[#FAF8F5] rounded-lg p-3.5 text-xs border border-border">
                    <strong className="text-text-primary block mb-1">Resolution Guide:</strong>
                    <span className="text-text-secondary leading-relaxed">{err.resolution}</span>
                  </div>
                </div>
              )}
            </article>
          )
        })}

        {getFilteredErrors().length === 0 && (
          <div className="text-center py-10 rounded-xl border border-border bg-white text-text-secondary">
            No diagnostic error codes found matching your search.
          </div>
        )}
      </div>
    </div>
  )
}
