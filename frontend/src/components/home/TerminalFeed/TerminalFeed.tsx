import { type FC } from 'react'
import { StatusDot } from '@/components/ui/StatusDot'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

interface FeedEntry {
  timestamp: string
  content: string
}

const FEED_ENTRIES: FeedEntry[] = [
  { timestamp: '[14:23:01]', content: 'AWS Lambda cold starts reduced by 30% via new sequencing techniques.' },
  { timestamp: '[13:51:44]', content: 'PostgreSQL via Redis/B benchmarks reveal significant improvements in consuming heavy write loads.' },
  { timestamp: '[11:04:15]', content: 'Kafka vs RabbitMQ: Why 2077 enterprise systems are choosing Pulsar for multi-tenancy.' },
  { timestamp: '[09:45:30]', content: 'New consensus algorithm "PBFT2" promises R11 consensus in stable networks.' },
]

interface TerminalFeedProps {
  className?: string
}

export const TerminalFeed: FC<TerminalFeedProps> = ({ className }) => {
  return (
    <div className={cn('bg-surface-container-high chamfer-tr border-l-4 border-primary p-4 flex flex-col', className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="terminal" size="sm" className="text-primary" />
          <span className="text-xs font-label uppercase tracking-widest text-primary font-bold">TREND_FEED</span>
        </div>
        <StatusDot status="live" aria-label="Live feed" />
      </div>

      {/* Feed entries */}
      <div className="flex-1 space-y-3 overflow-hidden">
        {FEED_ENTRIES.map((entry, i) => (
          <div key={i} className="flex gap-2 items-start">
            <span className="text-secondary font-mono text-[10px] shrink-0 mt-0.5">{entry.timestamp}</span>
            <p className="text-on-surface-variant font-body text-[11px] leading-relaxed">{entry.content}</p>
          </div>
        ))}
      </div>

      {/* View all link */}
      <button className="mt-4 pt-3 border-t border-primary/10 text-primary text-[10px] font-label uppercase tracking-widest text-left hover:text-primary/80 transition-colors">
        VIEW_ALL_FEED →
      </button>
    </div>
  )
}
