import { type FC } from 'react'
import { Link } from 'react-router-dom'
import type { Showcase } from '@/data/types'
import { Icon } from '@/components/ui/Icon'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/cn'

interface BentoCardProps {
  showcase: Showcase
  featured?: boolean
  className?: string
}

export const BentoCard: FC<BentoCardProps> = ({ showcase, featured = false, className }) => {
  return (
    <Link
      to={`/showcases/${showcase.id}`}
      className={cn(
        'group relative block overflow-hidden chamfer-both bg-surface-container-low hover:bg-surface-container transition-colors duration-300',
        featured ? 'md:col-span-2 min-h-[240px]' : 'min-h-[180px]',
        className
      )}
    >
      {/* Gradient overlay effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Left accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 via-primary/20 to-transparent" />

      <div className="relative p-5 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <Icon
            name={showcase.icon}
            size={featured ? 'lg' : 'md'}
            className="text-primary transition-all duration-300 group-hover:rotate-12 group-hover:scale-110"
          />
          <Badge variant="success">{showcase.category}</Badge>
        </div>

        {/* Title */}
        <h3 className={cn(
          'font-headline font-bold text-on-surface group-hover:text-primary transition-colors duration-200 mb-2',
          featured ? 'text-2xl md:text-3xl' : 'text-xl'
        )}>
          {showcase.title}
        </h3>

        {/* Description */}
        <p className="text-on-surface-variant text-sm font-body leading-relaxed flex-1 line-clamp-3">
          {showcase.description}
        </p>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-primary/5 flex items-center justify-between">
          <span className="text-secondary text-xs font-label uppercase tracking-widest border-b border-transparent group-hover:border-secondary transition-all duration-200">
            READ_FRAGMENT →
          </span>
          {featured && (
            <span className="text-[9px] font-label uppercase tracking-widest text-on-surface-variant">
              FEATURED
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
