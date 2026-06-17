import { useEffect, useState, useRef } from 'react'
import ZoriqaHero from '../components/zoriqa/ZoriqaHero'
import ZoriqaSidebar from '../components/zoriqa/ZoriqaSidebar'
import ZoriqaSection from '../components/zoriqa/ZoriqaSection'
import PageSeo from '../components/PageSeo'
import { zoriqaDocs } from '../data/zoriqaDocs'
import '../styles/zoriqa-docs.css'

export default function ZoriqaDocs() {
  const [activeSectionId, setActiveSectionId] = useState('overview')
  const observersRef = useRef({})

  useEffect(() => {
    // Scrollspy setup using IntersectionObserver for high performance
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // Trigger when section is in the top-middle third
      threshold: 0
    }

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSectionId(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(handleIntersect, observerOptions)

    // Observe each section in the documentation list
    zoriqaDocs.forEach((section) => {
      const el = document.getElementById(section.id)
      if (el) {
        observer.observe(el)
        observersRef.current[section.id] = el
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <PageSeo
        title="Zoriqa Documentation | Sachin Portfolio"
        description="Comprehensive language manual, syntax reference, 27 built-in components catalog, reactivity guides, and CLI operations for the Zoriqa frontend language."
        path="/zoriqa"
      />

      <div className="min-h-screen bg-bg text-text-primary flex flex-col">
        {/* Top Hero Section */}
        <ZoriqaHero />

        {/* Documentation Content Area */}
        <div className="mx-auto flex w-full max-w-none flex-col lg:flex-row gap-8 px-6 py-10 md:px-10 lg:px-12">
          {/* Sticky Left Sidebar Navigation */}
          <ZoriqaSidebar sections={zoriqaDocs} activeSectionId={activeSectionId} />

          {/* Right Scrollable Content Blocks */}
          <div className="min-w-0 flex-1 space-y-8">
            {zoriqaDocs.map((section) => (
              <ZoriqaSection key={section.id} section={section} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
