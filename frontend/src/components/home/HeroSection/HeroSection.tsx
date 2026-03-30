import { type FC } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { cn } from '@/lib/cn'

export const HeroSection: FC = () => {
  return (
    <section
      className={cn(
        'relative overflow-hidden bg-surface-container-low chamfer-both min-h-[500px] flex items-center',
        'border border-primary/10',
        'hologram-grid'
      )}
      aria-label="Hero"
    >
      {/* Gradient overlay right side */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-primary/5 pointer-events-none" />

      {/* Concentric circles decoration — bottom right */}
      <div className="absolute bottom-0 right-0 w-48 h-48 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Outer ring */}
          <div className="absolute w-44 h-44 border border-primary/15 rounded-full" />
          {/* Middle ring */}
          <div className="absolute w-28 h-28 border border-primary/25 rounded-full" />
          {/* Inner dashed spinning ring */}
          <div className="absolute w-14 h-14 border border-dashed border-primary/50 rounded-full animate-spin-slow" />
          {/* Center dot */}
          <div className="w-2 h-2 bg-primary rounded-full" />
        </div>
      </div>

      {/* LATENCY metric — top right */}
      <div className="absolute top-5 right-6 hidden md:block" aria-label="Latency metric">
        <p className="text-[8px] font-label uppercase tracking-widest text-on-surface-variant mb-1">LATENCY: 14MS</p>
        <ProgressBar value={67} color="primary" className="w-24" aria-label="Latency 14ms" />
      </div>

      {/* Main content */}
      <div className="relative z-10 px-6 md:px-10 py-12 max-w-3xl">
        {/* Status badge */}
        <Badge variant="critical" className="mb-6">
          REVIEW: A/B ACTIVE
        </Badge>

        {/* Headline */}
        <h1 className="font-headline font-black italic uppercase leading-none mb-4">
          <span className="block text-5xl md:text-6xl lg:text-7xl text-primary glitch-hover tracking-tighter">
            SYSTEM_DESIGN
          </span>
          <span className="block text-5xl md:text-6xl lg:text-7xl text-on-surface tracking-tighter">
            ENCYCLOPEDIA
          </span>
        </h1>

        {/* Description */}
        <p className="text-on-surface-variant font-body text-base md:text-lg max-w-xl leading-relaxed mb-8">
          A decentralized repository for high-scale architectural patterns, decrypted from the world's most resilient backends. Master the art of failure-tolerant distribution.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4">
          <Link to="/showcases">
            <Button variant="primary" size="lg">
              INITIATE_LEARNING →
            </Button>
          </Link>
          <Link to="/patterns">
            <Button variant="secondary" size="lg">
              ARCHIVE_LOOKUP
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
