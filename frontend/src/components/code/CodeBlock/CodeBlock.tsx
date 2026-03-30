import { type FC, useState, useEffect } from 'react'
import { cn } from '@/lib/cn'
import { getHighlighter } from '@/lib/shiki'
import { CopyButton } from '../CopyButton'
import { LanguageLabel } from '../LanguageLabel'

interface CodeBlockProps {
  code: string
  language: string
  className?: string
}

export const CodeBlock: FC<CodeBlockProps> = ({ code, language, className }) => {
  const [html, setHtml] = useState<string>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    getHighlighter().then((hl) => {
      if (cancelled) return
      // Use type assertion since shiki types vary by version
      const highlighter = hl as unknown as { codeToHtml: (code: string, opts: { lang: string; theme: string }) => string }
      try {
        const highlighted = highlighter.codeToHtml(code, { lang: language, theme: 'github-dark-dimmed' })
        if (!cancelled) {
          setHtml(highlighted)
          setLoading(false)
        }
      } catch {
        // fallback for unknown language
        const escaped = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        if (!cancelled) {
          setHtml(`<pre><code>${escaped}</code></pre>`)
          setLoading(false)
        }
      }
    })
    return () => { cancelled = true }
  }, [code, language])

  return (
    <div className={cn('relative bg-surface-container-low chamfer-tr overflow-hidden', className)}>
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-surface-container border-b border-primary/5">
        <LanguageLabel language={language} />
        <CopyButton text={code} />
      </div>
      {/* Code area */}
      <div className="relative overflow-x-auto">
        {loading ? (
          <pre className="p-4 text-sm font-mono text-on-surface-variant">
            <code>{code}</code>
          </pre>
        ) : (
          <div
            className="[&_pre]:p-4 [&_pre]:text-sm [&_pre]:font-mono [&_pre]:overflow-x-auto [&_pre]:bg-transparent! [&_code]:font-mono"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )}
      </div>
    </div>
  )
}
