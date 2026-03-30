import { type FC } from 'react'
import { cn } from '@/lib/cn'

interface StatusDotProps {
  status?: 'active' | 'warning' | 'live' | 'inactive'
  className?: string
  'aria-label'?: string
}

const statusStyles = {
  active: 'bg-primary',
  warning: 'bg-secondary',
  live: 'bg-error',
  inactive: 'bg-on-surface-variant',
}

export const StatusDot: FC<StatusDotProps> = ({ status = 'active', className, 'aria-label': ariaLabel }) => {
  const isAnimated = status === 'live'
  return (
    <span className={cn('relative inline-flex', className)} aria-label={ariaLabel}>
      {isAnimated && (
        <span className={cn('absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping', statusStyles[status])} />
      )}
      <span className={cn('relative inline-flex w-2 h-2 rounded-full', statusStyles[status])} />
    </span>
  )
}
