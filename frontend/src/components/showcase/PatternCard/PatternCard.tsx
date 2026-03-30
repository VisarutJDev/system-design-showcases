import { type FC } from 'react'
import { Link } from 'react-router-dom'
import type { Pattern } from '@/data/types'
import { Icon } from '@/components/ui/Icon'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/cn'

interface PatternCardProps {
  pattern: Pattern
  className?: string
}

const categoryBadgeVariant: Record<string, 'default' | 'critical' | 'warning' | 'success'> = {
  architecture: 'success',
  infrastructure: 'default',
  security: 'critical',
  scalability: 'warning',
  database: 'default',
}

export const PatternCard: FC<PatternCardProps> = ({ pattern, className }) => {
  return (
    <Link
      to={`/patterns/${pattern.id}`}
      className={cn(
        'group block bg-surface-container-low chamfer-both p-5 hover:bg-surface-container transition-colors duration-200',
        className
      )}
    >
      {/* Icon */}
      <div className="mb-4">
        <Icon
          name={pattern.icon}
          size="xl"
          className="text-primary transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:-skew-x-12"
          aria-label={pattern.title}
        />
      </div>

      {/* Category */}
      <Badge variant={categoryBadgeVariant[pattern.category] ?? 'default'} className="mb-3">
        {pattern.category}
      </Badge>

      {/* Title */}
      <h3 className="font-headline font-bold text-xl text-on-surface mb-2 group-hover:text-primary transition-colors duration-200">
        {pattern.title}
      </h3>

      {/* Description */}
      <p className="text-on-surface-variant text-sm font-body leading-relaxed mb-4 line-clamp-2">
        {pattern.description}
      </p>

      {/* Read link */}
      <span className="text-secondary text-xs font-label uppercase tracking-widest border-b border-transparent group-hover:border-secondary transition-all duration-200">
        READ_FRAGMENT →
      </span>
    </Link>
  )
}
