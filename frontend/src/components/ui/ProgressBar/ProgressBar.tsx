import { type FC } from 'react'
import { cn } from '@/lib/cn'

interface ProgressBarProps {
  value: number
  color?: 'primary' | 'secondary'
  className?: string
  'aria-label'?: string
}

export const ProgressBar: FC<ProgressBarProps> = ({ value, color = 'primary', className, 'aria-label': ariaLabel }) => {
  const clampedValue = Math.min(100, Math.max(0, value))
  return (
    <div
      className={cn('h-0.5 bg-surface-container-high w-full overflow-hidden', className)}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel}
    >
      <div
        className={cn('h-full transition-all duration-300', color === 'primary' ? 'bg-primary' : 'bg-secondary')}
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  )
}
