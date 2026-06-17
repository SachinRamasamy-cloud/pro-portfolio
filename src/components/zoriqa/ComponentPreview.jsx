import { useState } from 'react'

export default function ComponentPreview({ componentName }) {
  const [toggleState, setToggleState] = useState(false)
  const [sliderVal, setSliderVal] = useState(60)
  const [rating, setRating] = useState(5)
  const [selectedTab, setSelectedTab] = useState('features')

  // Helper styles representing Zoriqa tone configurations mapped to Tailwind
  const toneClasses = {
    primary: {
      solid: 'bg-accent text-white border-transparent hover:bg-accent-hover',
      soft: 'bg-accent/10 text-accent border-transparent hover:bg-accent/15',
      outline: 'bg-transparent text-accent border-accent hover:bg-accent/5'
    },
    success: {
      solid: 'bg-green-600 text-white border-transparent hover:bg-green-700',
      soft: 'bg-green-50 text-green-700 border-transparent hover:bg-green-100',
      outline: 'bg-transparent text-green-600 border-green-600 hover:bg-green-50'
    },
    warning: {
      solid: 'bg-yellow-500 text-black border-transparent hover:bg-yellow-600',
      soft: 'bg-yellow-50 text-yellow-800 border-transparent hover:bg-yellow-100',
      outline: 'bg-transparent text-yellow-600 border-yellow-600 hover:bg-yellow-50'
    },
    danger: {
      solid: 'bg-red-600 text-white border-transparent hover:bg-red-700',
      soft: 'bg-red-50 text-red-700 border-transparent hover:bg-red-100',
      outline: 'bg-transparent text-red-600 border-red-600 hover:bg-red-50'
    },
    info: {
      solid: 'bg-blue-600 text-white border-transparent hover:bg-blue-700',
      soft: 'bg-blue-50 text-blue-700 border-transparent hover:bg-blue-100',
      outline: 'bg-transparent text-blue-600 border-blue-600 hover:bg-blue-50'
    },
    neutral: {
      solid: 'bg-text-secondary text-bg border-transparent hover:bg-text-primary',
      soft: 'bg-border/30 text-text-secondary border-transparent hover:bg-border/50',
      outline: 'bg-transparent text-text-secondary border-border hover:bg-surface/50'
    }
  }

  const renderContent = () => {
    switch (componentName.toLowerCase()) {
      case 'navbar':
        return (
          <div className="w-full rounded-lg border border-border bg-white p-1.5 shadow-sm">
            <div className="flex items-center justify-between px-4 py-2">
              <span className="font-display text-lg font-bold text-text-primary">Zoriqa CLI</span>
              <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-text-secondary">
                <span className="text-accent cursor-pointer">Features</span>
                <span className="hover:text-text-primary cursor-pointer">Pricing</span>
                <span className="hover:text-text-primary cursor-pointer">Documentation</span>
              </div>
              <button className="rounded-md bg-accent px-3 py-1 text-xs text-white hover:bg-accent-hover transition-colors">
                Sign Up
              </button>
            </div>
          </div>
        )
      case 'footer':
        return (
          <div className="w-full rounded-lg border border-border bg-surface/50 p-4 text-center">
            <p className="text-xs text-text-secondary">© 2026 Zoriqa Project. Open-source compiler pipeline.</p>
            <div className="mt-2 flex justify-center gap-4 text-xs text-text-muted">
              <span className="hover:text-text-secondary cursor-pointer">GitHub</span>
              <span className="hover:text-text-secondary cursor-pointer">Sitemap</span>
              <span className="hover:text-text-secondary cursor-pointer">Telemetry Settings</span>
            </div>
          </div>
        )
      case 'sidebar':
        return (
          <div className="w-48 rounded-lg border border-border bg-white p-3 shadow-sm flex flex-col gap-1.5">
            <div className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-text-muted">Main Menu</div>
            <div className="zq-nav-item zq-nav-item-active text-xs cursor-pointer"><i className="fa-solid fa-gauge mr-2" />Dashboard</div>
            <div className="zq-nav-item text-xs cursor-pointer"><i className="fa-solid fa-code mr-2" />Source Files</div>
            <div className="zq-nav-item text-xs cursor-pointer"><i className="fa-solid fa-gear mr-2" />System CLI</div>
          </div>
        )
      case 'tabs':
        return (
          <div className="w-full flex flex-col gap-2">
            <div className="flex border-b border-border">
              {['features', 'security', 'billing'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`border-b-2 px-4 py-2 text-xs font-medium capitalize transition-colors ${
                    selectedTab === tab
                      ? 'border-accent text-accent'
                      : 'border-transparent text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="p-3 text-xs text-text-secondary bg-white rounded-md border border-border">
              {selectedTab === 'features' && 'Compiler parameters, reactivity queue, JIT CSS rules.'}
              {selectedTab === 'security' && 'Deterministic namespace overrides, scoped variable limits.'}
              {selectedTab === 'billing' && 'Metered pipeline tokens, active deployment instances.'}
            </div>
          </div>
        )
      case 'modal':
        return (
          <div className="rounded-lg border border-border bg-white p-5 shadow-lg max-w-sm text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600">
              <i className="fa-solid fa-triangle-exclamation" />
            </div>
            <h4 className="mt-3 font-display text-base font-semibold text-text-primary">Confirm Compiler Action</h4>
            <p className="mt-2 text-xs text-text-secondary">Are you sure you want to flush cached JIT styling classes?</p>
            <div className="mt-4 flex justify-center gap-2">
              <button className="rounded-md border border-border bg-white px-3 py-1.5 text-xs text-text-secondary hover:bg-surface">Cancel</button>
              <button className="rounded-md bg-red-600 px-3 py-1.5 text-xs text-white hover:bg-red-700">Delete Cache</button>
            </div>
          </div>
        )
      case 'hero':
        return (
          <div className="w-full rounded-xl border border-border bg-gradient-to-br from-bg to-surface p-8 text-center shadow-sm">
            <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">Introducing V1.2</span>
            <h3 className="mt-3 font-display text-2xl font-bold text-text-primary">Supercharge UI Layouts</h3>
            <p className="mx-auto mt-2 max-w-md text-xs text-text-secondary">A compilable design system with zero Javascript package load overhead.</p>
            <div className="mt-5 flex justify-center gap-2">
              <button className="rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white shadow hover:bg-accent-hover">Get Started</button>
              <button className="rounded-md border border-border bg-white px-4 py-2 text-xs font-semibold text-text-secondary hover:bg-surface">GitHub Repo</button>
            </div>
          </div>
        )
      case 'timeline':
        return (
          <div className="flex flex-col gap-4 pl-4 border-l border-border relative">
            <div className="relative">
              <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-accent" />
              <div className="text-[10px] font-bold text-accent">March 2026</div>
              <h5 className="text-xs font-semibold text-text-primary">SPA Compiler Active</h5>
              <p className="text-[11px] text-text-secondary mt-0.5">Resolved file-based dynamic routes.</p>
            </div>
            <div className="relative">
              <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-accent/40" />
              <div className="text-[10px] font-bold text-text-muted">June 2026</div>
              <h5 className="text-xs font-semibold text-text-primary">Reactive Engine Hooked</h5>
              <p className="text-[11px] text-text-secondary mt-0.5">Integrated input variable bindings.</p>
            </div>
          </div>
        )
      case 'faq':
        return (
          <div className="w-full flex flex-col gap-2">
            <details className="group rounded-md border border-border bg-white p-2.5 [&_summary::-webkit-details-marker]:hidden" open>
              <summary className="flex cursor-pointer items-center justify-between text-xs font-semibold text-text-primary">
                <span>How are components transformed?</span>
                <span className="text-accent group-open:rotate-180 transition-transform"><i className="fa-solid fa-chevron-down" /></span>
              </summary>
              <p className="mt-2 text-[11px] leading-relaxed text-text-secondary">The compiler parses component tokens and compiles them directly to standard HTML primitives at build time.</p>
            </details>
          </div>
        )
      case 'gallery':
        return (
          <div className="grid grid-cols-3 gap-2 w-full">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-square rounded-md border border-border bg-surface flex items-center justify-center text-text-muted text-xs">
                <i className="fa-regular fa-image text-lg" />
              </div>
            ))}
          </div>
        )
      case 'testimonial':
        return (
          <div className="rounded-lg border border-border bg-white p-4 shadow-sm max-w-sm">
            <div className="flex gap-0.5 text-accent text-xs">
              {[1, 2, 3, 4, 5].map((s) => (
                <i key={s} className="fa-solid fa-star" />
              ))}
            </div>
            <p className="mt-2 text-xs italic text-text-secondary">"Slashing package load speeds and runtime dependencies completely transformed our project delivery workflow."</p>
            <div className="mt-3 flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent text-xs">JD</div>
              <div>
                <h5 className="text-xs font-semibold text-text-primary">Jane Doe</h5>
                <p className="text-[10px] text-text-muted">Principal SaaS Engineer</p>
              </div>
            </div>
          </div>
        )
      case 'stat-card':
        return (
          <div className="rounded-lg border border-border bg-white p-4 shadow-sm w-44">
            <span className="text-[10px] uppercase tracking-wider text-text-muted">DOM Node Redux</span>
            <h4 className="mt-1 font-display text-2xl font-bold text-green-600">-85.4%</h4>
            <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-green-600">
              <i className="fa-solid fa-arrow-down" />
              <span>Optimization spike</span>
            </div>
          </div>
        )
      case 'feature-card':
        return (
          <div className="rounded-lg border border-border bg-white p-4 shadow-sm max-w-xs hover:border-accent transition-colors">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-accent/10 text-accent">
              <i className="fa-solid fa-rocket" />
            </div>
            <h4 className="mt-3 text-xs font-bold text-text-primary">Zero Runtime Overhead</h4>
            <p className="mt-1.5 text-[11px] text-text-secondary leading-relaxed">No bulky UI package files are loaded to client web browsers on page requests.</p>
          </div>
        )
      case 'profile-card':
        return (
          <div className="rounded-lg border border-border bg-white p-4 shadow-sm max-w-xs text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent text-sm">SR</div>
            <h4 className="mt-3 text-sm font-semibold text-text-primary">Sachin Ramasamy</h4>
            <p className="text-[10px] text-text-muted">SaaS & Web Developer</p>
            <p className="mt-2 text-xs text-text-secondary">Designing compiler layers, JIT systems, and portfolio applications.</p>
            <div className="mt-4 flex justify-center gap-3 text-text-muted text-xs">
              <span className="hover:text-accent cursor-pointer"><i className="fa-brands fa-github" /></span>
              <span className="hover:text-accent cursor-pointer"><i className="fa-brands fa-linkedin" /></span>
            </div>
          </div>
        )
      case 'pricing-card':
        return (
          <div className="rounded-lg border-2 border-accent bg-white p-5 shadow-md max-w-xs relative overflow-hidden">
            <span className="absolute right-[-24px] top-[14px] rotate-45 bg-accent px-8 py-0.5 text-[8px] font-bold text-white uppercase tracking-widest">Popular</span>
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">Professional</h4>
            <h3 className="mt-2 font-display text-2xl font-bold text-text-primary">$49<span className="text-xs font-normal text-text-muted">/month</span></h3>
            <ul className="mt-4 flex flex-col gap-2 text-[11px] text-text-secondary">
              <li><i className="fa-solid fa-check text-accent mr-1.5" /> Unlimited compilations</li>
              <li><i className="fa-solid fa-check text-accent mr-1.5" /> Priority check pipelines</li>
              <li><i className="fa-solid fa-check text-accent mr-1.5" /> Automated server logs</li>
            </ul>
            <button className="mt-5 w-full rounded bg-accent py-1.5 text-xs font-bold text-white hover:bg-accent-hover transition-colors">Select Tier</button>
          </div>
        )
      case 'dashboard-card':
        return (
          <div className="rounded-lg border border-border bg-white shadow-sm overflow-hidden w-64">
            <div className="border-b border-border bg-surface/40 px-3 py-2 flex items-center justify-between">
              <span className="text-xs font-bold text-text-primary">AST Output Status</span>
              <span className="rounded bg-green-50 px-1.5 py-0.5 text-[9px] font-bold text-green-700">Healthy</span>
            </div>
            <div className="p-3 text-[11px] text-text-secondary">
              Tokens generated: 452. Node count: 12. Slot reference resolved.
            </div>
          </div>
        )
      case 'alert':
        return (
          <div className="w-full flex flex-col gap-2">
            <div className="flex items-center gap-2 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-800">
              <i className="fa-solid fa-circle-check text-green-600" />
              <span><strong>Success:</strong> Source assets compiled cleanly to `./dist`.</span>
            </div>
            <div className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
              <i className="fa-solid fa-triangle-exclamation text-red-600" />
              <span><strong>Error:</strong> ZQ-E203: Attempted assignment to Let binding 'count'.</span>
            </div>
          </div>
        )
      case 'badge':
        return (
          <div className="flex flex-wrap gap-1.5">
            <span className="inline-block rounded bg-accent/15 px-2 py-0.5 text-xs font-medium text-accent">Primary Soft</span>
            <span className="inline-block rounded-full border border-accent bg-transparent px-2.5 py-0.5 text-xs font-medium text-accent">Outline</span>
            <span className="inline-block rounded bg-green-600 px-2 py-0.5 text-xs font-medium text-white">Success Solid</span>
            <span className="inline-block rounded bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">Danger Soft</span>
          </div>
        )
      case 'btn-group':
        return (
          <div className="inline-flex rounded-md border border-border bg-white shadow-sm overflow-hidden">
            <button className="border-r border-border px-3 py-1.5 text-xs text-accent bg-accent/5 font-semibold">Layout View</button>
            <button className="border-r border-border px-3 py-1.5 text-xs text-text-secondary hover:bg-surface">Tree Tokens</button>
            <button className="px-3 py-1.5 text-xs text-text-secondary hover:bg-surface">Diagnostics</button>
          </div>
        )
      case 'search-bar':
        return (
          <div className="relative w-full max-w-xs">
            <span className="absolute inset-y-0 left-3 flex items-center text-text-muted text-xs">
              <i className="fa-solid fa-magnifying-glass" />
            </span>
            <input
              type="text"
              placeholder="Search compiler guides..."
              className="w-full rounded-md border border-border bg-white py-1.5 pl-8 pr-3 text-xs text-text-primary placeholder-text-muted focus:border-accent focus:outline-none"
              readOnly
            />
          </div>
        )
      case 'file-drop':
        return (
          <div className="w-full rounded-lg border-2 border-dashed border-border hover:border-accent bg-white px-4 py-6 text-center cursor-pointer transition-colors">
            <i className="fa-solid fa-cloud-arrow-up text-lg text-accent" />
            <p className="mt-2 text-xs font-medium text-text-primary">Drag & drop files here</p>
            <p className="mt-0.5 text-[10px] text-text-muted">Accepts Zoriqa source format (.zq)</p>
          </div>
        )
      case 'otp-input':
        return (
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <input
                key={i}
                type="text"
                maxLength="1"
                value={i === 1 ? '4' : i === 2 ? '2' : ''}
                className="h-8 w-8 rounded border border-border bg-white text-center text-xs font-semibold text-text-primary focus:border-accent focus:outline-none"
                readOnly
              />
            ))}
          </div>
        )
      case 'checkbox':
        return (
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={toggleState}
              onChange={() => setToggleState(!toggleState)}
              className="h-4 w-4 rounded border-border text-accent focus:ring-accent"
            />
            <span className="text-xs text-text-secondary">Enable AST compiler caching</span>
          </label>
        )
      case 'radio':
        return (
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input type="radio" name="preview-radio" defaultChecked className="h-4 w-4 text-accent" />
              <span className="text-xs text-text-secondary">HTML SPA bundles (default)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input type="radio" name="preview-radio" className="h-4 w-4 text-accent" />
              <span className="text-xs text-text-secondary">WASM binary targets</span>
            </label>
          </div>
        )
      case 'switch':
        return (
          <label className="flex items-center gap-2 cursor-pointer">
            <div
              onClick={() => setToggleState(!toggleState)}
              className={`h-5 w-9 rounded-full p-0.5 transition-colors duration-200 ease-in-out ${
                toggleState ? 'bg-accent' : 'bg-border'
              }`}
            >
              <div
                className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out ${
                  toggleState ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </div>
            <span className="text-xs text-text-secondary">Watch Mode</span>
          </label>
        )
      case 'range':
        return (
          <div className="w-full flex flex-col gap-1.5">
            <div className="flex justify-between text-[10px] font-bold text-text-secondary">
              <span>Dev server port</span>
              <span>{3000 + sliderVal}</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderVal}
              onChange={(e) => setSliderVal(parseInt(e.target.value))}
              className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
            />
          </div>
        )
      case 'helper-text':
        return (
          <div>
            <input type="text" placeholder="Username" className="rounded border border-border px-2 py-1 text-xs focus:outline-none" readOnly />
            <p className="mt-1 text-[10px] text-text-muted">Usernames must contain only alphanumeric ASCII characters.</p>
          </div>
        )
      case 'field':
        return (
          <div className="w-full flex flex-col gap-1">
            <span className="text-xs font-bold text-text-primary">Source Entry File</span>
            <input
              type="text"
              placeholder="e.g. index.zq"
              className="w-full rounded border border-border px-2.5 py-1.5 text-xs text-text-primary focus:border-accent focus:outline-none bg-white"
              readOnly
            />
            <span className="text-[10px] text-text-muted">Points to the root compilation pipeline definition.</span>
          </div>
        )
      default:
        return <p className="text-xs text-text-secondary">Component preview model loaded.</p>
    }
  }

  return (
    <div className="w-full max-w-md bg-transparent flex flex-col items-center justify-center p-2.5">
      {renderContent()}
    </div>
  )
}
