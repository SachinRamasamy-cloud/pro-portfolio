import CodeBlock from './CodeBlock'
import UtilityTable from './UtilityTable'
import ComponentTable from './ComponentTable'
import ErrorCodeTable from './ErrorCodeTable'
import ZoriqaFeatureCard from './ZoriqaFeatureCard'
import { zoriqaCli } from '../../data/zoriqaCli'

export default function ZoriqaSection({ section }) {
  const { id, title, description, textBlocks = [], features = [], examples = [] } = section

  // Render horizontal pipeline flowchart for compiler pipeline
  const renderCompilerPipeline = () => {
    const steps = [
      { name: 'Lexer', icon: 'fa-solid fa-barcode', desc: 'Tokenizes Zoriqa source.' },
      { name: 'Parser', icon: 'fa-solid fa-tree', desc: 'Generates structured AST.' },
      { name: 'Validation', icon: 'fa-solid fa-shield-halved', desc: 'Runs static check rules.' },
      { name: 'Transform', icon: 'fa-solid fa-cubes', desc: 'Resolves UI components.' },
      { name: 'JIT CSS', icon: 'fa-solid fa-wand-magic-sparkles', desc: 'Extracts used utilities.' },
      { name: 'Output', icon: 'fa-solid fa-file-export', desc: 'Emits HTML, CSS, and JS.' }
    ]

    return (
      <div className="w-full mt-6 grid grid-cols-2 md:grid-cols-6 gap-3 relative">
        {steps.map((step, idx) => (
          <div
            key={step.name}
            className="rounded-lg border border-border bg-white p-3 text-center flex flex-col items-center justify-between relative shadow-sm hover:border-accent transition-colors"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent text-sm">
              <i className={step.icon} />
            </div>
            <h5 className="mt-2 text-xs font-bold text-text-primary">{step.name}</h5>
            <p className="mt-1 text-[10px] text-text-muted leading-tight">{step.desc}</p>
            
            {/* Horizontal Arrow Indicator */}
            {idx < steps.length - 1 && (
              <span className="hidden md:block absolute right-[-10px] top-1/2 -translate-y-1/2 text-accent/40 z-10 text-xs">
                <i className="fa-solid fa-chevron-right" />
              </span>
            )}
          </div>
        ))}
      </div>
    )
  }

  // Render custom native tag output mapping table
  const renderNativeTagsTable = () => {
    const tags = [
      { tag: 'view', output: 'main.zq-view', desc: 'Applies viewport grid setups, default flex boundaries, and page containers.' },
      { tag: 'row', output: 'div.zq-row', desc: 'Standard horizontal flexbox container mapping items side-by-side.' },
      { tag: 'column', output: 'div.zq-column', desc: 'Standard vertical flexbox stack aligning items column-wise.' },
      { tag: 'card', output: 'div.zq-card', desc: 'Padded card panel with borders, background fill, and border radius.' },
      { tag: 'btn', output: 'button.zq-button', desc: 'Standard click action trigger with built-in accessibility hooks.' },
      { tag: 'link', output: 'a.zq-link', desc: 'Navigation link mapping to static pages or external domains.' },
      { tag: 'input', output: 'input.zq-input', desc: 'Input controller support text bindings, focus, and key event hooks.' },
      { tag: 'list', output: 'ul.zq-list', desc: 'Unordered list wrapper applying margin defaults and list markers.' },
      { tag: 'item', output: 'li.zq-item', desc: 'Individual list item wrapper container.' },
      { tag: 'slot', output: 'slot', desc: 'Layout injection slot indicating viewport placement zones.' }
    ]

    return (
      <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-sm mt-6">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-border bg-surface/30 text-text-secondary font-bold">
              <th className="px-5 py-3 w-36">Zoriqa Tag</th>
              <th className="px-5 py-3 w-40">HTML Output Code</th>
              <th className="px-5 py-3">Description & Application</th>
            </tr>
          </thead>
          <tbody>
            {tags.map((t) => (
              <tr key={t.tag} className="border-b border-border hover:bg-surface/10 transition-colors">
                <td className="px-5 py-3 font-mono font-bold text-accent">{t.tag}</td>
                <td className="px-5 py-3 font-mono text-text-primary">{t.output}</td>
                <td className="px-5 py-3 text-text-secondary leading-relaxed">{t.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  // Render CLI Commands cards section
  const renderCliCommands = () => {
    return (
      <div className="mt-6 space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          {zoriqaCli.map((cli) => (
            <article
              key={cli.command}
              className="zq-cli-card rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-xs font-bold text-accent uppercase tracking-wider">{cli.name}</h4>
                <p className="mt-2 text-xs text-text-inverse/80 leading-relaxed">{cli.description}</p>
                
                <div className="mt-4 space-y-2">
                  <span className="text-[10px] font-bold text-text-muted block uppercase tracking-wide">Options</span>
                  <div className="grid gap-1">
                    {cli.arguments.map((arg) => (
                      <div key={arg.name} className="flex gap-2 text-[11px]">
                        <span className="font-mono text-accent font-semibold">{arg.name}</span>
                        <span className="text-text-muted">-</span>
                        <span className="text-text-inverse/70">{arg.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/5 space-y-1.5">
                <span className="text-[10px] font-bold text-text-muted block uppercase tracking-wide">Usage Example</span>
                <CodeBlock
                  title="Terminal Command"
                  code={cli.command}
                  language="bash"
                />
                <span className="text-[10px] text-text-muted mt-2 block">
                  <strong>Expected Result:</strong> {cli.output}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    )
  }

  // Render Timeline roadmap milestone card
  const renderRoadmapTimeline = () => {
    const milestones = [
      { version: 'V1.0', title: 'Static Website Compiler', desc: 'Introduces core indentation-based template compiler, layout engine, slot resolution, and basic single page build scripts.' },
      { version: 'V1.1', title: 'SPA Compiler Integration', desc: 'Adds directory structure parser for routing, window routing map generation, pushState history controllers, and fast client-side loads.' },
      { version: 'V1.2', title: 'Reactive Language Layer (Current)', desc: 'Integrates mutable state definitions, let constants, two-way input bindings, on-event listeners, actions, namespaces, and diagnostic warnings.' },
      { version: 'V1.3', title: 'Package Module System', desc: 'Establishes support for remote repository layouts imports, code sharing, component libraries distributions, and third-party styling tokens.' },
      { version: 'V1.4', title: 'WebAssembly (WASM) compiler', desc: 'Rewrites compiler runtime loops to support compile bindings to WASM targets for absolute performance optimization.' },
      { version: 'V1.5', title: 'Enterprise Tooling & Playground', desc: 'Launches browser-based compiler playgrounds, online live sandboxes, custom CLI project bootstrap guides, and analytics metrics dashboards.' }
    ]

    return (
      <div className="mt-6 border border-border bg-white rounded-xl p-5 md:p-6 shadow-sm">
        <div className="relative border-l border-border pl-4 space-y-8 ml-2.5">
          {milestones.map((ms) => {
            const isCurrent = ms.version === 'V1.2'
            return (
              <div key={ms.version} className="relative">
                {/* Milestone Node Ball */}
                <span className={`absolute -left-[22px] top-1 h-3 w-3 rounded-full border-2 border-white ${
                  isCurrent ? 'bg-accent ring-2 ring-accent/25' : 'bg-border/60'
                }`} />

                <div className="flex items-center gap-2">
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                    isCurrent ? 'bg-accent text-white' : 'bg-surface text-text-secondary'
                  }`}>
                    {ms.version}
                  </span>
                  {isCurrent && (
                    <span className="rounded bg-green-50 px-1.5 py-0.5 text-[9px] font-bold text-green-700">
                      Active Development
                    </span>
                  )}
                </div>

                <h4 className="mt-1.5 font-display text-base font-bold text-text-primary">
                  {ms.title}
                </h4>
                <p className="mt-1 text-xs text-text-secondary leading-relaxed">
                  {ms.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // Choose the dynamic widget based on section ID
  const renderSectionWidget = () => {
    switch (id) {
      case 'compiler-pipeline':
        return renderCompilerPipeline()
      case 'native-tags':
        return renderNativeTagsTable()
      case 'jit-css':
        return <UtilityTable />
      case 'color-classes':
        return <UtilityTable showOnlyColors={true} />
      case 'built-in-components':
        return <ComponentTable />
      case 'error-codes':
        return <ErrorCodeTable />
      case 'cli-commands':
        return renderCliCommands()
      case 'roadmap':
        return renderRoadmapTimeline()
      default:
        return null
    }
  }

  return (
    <section id={id} className="scroll-mt-28 py-4 first:pt-0 border-b border-border/20 last:border-none">
      {/* Section Header */}
      <h2 className="font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
        {title}
      </h2>
      
      <p className="mt-3 text-text-secondary text-sm md:text-base leading-relaxed">
        {description}
      </p>

      {/* Paragraph blocks */}
      {textBlocks.length > 0 && (
        <div className="mt-4 space-y-3">
          {textBlocks.map((p, idx) => (
            <p key={idx} className="text-text-secondary text-xs md:text-sm leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      )}

      {/* Feature cards layout grid */}
      {features.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {features.map((feat) => (
            <ZoriqaFeatureCard key={feat.title} title={feat.title} desc={feat.desc} />
          ))}
        </div>
      )}

      {/* Dynamic Tables, Pipeline, Timeline widgets */}
      {renderSectionWidget()}

      {/* Examples Code blocks */}
      {examples.length > 0 && (
        <div className="mt-6 space-y-4">
          {examples.map((ex, idx) => (
            <div key={idx} className="space-y-1.5">
              {ex.title && (
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">
                  Example: {ex.title}
                </span>
              )}
              <CodeBlock
                title={ex.title || `${id}_example.zq`}
                code={ex.code}
                language={ex.language || 'zoriqa'}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
