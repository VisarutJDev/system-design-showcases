import { Link } from 'react-router-dom'
import { HeroSection } from '@/components/home/HeroSection'
import { TerminalFeed } from '@/components/home/TerminalFeed'
import { SystemStatusBar } from '@/components/home/SystemStatusBar'
import { BentoCard } from '@/components/showcase/BentoCard'
import { PatternCard } from '@/components/showcase/PatternCard'
import { Icon } from '@/components/ui/Icon'
import { Badge } from '@/components/ui/Badge'
import { showcases } from '@/data/showcases'
import { patterns } from '@/data/patterns'

export default function HomePage() {
  // Featured showcases (first 3 featured ones, or just first 3)
  const featuredShowcases = showcases.filter(s => s.featured).slice(0, 5)
  const featuredPatterns = patterns.slice(0, 3)

  return (
    <div className="space-y-8">
      {/* HERO */}
      <HeroSection />

      {/* BENTO GRID */}
      <section aria-label="Featured case studies">
        {/* Section header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-label uppercase tracking-widest text-on-surface-variant">FEATURED ENTRIES</span>
          </div>
          <Link
            to="/showcases"
            className="text-primary text-[10px] font-label uppercase tracking-widest hover:text-primary/80 transition-colors flex items-center gap-1"
          >
            VIEW ALL
            <Icon name="arrow_forward" size="sm" />
          </Link>
        </div>

        {/* Main bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Featured large card — spans 2 cols */}
          {featuredShowcases[0] && (
            <BentoCard showcase={featuredShowcases[0]} featured className="md:col-span-2" />
          )}

          {/* Terminal feed */}
          <TerminalFeed className="min-h-[240px]" />

          {/* 3 smaller cards */}
          {featuredShowcases.slice(1, 4).map(showcase => (
            <BentoCard key={showcase.id} showcase={showcase} />
          ))}
        </div>
      </section>

      {/* CRITICAL UPDATE section — matches reference design label */}
      <section aria-label="Latest case study">
        <div className="border-l-2 border-secondary pl-4 mb-4">
          <Badge variant="warning">CRITICAL_UPDATE</Badge>
        </div>

        {/* Highlighted large card */}
        {featuredShowcases[4] && (
          <BentoCard showcase={featuredShowcases[4]} featured />
        )}
      </section>

      {/* ICON PATTERN CARDS ROW */}
      <section aria-label="Architectural patterns">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[9px] font-label uppercase tracking-widest text-on-surface-variant">ARCH_PATTERNS</span>
          <Link
            to="/patterns"
            className="text-primary text-[10px] font-label uppercase tracking-widest hover:text-primary/80 transition-colors flex items-center gap-1"
          >
            VIEW ALL
            <Icon name="arrow_forward" size="sm" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredPatterns.map(pattern => (
            <PatternCard key={pattern.id} pattern={pattern} />
          ))}
        </div>
      </section>

      {/* SYSTEM STATUS */}
      <section aria-label="System metrics">
        <SystemStatusBar />
      </section>
    </div>
  )
}
