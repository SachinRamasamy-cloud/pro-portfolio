import { useState } from 'react'
import { tokenizeCode } from '../../data/korlixGuideUtils'

export default function CodeBlock({ title, code, language = 'text', previewElement = null }) {
  const [copied, setCopied] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  async function copy() {
    try { await navigator.clipboard.writeText(code); setCopied('Copied!') }
    catch { setCopied('Copy failed') }
  }
  return (
    <div className="zq-code-block overflow-hidden rounded-xl border bg-[#110F0D]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
          <span className="ml-2 font-mono text-xs text-[#d6cfc2]">{title || language}</span>
        </div>
        <div className="flex gap-3">
          {previewElement && <button type="button" onClick={() => setShowPreview(v => !v)} className="text-xs font-medium text-[#c2a57a]">{showPreview ? 'View code' : 'Illustrative preview'}</button>}
          <button type="button" onClick={copy} className="text-xs text-[#d6cfc2]" aria-label="Copy code to clipboard">{copied || 'Copy'}</button>
        </div>
      </div>
      {showPreview && previewElement ? <div className="zq-component-sandbox bg-white p-6">{previewElement}</div> :
        <pre className="zq-code-scroll overflow-x-auto p-5 text-sm leading-relaxed text-[#eae4d8]"><code className="font-mono block">{tokenizeCode(code, language).map((part, i) => <span key={i} className={part.type ? 'zq-token-' + part.type : undefined}>{part.text}</span>)}</code></pre>}
    </div>
  )
}
