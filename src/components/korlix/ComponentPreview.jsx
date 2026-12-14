import { useState } from 'react'

export default function ComponentPreview({ name }) {
  const [count, setCount] = useState(0)
  const [enabled, setEnabled] = useState(false)
  const [page, setPage] = useState(1)
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)
  const [notice, setNotice] = useState(false)
  const [tab, setTab] = useState('Overview')
  const shell='rounded-lg border border-border bg-white p-4 text-sm text-text-primary'
  let example
  if(name==='counter'||name==='btn'||name==='button') example=<div className="flex flex-wrap items-center gap-3"><button type="button" className="btn-primary" onClick={()=>setCount(v=>v+1)}>Increase</button><button type="button" className="btn-secondary" onClick={()=>setCount(0)}>Reset</button><span>Count: {count}</span></div>
  else if(name==='card') example=<div className="rounded-lg border border-border p-4 shadow-sm"><strong>Card title</strong><p className="mt-2 text-text-secondary">A reusable content surface.</p></div>
  else if(name==='badge') example=<span className="project-tag">Active</span>
  else if(name==='input') example=<input aria-label="Example input" placeholder="Type here" className="w-full rounded-md border border-border p-2" />
  else if(name==='switch'||name==='checkbox') example=<label className="flex items-center gap-2"><input type="checkbox" checked={enabled} onChange={e=>setEnabled(e.target.checked)} />{enabled?'Enabled':'Disabled'}</label>
  else if(name==='pagination') example=<div className="flex flex-wrap gap-2">{[1,2,3,4,5].map(n=><button key={n} type="button" aria-current={n===page?'page':undefined} onClick={()=>setPage(n)} className={'filter-chip '+(n===page?'filter-chip-active':'')}>{n}</button>)}</div>
  else if(name==='theme'||name==='theme-toggle') example=<div className={'rounded-lg p-4 '+(dark?'bg-[#1e293b] text-white':'bg-[#f8fafc] text-[#0f172a]')}><p>Current theme: {dark?'Dark':'Light'}</p><button type="button" className="mt-3 rounded border px-3 py-1" onClick={()=>setDark(v=>!v)}>Toggle theme</button></div>
  else if(name==='modal'||name==='drawer'||name==='accordion') example=<div><button type="button" className="btn-secondary" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?'Close':'Open'} {name}</button>{open&&<div className="mt-3 rounded-lg border border-border p-4">Illustrative content. <button type="button" className="ml-2 underline" onClick={()=>setOpen(false)}>Dismiss</button></div>}</div>
  else if(name==='toast'||name==='alert') example=<div><button type="button" className="btn-secondary" onClick={()=>setNotice(true)}>Show message</button>{notice&&<div role="status" className="mt-3 flex justify-between rounded bg-[#dcfce7] p-3 text-[#166534]">Saved successfully <button type="button" onClick={()=>setNotice(false)}>Dismiss</button></div>}</div>
  else if(name==='tabs') example=<div><div className="flex gap-2">{['Overview','Details'].map(t=><button type="button" key={t} onClick={()=>setTab(t)} className={'filter-chip '+(t===tab?'filter-chip-active':'')}>{t}</button>)}</div><p className="mt-3">{tab} panel</p></div>
  else if(name==='progress') example=<div><progress max="100" value="65" className="w-full" aria-label="Example progress" />65%</div>
  else if(name==='navbar') example=<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2"><strong>Korlix</strong><span>Home · Docs</span></div>
  else return null
  return <div className={shell}><p className="mb-3 text-xs uppercase tracking-wider text-text-muted">Illustrative preview · not compiler output</p>{example}</div>
}
