import { useEffect, useState } from 'react'
import KorlixHero from '../components/korlix/KorlixHero'
import KorlixSidebar from '../components/korlix/KorlixSidebar'
import GuideMarkdown from '../components/korlix/GuideMarkdown'
import ComponentPreview from '../components/korlix/ComponentPreview'
import { ComponentTable, UtilityTable, ColorPalette, HtmlReference, ErrorCodeTable, CompilerPipeline } from '../components/korlix/ReferenceWidgets'
import PageSeo from '../components/PageSeo'
import { korlixDocs, KORLIX_SOURCE } from '../data/korlixDocs'
import '../styles/zoriqa-docs.css'

const widgets={components:ComponentTable,utilities:UtilityTable,colors:ColorPalette,html:HtmlReference,diagnostics:ErrorCodeTable,pipeline:CompilerPipeline}

export default function KorlixDocs() {
  const [activeSectionId,setActiveSectionId]=useState('overview')
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting)setActiveSectionId(entry.target.id)
    },{rootMargin:'-20% 0px -60% 0px'})
    korlixDocs.forEach(section=>{const el=document.getElementById(section.id);if(el)observer.observe(el)})
    return ()=>observer.disconnect()
  },[])
  return <>
    <PageSeo title="Korlix Documentation | Sachin Portfolio" description="Complete Korlix language guide, searchable component and utility references, compiler architecture and developer tools." path="/korlix"/>
    <div className="min-h-screen bg-bg text-text-primary flex flex-col">
      <KorlixHero/>
      <div className="mx-auto flex w-full max-w-none flex-col lg:flex-row gap-8 px-6 py-10 md:px-10 lg:px-12">
        <KorlixSidebar sections={korlixDocs} activeSectionId={activeSectionId}/>
        <div className="min-w-0 flex-1 space-y-8">
          <div className="rounded-lg border border-border bg-white p-4 text-sm text-text-secondary">Source-aligned guide · Korlix revision <code className="font-mono text-xs">47e4486</code>. Experimental and planned behavior is marked; component previews are illustrative, not compiled output.</div>
          {korlixDocs.map(section=>{
            const Widget=widgets[section.widget]
            return <section key={section.id} id={section.id} className="scroll-mt-28 rounded-xl border border-border bg-white p-6 md:p-8">
              <p className="text-xs uppercase tracking-widest text-accent">{section.group}</p>
              <h2 className="mt-2 font-display text-4xl text-text-primary">{section.title}</h2>
              <p className="mt-4 leading-relaxed text-text-secondary">{section.description}</p>
              <GuideMarkdown body={section.body}/>
              {Widget&&<Widget/>}
              {section.preview&&<div className="mt-4"><ComponentPreview name={section.preview}/></div>}
              <div className="mt-5 border-t border-border pt-3 text-xs text-text-muted"><a className="text-accent underline" href={KORLIX_SOURCE+section.source} target="_blank" rel="noreferrer">View source reference</a></div>
            </section>
          })}
          <section className="rounded-xl border border-border bg-white p-6">
            <h2 className="font-display text-3xl">Additional source documentation</h2>
            <p className="mt-2 text-sm text-text-secondary">The repository retains longer historical manuals and roadmap documents. Some examples describe previous or planned behavior; check the V2 implementation status first.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={KORLIX_SOURCE+'docs/00-index.md'} target="_blank" rel="noreferrer" className="btn-primary">Documentation index</a>
              <a href={KORLIX_SOURCE+'docs/KORLIX_USER_MANUAL.md'} target="_blank" rel="noreferrer" className="btn-secondary">22-chapter manual</a>
              <a href={KORLIX_SOURCE+'docs/18-implementation-status.md'} target="_blank" rel="noreferrer" className="btn-secondary">Implementation status</a>
              <a href={KORLIX_SOURCE+'docs/KORLIX_FUTURE_ROADMAP.md'} target="_blank" rel="noreferrer" className="btn-secondary">Future roadmap</a>
            </div>
          </section>
        </div>
      </div>
    </div>
  </>
}
