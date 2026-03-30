import { type FC } from 'react'
import { cn } from '@/lib/cn'
import { LanguageLabel } from '../LanguageLabel'
import { CopyButton } from '../CopyButton'

interface DiffLine {
  type: 'added' | 'removed' | 'unchanged'
  content: string
  lineNumber?: number
}

interface DiffViewerProps {
  lines: DiffLine[]
  language: string
  className?: string
}

// Parse a diff string into DiffLine array
export function parseDiff(diffString: string): DiffLine[] {
  return diffString.split('\n').map((line) => {
    if (line.startsWith('+')) return { type: 'added', content: line.slice(1) }
    if (line.startsWith('-')) return { type: 'removed', content: line.slice(1) }
    return { type: 'unchanged', content: line.startsWith(' ') ? line.slice(1) : line }
  })
}

export const DiffViewer: FC<DiffViewerProps> = ({ lines, language, className }) => {
  const fullCode = lines.map(l => l.content).join('\n')

  return (
    <div className={cn('bg-surface-container-low chamfer-tr overflow-hidden', className)}>
      <div className="flex items-center justify-between px-4 py-2 bg-surface-container border-b border-primary/5">
        <div className="flex items-center gap-2">
          <LanguageLabel language={language} />
          <span className="text-[9px] font-label uppercase tracking-widest text-on-surface-variant">DIFF</span>
        </div>
        <CopyButton text={fullCode} />
      </div>
      <div className="overflow-x-auto">
        <pre className="text-sm font-mono p-4">
          {lines.map((line, i) => (
            <div
              key={i}
              className={cn(
                'flex gap-3 px-2 py-px',
                line.type === 'added' && 'bg-primary/10 text-primary',
                line.type === 'removed' && 'bg-tertiary/10 text-tertiary',
                line.type === 'unchanged' && 'text-on-surface-variant'
              )}
            >
              <span className="select-none text-[10px] w-4 text-on-surface-variant/40">
                {line.type === 'added' ? '+' : line.type === 'removed' ? '-' : ' '}
              </span>
              <code>{line.content}</code>
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}
