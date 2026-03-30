import { type FC } from 'react'
import type { Showcase } from '@/data/types'
import { Icon } from '@/components/ui/Icon'
import { Badge } from '@/components/ui/Badge'
import { CodeBlock } from '@/components/code/CodeBlock'
import { DiagramViewer } from '../DiagramViewer'
import { cn } from '@/lib/cn'

interface ShowcaseDetailProps {
  showcase: Showcase
  className?: string
}

export const ShowcaseDetail: FC<ShowcaseDetailProps> = ({ showcase, className }) => {
  return (
    <article className={cn('max-w-4xl', className)}>
      {/* Hero header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Badge variant="success">{showcase.category}</Badge>
          <span className="text-on-surface-variant text-xs font-label uppercase tracking-widest">CASE STUDY</span>
        </div>
        <div className="flex items-start gap-4">
          <Icon name={showcase.icon} size="xl" className="text-primary mt-1 shrink-0" />
          <div>
            <h1 className="font-headline font-black text-3xl md:text-4xl text-on-surface glitch-hover mb-3">
              {showcase.title}
            </h1>
            <p className="text-on-surface-variant font-body text-lg leading-relaxed">
              {showcase.description}
            </p>
          </div>
        </div>
      </header>

      {/* Summary */}
      <section className="bg-surface-container-low chamfer-tr border-l-2 border-primary p-5 mb-8">
        <p className="font-label text-[9px] uppercase tracking-widest text-primary mb-2">SUMMARY</p>
        <p className="text-on-surface font-body leading-relaxed">{showcase.summary}</p>
      </section>

      {/* Architecture Diagram */}
      <section className="mb-8">
        <h2 className="font-headline font-bold text-xl text-on-surface mb-4 flex items-center gap-2">
          <Icon name="account_tree" size="sm" className="text-primary" />
          Architecture Diagram
        </h2>
        <div className="chamfer-tr overflow-hidden border border-primary/10">
          <DiagramViewer diagram={showcase.diagram} />
        </div>
      </section>

      {/* Key Insights */}
      <section className="mb-8">
        <h2 className="font-headline font-bold text-xl text-on-surface mb-4 flex items-center gap-2">
          <Icon name="lightbulb" size="sm" className="text-secondary" />
          Key Insights
        </h2>
        <div className="space-y-3">
          {showcase.keyInsights.map((insight, i) => (
            <div key={i} className="flex gap-4 bg-surface-container-low chamfer-sm p-4">
              <span className="text-secondary font-headline font-bold text-lg shrink-0 mt-0.5">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="text-on-surface-variant font-body leading-relaxed">{insight}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Code Snippets */}
      {showcase.codeSnippets.length > 0 && (
        <section>
          <h2 className="font-headline font-bold text-xl text-on-surface mb-4 flex items-center gap-2">
            <Icon name="code" size="sm" className="text-primary" />
            Code
          </h2>
          <div className="space-y-6">
            {showcase.codeSnippets.map((snippet, i) => (
              <div key={i}>
                <p className="text-[9px] font-label uppercase tracking-widest text-on-surface-variant mb-2">
                  {snippet.label}
                </p>
                <CodeBlock code={snippet.code} language={snippet.language} />
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
