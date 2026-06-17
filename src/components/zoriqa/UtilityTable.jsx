import { useState } from 'react'
import { spacingScale, colorHues, utilityCategories } from '../../data/zoriqaUtilities'

const HUE_HSL_MAP = {
  slate: { h: 215, s: 16 },
  gray: { h: 220, s: 9 },
  zinc: { h: 240, s: 5 },
  neutral: { h: 0, s: 0 },
  stone: { h: 24, s: 5 },
  red: { h: 0, s: 84 },
  orange: { h: 24, s: 95 },
  amber: { h: 38, s: 92 },
  yellow: { h: 45, s: 93 },
  lime: { h: 84, s: 81 },
  green: { h: 142, s: 70 },
  emerald: { h: 160, s: 84 },
  teal: { h: 173, s: 80 },
  cyan: { h: 188, s: 86 },
  sky: { h: 199, s: 89 },
  blue: { h: 221, s: 83 },
  indigo: { h: 239, s: 84 },
  violet: { h: 262, s: 83 },
  purple: { h: 271, s: 91 },
  fuchsia: { h: 292, s: 84 },
  pink: { h: 330, s: 81 },
  rose: { h: 349, s: 89 }
}

const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']

const SHADE_LIGHTNESS = {
  '50': 96,
  '100': 91,
  '200': 82,
  '300': 70,
  '400': 58,
  '500': 46,
  '600': 37,
  '700': 29,
  '800': 21,
  '900': 15,
  '950': 8
}

export default function UtilityTable({ showOnlyColors = false }) {
  const [activeTab, setActiveTab] = useState(showOnlyColors ? 'colors' : 'spacing')
  const [filterQuery, setFilterQuery] = useState('')

  const getFilteredCategories = () => {
    return utilityCategories.filter(cat =>
      cat.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      cat.syntax.toLowerCase().includes(filterQuery.toLowerCase())
    )
  }

  return (
    <div className="w-full rounded-xl border border-border bg-white shadow-sm overflow-hidden mt-6">
      {/* Table Navigation Header */}
      {!showOnlyColors && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between border-b border-border bg-surface/30 p-4 gap-3">
          <div className="flex gap-2">
            <button
              onClick={() => { setActiveTab('spacing'); setFilterQuery(''); }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold tracking-wide border transition-all ${
                activeTab === 'spacing'
                  ? 'border-accent bg-accent/5 text-accent'
                  : 'border-border bg-white text-text-secondary hover:text-text-primary'
              }`}
            >
              Spacing Scale
            </button>
            <button
              onClick={() => { setActiveTab('classes'); setFilterQuery(''); }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold tracking-wide border transition-all ${
                activeTab === 'classes'
                  ? 'border-accent bg-accent/5 text-accent'
                  : 'border-border bg-white text-text-secondary hover:text-text-primary'
              }`}
            >
              Classes List
            </button>
          </div>

          {activeTab === 'classes' && (
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-text-muted text-xs">
                <i className="fa-solid fa-magnifying-glass" />
              </span>
              <input
                type="text"
                placeholder="Search classes..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="w-full sm:w-48 rounded-md border border-border bg-white py-1.5 pl-8 pr-3 text-xs text-text-primary placeholder-text-muted focus:border-accent focus:outline-none"
              />
            </div>
          )}
        </div>
      )}

      {/* Spacing Scale Tab */}
      {activeTab === 'spacing' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border bg-surface/10 text-text-secondary font-bold">
                <th className="px-5 py-3">Zoriqa Scale Unit</th>
                <th className="px-5 py-3">CSS Pixel Size</th>
                <th className="px-5 py-3">Description</th>
                <th className="px-5 py-3">Visual Preview</th>
              </tr>
            </thead>
            <tbody>
              {spacingScale.map((item) => (
                <tr key={item.value} className="border-b border-border hover:bg-surface/10 transition-colors">
                  <td className="px-5 py-3 font-mono font-bold text-accent">{item.value}</td>
                  <td className="px-5 py-3 font-mono text-text-primary">{item.pixels}</td>
                  <td className="px-5 py-3 text-text-secondary">{item.description}</td>
                  <td className="px-5 py-3">
                    <div
                      className="bg-accent/30 h-4 rounded-sm"
                      style={{ width: parseInt(item.pixels) > 0 ? `${Math.min(parseInt(item.pixels), 160)}px` : '4px' }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Color Palettes Tab */}
      {activeTab === 'colors' && (
        <div className="overflow-x-auto">
          <div className="p-4 bg-surface/20 border-b border-border text-xs text-text-secondary leading-relaxed">
            <span className="font-bold text-text-primary">Color Class Syntax:</span>{' '}
            Use prefix tags like <code className="bg-surface px-1 py-0.5 rounded font-mono text-accent">bg-[hue]-[shade]</code>,{' '}
            <code className="bg-surface px-1 py-0.5 rounded font-mono text-accent">text-[hue]-[shade]</code>, and{' '}
            <code className="bg-surface px-1 py-0.5 rounded font-mono text-accent">border-[hue]-[shade]</code>.{' '}
            Hover over the color blocks to preview the utility class and visual shade.
          </div>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border bg-surface/10 text-text-secondary font-bold">
                <th className="px-5 py-3 w-28">Color Hue</th>
                <th className="px-5 py-3 w-40">Sample Classes</th>
                <th className="px-5 py-3">Shade Scale (50 - 950)</th>
              </tr>
            </thead>
            <tbody>
              {colorHues.map((hueItem) => {
                const hue = hueItem.hue
                const hueInfo = HUE_HSL_MAP[hue] || { h: 0, s: 0 }
                return (
                  <tr key={hue} className="border-b border-border hover:bg-surface/5 transition-colors">
                    <td className="px-5 py-3.5 align-middle">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-border shrink-0"
                          style={{ backgroundColor: `hsl(${hueInfo.h}, ${hueInfo.s}%, 48%)` }}
                        />
                        <span className="font-bold text-text-primary capitalize">{hue}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[11px] text-accent align-middle">
                      <div>bg-{hue}-500</div>
                      <div className="text-[10px] text-text-muted mt-0.5">text-{hue}-50</div>
                    </td>
                    <td className="px-5 py-3.5 align-middle">
                      <div className="flex flex-wrap gap-1">
                        {SHADES.map((shade) => {
                          const lightness = SHADE_LIGHTNESS[shade] || 50
                          const colorStyle = `hsl(${hueInfo.h}, ${hueInfo.s}%, ${lightness}%)`
                          const bgClass = `bg-${hue}-${shade}`
                          const textClass = `text-${hue}-${shade}`
                          return (
                            <div
                              key={shade}
                              className="group relative cursor-pointer"
                            >
                              <div
                                className="h-6 w-6 rounded border border-black/5 hover:scale-110 hover:shadow transition-transform"
                                style={{ backgroundColor: colorStyle }}
                                title={`${bgClass} / ${textClass}`}
                              />
                              {/* Hover Tooltip Popup */}
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block z-20 rounded bg-text-secondary px-2.5 py-1.5 text-[10px] font-mono text-bg shadow-md whitespace-nowrap">
                                <span className="font-bold block text-white">{bgClass}</span>
                                <span className="block text-white/80">{textClass}</span>
                                <span className="text-[9px] text-accent/80 block mt-0.5">{colorStyle}</span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Classes List Tab */}
      {activeTab === 'classes' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border bg-surface/10 text-text-secondary font-bold">
                <th className="px-5 py-3 w-40">Utility Category</th>
                <th className="px-5 py-3">Syntax & Examples</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredCategories().map((cat) => (
                <tr key={cat.name} className="border-b border-border hover:bg-surface/10 transition-colors">
                  <td className="px-5 py-3 font-bold text-text-primary align-top">{cat.name}</td>
                  <td className="px-5 py-3 font-mono text-xs text-accent whitespace-pre-wrap leading-relaxed py-3.5">
                    {cat.syntax}
                  </td>
                </tr>
              ))}
              {getFilteredCategories().length === 0 && (
                <tr>
                  <td colSpan="2" className="px-5 py-8 text-center text-text-secondary">
                    No utility classes found matching your query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
