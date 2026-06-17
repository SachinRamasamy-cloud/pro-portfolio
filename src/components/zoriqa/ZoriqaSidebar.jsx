import { useState } from 'react'

export default function ZoriqaSidebar({ sections, activeSectionId }) {
  const [isOpen, setIsOpen] = useState(false)

  // Group sections by their group category to match manual chapters
  const groups = sections.reduce((acc, curr) => {
    if (!acc[curr.group]) {
      acc[curr.group] = []
    }
    acc[curr.group].push(curr)
    return acc
  }, {})

  const handleLinkClick = (id) => {
    setIsOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const renderSidebarContent = () => (
    <nav className="space-y-6">
      {Object.entries(groups).map(([groupName, items]) => (
        <div key={groupName} className="space-y-1">
          <h3 className="px-3 text-[10px] font-bold uppercase tracking-widest text-text-muted">
            {groupName}
          </h3>
          <div className="space-y-0.5">
            {items.map((item) => {
              const isActive = activeSectionId === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`zq-nav-item w-full text-left font-medium ${
                    isActive ? 'zq-nav-item-active' : ''
                  }`}
                >
                  {item.title}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </nav>
  )

  return (
    <>
      {/* Mobile Sticky Navigation Trigger Bar */}
      <div className="sticky top-[4.5rem] z-30 flex items-center justify-between border-b border-border bg-bg/90 p-4 backdrop-blur-md lg:hidden">
        <span className="text-xs font-semibold text-text-secondary">
          Active: <strong className="text-accent">
            {sections.find(s => s.id === activeSectionId)?.title || 'Overview'}
          </strong>
        </span>
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-semibold text-text-secondary shadow-sm hover:bg-surface"
          aria-label="Open documentation index"
        >
          <i className="fa-solid fa-list-ul" /> Index
        </button>
      </div>

      {/* Desktop Sticky Sidebar */}
      <aside className="zq-sidebar-scroll hidden w-72 shrink-0 lg:block border-r border-border/40 pr-6">
        <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto py-2">
          {renderSidebarContent()}
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop Overlay */}
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
          />

          {/* Drawer Panel */}
          <div className="relative flex w-full max-w-[280px] flex-col bg-bg border-r border-border p-6 shadow-xl z-10 transition-transform duration-300 transform translate-x-0">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
              <span className="font-display text-lg font-bold text-text-primary">Docs Index</span>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-md border border-border p-1.5 text-text-secondary hover:bg-surface"
                aria-label="Close documentation index"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="zq-sidebar-scroll overflow-y-auto flex-1 pr-1.5">
              {renderSidebarContent()}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
