import { useEffect, useState } from 'react'
import KorlixHero from '../components/korlix/KorlixHero'
import KorlixSidebar from '../components/korlix/KorlixSidebar'
import PageSeo from '../components/PageSeo'
import { korlixDocs } from '../data/korlixDocs'
import '../styles/zoriqa-docs.css'

function CodeExample({ code }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try { await navigator.clipboard.writeText(code); setCopied(true) }
    catch { setCopied(false) }
  }
  return (
    <div className="zq-code-block overflow-hidden rounded-xl border bg-[#110F0D] mt-5">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
        <span className="font-mono text-xs text-text-muted">Example</span>
        <button type="button" onClick={copy} className="text-xs text-text-muted">{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <pre className="zq-code-scroll overflow-x-auto p-5 text-sm leading-relaxed text-[#eae4d8]"><code>{code}</code></pre>
    </div>
  )
}

export default function KorlixDocs() {
  const [activeSectionId, setActiveSectionId] = useState('overview')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSectionId(entry.target.id)
    }, { rootMargin: '-20% 0px -60% 0px' })
    korlixDocs.forEach(section => {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageSeo title="Korlix Documentation | Sachin Portfolio" description="Korlix frontend language, .klx syntax, compiler architecture and developer tools." path="/korlix" />
      <div className="min-h-screen bg-bg text-text-primary flex flex-col">
        <KorlixHero />
        <div className="mx-auto flex w-full max-w-none flex-col lg:flex-row gap-8 px-6 py-10 md:px-10 lg:px-12">
          <KorlixSidebar sections={korlixDocs} activeSectionId={activeSectionId} />
          <div className="min-w-0 flex-1 space-y-8">
            {korlixDocs.map(section => (
              <section key={section.id} id={section.id} className="scroll-mt-28 rounded-xl border border-border bg-white p-6 md:p-8">
                <p className="text-xs uppercase tracking-widest text-accent">{section.group}</p>
                <h2 className="mt-2 font-display text-4xl text-text-primary">{section.title}</h2>
                <p className="mt-4 leading-relaxed text-text-secondary">{section.description}</p>
                {section.code && <CodeExample code={section.code} />}
                {section.text && <p className="mt-4 text-sm leading-relaxed text-text-secondary">{section.text}</p>}
              </section>
            ))}
            <a href="https://github.com/SachinRamasamy-cloud/korlix" target="_blank" rel="noreferrer" className="btn-primary">Full Repository Documentation</a>
          </div>
        </div>
      </div>
    </>
  )
}
