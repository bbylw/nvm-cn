import { useState } from 'react'

export default function CodeBlock({ code, lang = 'sh', label }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code.trimEnd())
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <figure className={`codeblock corners lang-${lang}`}>
      <figcaption className="codeblock-bar">
        <span className="codeblock-lang">{lang}</span>
        <span className="codeblock-label">{label || ''}</span>
        <button type="button" className="codeblock-copy" onClick={copy}>
          {copied ? '已复制 ✓' : '复制'}
        </button>
      </figcaption>
      <pre tabIndex={0}>
        <code>{code.trimEnd()}</code>
      </pre>
    </figure>
  )
}
