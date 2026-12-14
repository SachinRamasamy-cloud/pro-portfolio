import CodeBlock from './CodeBlock'
import { parseGuideMarkdown } from '../../data/korlixGuideUtils'

function Inline({ text }) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') ? <code key={i} className="break-words rounded bg-surface px-1 py-0.5 text-xs text-text-primary">{part.slice(1,-1)}</code> :
    part.startsWith('**') && part.endsWith('**') ? <strong key={i} className="text-text-primary">{part.slice(2,-2)}</strong> : part
  )
}

export function ReferenceTable({ headers, rows }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[360px] border-collapse text-left text-sm text-text-secondary">
        <thead className="bg-surface text-text-primary"><tr>{headers.map((h,i) => <th key={i} scope="col" className="border-b border-border px-3 py-2 font-semibold"><Inline text={h} /></th>)}</tr></thead>
        <tbody>{rows.map((row,i) => <tr key={i} className="border-b border-border/50 last:border-none">{headers.map((_,j) => <td key={j} className="px-3 py-2 align-top break-words"><Inline text={String(row[j] ?? '')} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

export default function GuideMarkdown({ body }) {
  return <div className="mt-4 space-y-4">{parseGuideMarkdown(body).map((b,i) => {
    if(b.kind==='code') return <CodeBlock key={i} code={b.code} language={b.language} />
    if(b.kind==='heading') return <h3 key={i} className="mt-6 font-display text-2xl text-text-primary"><Inline text={b.text} /></h3>
    if(b.kind==='table') return <ReferenceTable key={i} headers={b.headers} rows={b.rows} />
    if(b.kind==='list') {
      const Tag=b.ordered?'ol':'ul'
      return <Tag key={i} className={'space-y-1 pl-5 text-sm leading-relaxed text-text-secondary '+(b.ordered?'list-decimal':'list-disc')}>{b.items.map((item,j)=><li key={j}><Inline text={item} /></li>)}</Tag>
    }
    return <p key={i} className="text-sm leading-relaxed text-text-secondary"><Inline text={b.text} /></p>
  })}</div>
}
