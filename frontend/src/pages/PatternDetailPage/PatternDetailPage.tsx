import { useParams, Link, Navigate } from 'react-router-dom'
import { patterns } from '@/data/patterns'
import { showcases } from '@/data/showcases'
import { DiagramViewer } from '@/components/showcase/DiagramViewer'
import { BentoCard } from '@/components/showcase/BentoCard'
import { Icon } from '@/components/ui/Icon'
import { Badge } from '@/components/ui/Badge'

export default function PatternDetailPage() {
  const { id } = useParams<{ id: string }>()
  const pattern = patterns.find(p => p.id === id)

  if (!pattern) return <Navigate to="/patterns" replace />

  const related = showcases.filter(s => pattern.relatedShowcaseIds.includes(s.id))

  return (
    <div className="max-w-4xl">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-6 text-xs font-label uppercase tracking-widest">
        <Link to="/" className="text-on-surface-variant hover:text-primary transition-colors">HOME</Link>
        <Icon name="chevron_right" size="sm" className="text-on-surface-variant/40" />
        <Link to="/patterns" className="text-on-surface-variant hover:text-primary transition-colors">PATTERNS</Link>
        <Icon name="chevron_right" size="sm" className="text-on-surface-variant/40" />
        <span className="text-primary">{pattern.title}</span>
      </nav>

      {/* Header */}
      <header className="mb-8 flex items-start gap-4">
        <Icon name={pattern.icon} size="xl" className="text-primary mt-1 shrink-0" />
        <div>
          <Badge variant="success" className="mb-3">{pattern.category}</Badge>
          <h1 className="font-headline font-black text-3xl md:text-4xl text-on-surface glitch-hover mb-3">
            {pattern.title}
          </h1>
          <p className="text-on-surface-variant font-body text-lg leading-relaxed">{pattern.description}</p>
        </div>
      </header>

      {/* Diagram */}
      <section className="mb-8">
        <h2 className="font-headline font-bold text-xl text-on-surface mb-4 flex items-center gap-2">
          <Icon name="schema" size="sm" className="text-primary" />
          Pattern Structure
        </h2>
        <div className="chamfer-tr overflow-hidden border border-primary/10">
          <DiagramViewer diagram={pattern.diagram} />
        </div>
      </section>

      {/* Related Showcases */}
      {related.length > 0 && (
        <section>
          <h2 className="font-headline font-bold text-xl text-on-surface mb-4 flex items-center gap-2">
            <Icon name="link" size="sm" className="text-secondary" />
            Related Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {related.map(showcase => (
              <BentoCard key={showcase.id} showcase={showcase} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-12 pt-6 border-t border-primary/10">
        <Link
          to="/patterns"
          className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label text-xs uppercase tracking-widest"
        >
          <Icon name="arrow_back" size="sm" />
          BACK TO PATTERNS
        </Link>
      </div>
    </div>
  )
}
