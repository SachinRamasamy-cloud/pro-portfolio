import { useMemo, useState } from 'react'
import { components, colors, utilityRows, tags, voidTags, breakpoints, variantNames, diagnostics } from '../../data/korlixReference'
import { filterReference } from '../../data/korlixGuideUtils'
import { KORLIX_SOURCE } from '../../data/korlixDocs'
import { ReferenceTable } from './GuideMarkdown'
import CodeBlock from './CodeBlock'
import ComponentPreview from './ComponentPreview'

const inputClass='w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-text-primary outline-none focus:border-accent'
const selectClass='rounded-lg border border-border bg-white px-3 py-2 text-sm text-text-primary'
const previewNames=new Set(['btn','button','card','badge','input','switch','checkbox','pagination','theme-toggle','modal','drawer','accordion','toast','alert','tabs','progress','navbar'])
const samples={
  btn:'btn "Save" variant=primary size=md',
  button:'button "Increase" click=increment',
  card:'card variant=raised\n  h2 "Card title"\n  p "Card content"',
  badge:'badge "Active" variant=soft',
  input:'input type=email placeholder="Email"',
  pagination:'state page: int = 1\npagination page=page pages=12 url-sync',
  'theme-toggle':'theme-toggle',
  navbar:'navbar\n  link href="/" "Home"',
}
function Search({label, value, onChange}) {
  return <input type="search" aria-label={label} placeholder={label} value={value} onChange={e=>onChange(e.target.value)} className={inputClass}/>
}
function Category({label, value, onChange, options}) {
  return <select aria-label={label} value={value} onChange={e=>onChange(e.target.value)} className={selectClass}>{options.map(x=><option key={x} value={x}>{x}</option>)}</select>
}
function Pager({page, setPage, total, size}) {
  const pages=Math.max(1,Math.ceil(total/size))
  return <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-text-muted"><span>{total} matches · page {page+1} of {pages}</span><div className="flex gap-2"><button type="button" className="filter-chip disabled:opacity-40" disabled={page===0} onClick={()=>setPage(p=>Math.max(0,p-1))}>Previous</button><button type="button" className="filter-chip disabled:opacity-40" disabled={page>=pages-1} onClick={()=>setPage(p=>Math.min(pages-1,p+1))}>Next</button></div></div>
}

export function ComponentTable() {
  const [query,setQuery]=useState('')
  const [category,setCategory]=useState('All')
  const [kind,setKind]=useState('All')
  const [page,setPage]=useState(0)
  const [expanded,setExpanded]=useState(null)
  const filtered=useMemo(()=>filterReference(components,query,category,kind),[query,category,kind])
  const reset=(setter,value)=>{setter(value);setPage(0);setExpanded(null)}
  const categories=['All',...new Set(components.map(c=>c.category).sort())]
  return <div className="mt-5 space-y-4">
    <p className="text-sm text-text-secondary">{components.length} registered components · {components.filter(c=>c.kind==='Dedicated').length} dedicated schemas · {components.filter(c=>c.kind==='Generic').length} generic entries</p>
    <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto]">
      <Search label="Search component, prop or description" value={query} onChange={v=>reset(setQuery,v)}/>
      <Category label="Component category" value={category} onChange={v=>reset(setCategory,v)} options={categories}/>
      <Category label="Schema type" value={kind} onChange={v=>reset(setKind,v)} options={['All','Dedicated','Generic']}/>
    </div>
    <Pager page={page} setPage={setPage} total={filtered.length} size={12}/>
    {filtered.slice(page*12,(page+1)*12).map(c=><article key={c.name} className="overflow-hidden rounded-lg border border-border">
      <button type="button" aria-expanded={expanded===c.name} aria-controls={'kx-component-'+c.name} onClick={()=>setExpanded(v=>v===c.name?null:c.name)} className="flex w-full flex-wrap items-center justify-between gap-2 bg-surface/50 p-3 text-left">
        <span className="font-mono text-sm font-semibold text-text-primary">{c.name}</span><span className="text-xs text-text-muted">{c.category} · {c.kind} · {expanded===c.name?'−':'+'}</span>
      </button>
      <p className="px-3 py-2 text-sm text-text-secondary">{c.description}</p>
      {expanded===c.name&&<div id={'kx-component-'+c.name} className="space-y-3 border-t border-border p-4">
        <p className="text-xs text-text-secondary">HTML: <code>{c.tag}</code> · {c.selfClosing?'Self-closing schema':'Content-capable schema'} · Runtime features: {c.runtime.join(', ')||'None declared'}</p>
        {c.props.length>0?<ReferenceTable headers={['Property','Type','Required','Default','Description']} rows={c.props.map(p=>[p.name,p.type,p.required?'Yes':'No',p.default??'—',p.description])}/>:<p className="text-sm text-text-muted">No schema properties declared.</p>}
        {c.slots.length>0&&<ReferenceTable headers={['Slot','Description']} rows={c.slots.map(s=>[s.name,s.description])}/>}
        {c.kind==='Generic'&&<p className="rounded-lg border border-border bg-surface p-3 text-xs text-text-secondary">Uses the generic renderer. Specialized behavior and accessibility are not guaranteed.</p>}
        {samples[c.name]?<CodeBlock title={c.name+' example'} language="klx" code={samples[c.name]} previewElement={previewNames.has(c.name)?<ComponentPreview name={c.name}/>:null}/>:previewNames.has(c.name)?<ComponentPreview name={c.name}/>:null}
        <a className="text-sm text-accent underline" href={KORLIX_SOURCE+'crates/korlix-components/src/registry.rs'} target="_blank" rel="noreferrer">View schema source</a>
      </div>}
    </article>)}
    {!filtered.length&&<p role="status" className="text-sm text-text-muted">No components match.</p>}
  </div>
}

export function UtilityTable() {
  const [query,setQuery]=useState('')
  const [category,setCategory]=useState('All')
  const [page,setPage]=useState(0)
  const filtered=useMemo(()=>filterReference(utilityRows,query,category),[query,category])
  const groups=['All',...new Set(utilityRows.map(u=>u.group).sort())]
  return <div className="mt-5 space-y-3">
    <div className="grid gap-2 sm:grid-cols-[1fr_auto]"><Search label="Search classes or CSS properties" value={query} onChange={v=>{setQuery(v);setPage(0)}}/><Category label="Utility category" value={category} onChange={v=>{setCategory(v);setPage(0)}} options={groups}/></div>
    <Pager page={page} setPage={setPage} total={filtered.length} size={25}/>
    <ReferenceTable headers={['KLX class','CSS declaration','Family']} rows={filtered.slice(page*25,(page+1)*25).map(u=>['.'+u.name,u.css,u.group])}/>
    {!filtered.length&&<p className="text-sm text-text-muted">No matching classes.</p>}
    <h3 className="font-display text-2xl">Responsive breakpoints</h3>
    <ReferenceTable headers={['Prefix','Minimum viewport']} rows={breakpoints.map(b=>[b.name+':',b.px+'px'])}/>
    <h3 className="font-display text-2xl">State variants</h3>
    <ReferenceTable headers={['Prefix','Selector / media condition']} rows={variantNames.map(v=>[v.name+':',v.selector])}/>
  </div>
}

export function ColorPalette() {
  const [family,setFamily]=useState('blue')
  const [prefix,setPrefix]=useState('surface')
  const [copied,setCopied]=useState('')
  return <div className="mt-5 space-y-4">
    <div className="flex flex-wrap gap-2"><Category label="Color family" value={family} onChange={v=>{setFamily(v);setCopied('')}} options={Object.keys(colors).sort()}/><Category label="Color utility prefix" value={prefix} onChange={v=>{setPrefix(v);setCopied('')}} options={['surface','content','outline','accent','fill','stroke','ring-color','caret-color']}/></div>
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-13">{colors[family].map(c=>{
      const name='.'+prefix+'-'+family+'-'+c.level
      return <button key={c.level} type="button" title={name+' '+c.hex} aria-label={'Copy '+name} onClick={async()=>{try{await navigator.clipboard.writeText(name);setCopied(name)}catch{setCopied('Copy failed')}}} className="min-w-0 rounded-lg border border-border text-left"><span className="block h-12 rounded-t-lg" style={{backgroundColor:c.hex}}/><span className="block px-1 py-1 text-center text-xs">{c.level}</span><span className="block px-1 pb-1 text-center text-[10px] text-text-muted">{c.hex}</span></button>
    })}</div>
    <p aria-live="polite" className="text-xs text-text-muted">{copied?copied==='Copy failed'?copied:'Copied '+copied:'Select a swatch to copy the KLX class.'}</p>
    <ReferenceTable headers={['Native level','Legacy shade','Hex']} rows={colors[family].map(c=>[c.level,c.legacy??'Endpoint',c.hex])}/>
  </div>
}

export function HtmlReference() {
  const [query,setQuery]=useState('')
  const matches=tags.filter(t=>t.toLowerCase().includes(query.trim().toLowerCase()))
  return <div className="mt-5 space-y-3"><Search label="Search HTML or SVG tags" value={query} onChange={setQuery}/><p className="text-xs text-text-muted">{matches.length} of {tags.length} registered names</p><div className="flex flex-wrap gap-2">{matches.map(t=><span key={t} className="project-tag font-mono" title={voidTags.includes(t)?'Void element':'Native element'}>{t}{voidTags.includes(t)?' · void':''}</span>)}</div>{!matches.length&&<p className="text-sm text-text-muted">No matching tags.</p>}</div>
}
export function ErrorCodeTable() {
  const [query,setQuery]=useState('')
  const entries=[...diagnostics,{code:'KX-E001',message:'Unexpected token / expected token mismatch',source:'parser.rs'},{code:'KX-E002',message:'Missing string import path',source:'statements.rs'},{code:'KX-E010',message:'Expected URL string after get',source:'statements.rs'},{code:'KX-E011',message:'Expected HTTP mutation keyword',source:'statements.rs'},{code:'KX-E012',message:'Expected mutation URL string',source:'statements.rs'},{code:'KX-E201',message:'Unknown utility class (warning)',source:'validator.rs'}].sort((a,b)=>a.code.localeCompare(b.code))
  const filtered=filterReference(entries,query)
  return <div className="mt-5 space-y-3"><Search label="Search diagnostic code or message" value={query} onChange={setQuery}/><ReferenceTable headers={['Code','Observed meaning','Source']} rows={filtered.map(d=>[d.code,d.message,d.source])}/>{!filtered.length&&<p className="text-sm text-text-muted">No matching verified diagnostics.</p>}<a className="text-sm text-accent underline" href={KORLIX_SOURCE+'docs/10-error-codes.md'} target="_blank" rel="noreferrer">Older error catalogue (may contain unimplemented or changed codes)</a></div>
}
export function CompilerPipeline() {
  const stages=[['Source discovery','Locate .klx files'],['Lexer','Tokenize and track indentation'],['Parser & AST','Parse modules and expressions'],['Resolution & semantics','Validate declarations, props and routes'],['Component & layout lowering','Resolve UI structures'],['JIT styling','Scan and generate CSS'],['Code generation','HTML, CSS, JS, runtime and manifests']]
  return <ol className="mt-5 grid gap-2">{stages.map(([title,desc],i)=><li key={title} className="flex items-center gap-3 rounded-lg border border-border bg-surface/50 p-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-accent">{i+1}</span><div><strong className="text-sm">{title}</strong><p className="text-xs text-text-secondary">{desc}</p></div></li>)}</ol>
}
