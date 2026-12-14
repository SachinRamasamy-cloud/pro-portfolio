import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Korlix', to: '/korlix' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const progressRef = useRef(null)
  const tickingRef = useRef(false)
  const lastProgressRef = useRef(-1)
  const moreRef = useRef(null)

  useEffect(() => {
    const updateProgress = () => {
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = pageHeight > 0 ? window.scrollY / pageHeight : 0
      const rounded = Math.round(progress * 1000) / 1000
      const scrolled = window.scrollY > 50

      setIsScrolled(scrolled)

      if (progressRef.current && rounded !== lastProgressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`
        lastProgressRef.current = rounded
      }
      tickingRef.current = false
    }

    const onScroll = () => {
      if (tickingRef.current) return
      tickingRef.current = true
      window.requestAnimationFrame(updateProgress)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    function handleClickOutside(event) {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const MAIN_LINKS = LINKS.slice(0, 5)
  const DROPDOWN_LINKS = LINKS.slice(5)

  return (
    <header className={`sticky top-0 z-50 border-b border-border/60 bg-bg/85 backdrop-blur-md transition-shadow duration-300 ${
      isScrolled ? 'shadow-xl shadow-black/10' : 'shadow-none'
    }`}>
      <div className="h-[2px] w-full bg-transparent">
        <div
          ref={progressRef}
          className="h-full bg-gradient-to-r from-accent to-[#b38b56]"
          style={{ transform: 'scaleX(0)', transformOrigin: 'left center', willChange: 'transform' }}
        />
      </div>

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
        <NavLink
          to="/"
          className="relative flex min-w-[180px] items-center justify-start overflow-hidden"
          onClick={() => setOpen(false)}
        >
          <Motion.span
            initial={false}
            animate={isScrolled ? { x: 30, opacity: 0, scale: 0.95 } : { x: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="font-display text-2xl text-text-primary"
          >
            Sachin
          </Motion.span>

          <Motion.img
            src="/logo.png"
            alt="Sachin Logo"
            initial={false}
            animate={isScrolled ? { x: 0, opacity: 1, scale: 1 } : { x: -40, opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="absolute left-0 h-10 w-10 rounded-full border border-border bg-white/80 shadow-lg"
          />
        </NavLink>

        <div className="hidden md:flex items-center gap-2">
          {MAIN_LINKS.map((link) => {
            const isKorlix = link.label === 'Korlix'
            return (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) => {
                  if (isKorlix) {
                    return `nav-pill border border-accent/20 bg-accent/5 text-accent font-semibold flex items-center gap-1.5 hover:bg-accent/10 hover:border-accent/40 ${
                      isActive ? 'bg-accent/15 border-accent/50 shadow-sm' : ''
                    }`
                  }
                  return `nav-pill ${isActive ? 'nav-pill-active' : ''}`
                }}
              >
                {link.label}
                {isKorlix && <span className="h-1.5 w-1.5 rounded-full bg-green-500 zq-live-indicator" />}
              </NavLink>
            )
          })}

          {/* More Dropdown */}
          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className={`nav-pill flex items-center gap-1 border border-transparent hover:border-border hover:bg-white/50 text-text-secondary hover:text-text-primary transition-all ${
                moreOpen ? 'border-border bg-white/70 text-text-primary' : ''
              }`}
              aria-expanded={moreOpen}
            >
              More <i className="fa-solid fa-chevron-down text-[10px]" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 mt-2 w-40 rounded-lg border border-border bg-bg p-1.5 shadow-lg z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                {DROPDOWN_LINKS.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-md px-3.5 py-2 text-xs text-text-secondary hover:bg-accent/5 hover:text-accent transition-colors ${
                        isActive ? 'text-accent font-bold bg-accent/10' : ''
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink className="btn-primary ml-2" to="/contact">
            Let&apos;s Talk
          </NavLink>
        </div>

        <button
          type="button"
          className="md:hidden rounded-md border border-border px-3 py-2 text-text-primary"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <Motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="border-t border-border bg-surface px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {LINKS.map((link) => {
              const isKorlix = link.label === 'Korlix'
              return (
                <NavLink
                  key={link.label}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => {
                    if (isKorlix) {
                      return `flex items-center gap-1.5 font-semibold text-accent transition-colors ${
                        isActive ? 'underline decoration-2 underline-offset-4' : ''
                      }`
                    }
                    return `text-text-secondary transition-colors hover:text-text-primary ${isActive ? 'text-accent' : ''}`
                  }}
                >
                  {link.label}
                  {isKorlix && <span className="h-1.5 w-1.5 rounded-full bg-green-500 zq-live-indicator" />}
                </NavLink>
              )
            })}
            <NavLink to="/contact" className="btn-primary mt-2 text-center" onClick={() => setOpen(false)}>
              Let&apos;s Talk
            </NavLink>
          </div>
        </Motion.div>
      )}
    </header>
  )
}
