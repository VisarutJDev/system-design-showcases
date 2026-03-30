import { patterns } from '@/data/patterns'
import { PatternCard } from '@/components/showcase/PatternCard'
import { Icon } from '@/components/ui/Icon'
import { useUIStore } from '@/stores/ui.store'
import type { Category } from '@/data/types'
import { cn } from '@/lib/cn'

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'architecture', label: 'Architecture' },
  { value: 'infrastructure', label: 'Infrastructure' },
  { value: 'security', label: 'Security' },
  { value: 'scalability', label: 'Scalability' },
  { value: 'database', label: 'Database' },
]

export default function PatternsPage() {
  const { activeCategory, setActiveCategory } = useUIStore()
  const filtered = activeCategory ? patterns.filter(p => p.category === activeCategory) : patterns

  return (
    <div>
      <header className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Icon name="grid_view" size="sm" className="text-primary" />
          <span className="text-[9px] font-label uppercase tracking-widest text-on-surface-variant">REFERENCE</span>
        </div>
        <h1 className="font-headline font-black text-4xl text-on-surface glitch-hover mb-2">
          ARCH_PATTERNS
        </h1>
        <p className="text-on-surface-variant font-body">{filtered.length} patterns catalogued.</p>
      </header>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveCategory(null)}
          className={cn(
            'chamfer-sm px-3 py-1.5 text-xs font-label uppercase tracking-widest transition-colors duration-150',
            activeCategory === null ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
          )}
        >
          ALL
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(activeCategory === cat.value ? null : cat.value)}
            className={cn(
              'chamfer-sm px-3 py-1.5 text-xs font-label uppercase tracking-widest transition-colors duration-150',
              activeCategory === cat.value ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(pattern => (
          <PatternCard key={pattern.id} pattern={pattern} />
        ))}
      </div>
    </div>
  )
}
