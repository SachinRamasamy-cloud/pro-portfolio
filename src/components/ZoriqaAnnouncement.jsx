import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion as Motion, AnimatePresence } from 'framer-motion'

export default function ZoriqaAnnouncement() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Check if user has already dismissed the popup announcement
    const dismissed = localStorage.getItem('zoriqa_released_announcement')
    if (!dismissed) {
      // Show announcement after a short 1.2s delay to not disrupt initial load
      const timer = setTimeout(() => {
        setVisible(true)
      }, 1200)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleDismiss = () => {
    setVisible(false)
    localStorage.setItem('zoriqa_released_announcement', 'dismissed')
  }

  return (
    <AnimatePresence>
      {visible && (
        <Motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-40 w-full max-w-sm rounded-xl border border-border bg-[#F5F1E8]/95 backdrop-blur-md p-5 shadow-2xl shadow-black/10 mx-auto left-6 sm:left-auto"
        >
          {/* Close Indicator Button */}
          <button
            onClick={handleDismiss}
            className="absolute top-3 right-3 text-text-muted hover:text-text-primary transition-colors p-1"
            aria-label="Dismiss announcement"
          >
            <i className="fa-solid fa-xmark text-xs" />
          </button>

          {/* Announcement Card Details */}
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <i className="fa-solid fa-rocket text-lg zq-live-indicator" />
            </div>
            
            <div className="min-w-0">
              <span className="text-[9px] uppercase tracking-widest text-accent font-bold">New Release</span>
              <h4 className="font-display text-base font-bold text-text-primary mt-0.5">
                Zoriqa Language V1.2 Live!
              </h4>
              <p className="mt-1.5 text-xs text-text-secondary leading-relaxed">
                Explore a compiles-to-pure-HTML frontend language with JIT styling utilities, reactive bindings, and custom layout slots.
              </p>

              <div className="mt-4 flex items-center gap-3">
                <Link
                  to="/zoriqa"
                  onClick={handleDismiss}
                  className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-accent-hover transition-colors flex items-center gap-1.5"
                >
                  <i className="fa-solid fa-book-open" /> Read Manual
                </Link>
                <button
                  onClick={handleDismiss}
                  className="text-xs font-semibold text-text-muted hover:text-text-primary transition-colors"
                >
                  Maybe Later
                </button>
              </div>
            </div>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  )
}
