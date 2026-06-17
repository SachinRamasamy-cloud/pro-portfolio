import { useState } from 'react'

// Basic regex highlighter for Zoriqa syntax to make it look premium
function highlightZoriqa(code) {
  // Convert symbols to text
  let escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const placeholders = []

  // 1. Extract and protect comments (avoid matching keywords inside comments)
  escaped = escaped.replace(/(\/\/.*)$/gm, (match) => {
    const id = `__COMMENT_PLACEHOLDER_${placeholders.length}__`
    placeholders.push({ id, html: `<span class="zq-token-comment">${match}</span>` })
    return id
  })

  // 2. Extract and protect strings (avoid corrupting HTML tags with keywords/tags inside strings)
  escaped = escaped.replace(/(["'])(.*?)\1/g, (match) => {
    const id = `__STRING_PLACEHOLDER_${placeholders.length}__`
    placeholders.push({ id, html: `<span class="zq-token-string">${match}</span>` })
    return id
  })

  // 3. Define keywords, tags, and custom words lists
  const keywords = [
    'page', 'layout', 'component', 'view', 'state', 'let', 'action', 'slot',
    'if', 'else', 'for', 'in', 'on', 'click', 'keydown', 'input', 'change', 'submit',
    'enter', 'bind', 'script', 'title'
  ]

  const tags = [
    'h1', 'h2', 'h3', 'p', 'span', 'row', 'column', 'card', 'btn', 'link', 'input',
    'list', 'item', 'alert', 'badge', 'hero', 'subtitle', 'action', 'navbar', 'footer',
    'pricing-card', 'feature-card', 'stat-card', 'switch', 'range', 'checkbox', 'radio'
  ]

  // De-duplicate lists to avoid regex conflicts
  const uniqueWords = [...new Set([...keywords, ...tags])]

  // 4. Highlight keywords, tags, and numbers in a SINGLE pass
  // Group 1 matches uniqueWords, Group 2 matches numbers
  const pattern = `\\b(${uniqueWords.join('|')})\\b|\\b(\\d+)\\b`
  const reg = new RegExp(pattern, 'g')
  escaped = escaped.replace(reg, (match, word, num) => {
    if (num) {
      return `<span class="zq-token-number">${match}</span>`
    }
    if (keywords.includes(match)) {
      return `<span class="zq-token-keyword">${match}</span>`
    }
    return `<span class="zq-token-type">${match}</span>`
  })

  // 5. Restore comments and strings in reverse order to resolve nested matches
  for (let i = placeholders.length - 1; i >= 0; i--) {
    const item = placeholders[i]
    escaped = escaped.replace(item.id, item.html)
  }

  return escaped
}

// Basic highlighter for CLI/bash commands
function highlightBash(code) {
  let escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // Keywords
  const commands = ['zoriqa', 'zq', 'build', 'dev', 'check', 'tokens', 'ast']
  commands.forEach(cmd => {
    const reg = new RegExp(`\\b(${cmd})\\b`, 'g')
    escaped = escaped.replace(reg, '<span class="zq-token-keyword">$1</span>')
  })

  // Options
  escaped = escaped.replace(/(--\w+)\b/g, '<span class="zq-token-property">$1</span>')

  return escaped
}

export default function CodeBlock({ title, code, language = 'zoriqa', previewElement = null }) {
  const [copied, setCopied] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const getHighlightedHtml = () => {
    if (language === 'zoriqa') {
      return highlightZoriqa(code)
    }
    if (language === 'bash' || language === 'shell') {
      return highlightBash(code)
    }
    return code
  }

  return (
    <div className="zq-code-block overflow-hidden rounded-xl border bg-[#110F0D]">
      {/* Code Header Bar */}
      <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
          <span className="ml-2 font-mono text-xs text-text-muted">{title || language}</span>
        </div>
        
        <div className="flex items-center gap-3">
          {previewElement && (
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="text-xs font-medium text-accent hover:text-accent-hover transition-colors"
            >
              {showPreview ? 'View Code' : 'Live Preview'}
            </button>
          )}

          <button
            onClick={copyCode}
            className="flex items-center gap-1 text-xs text-text-muted hover:text-text-primary transition-colors"
            aria-label="Copy code to clipboard"
          >
            {copied ? (
              <span className="text-green-500 font-medium flex items-center gap-1">
                <i className="fa-solid fa-check" /> Copied!
              </span>
            ) : (
              <>
                <i className="fa-regular fa-clone" /> Copy
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code / Preview Area */}
      {showPreview && previewElement ? (
        <div className="zq-component-sandbox p-6 min-h-[140px] flex items-center justify-center">
          {previewElement}
        </div>
      ) : (
        <pre className="zq-code-scroll overflow-x-auto p-5 text-sm leading-relaxed text-[#eae4d8]">
          <code
            className="font-mono block"
            dangerouslySetInnerHTML={{ __html: getHighlightedHtml() }}
          />
        </pre>
      )}
    </div>
  )
}
