import { type FC, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'critical' | 'warning' | 'success'
  className?: string
}

const variantStyles = {
  default: 'bg-surface-container-high text-on-surface-variant',
  critical: 'bg-tertiary-container text-on-tertiary',
  warning: 'bg-secondary-container text-on-secondary-container',
  success: 'bg-primary/20 text-primary',
}

export const Badge: FC<BadgeProps> = ({ children, variant = 'default', className }) => {
  return (
    <span
      className={cn(
        'relative inline-flex items-center chamfer-sm px-2.5 py-0.5 text-[10px] font-label uppercase tracking-widest',
        variantStyles[variant],
        className
      )}
    >
      {/* Decorative top-left strikethrough line */}
      <span className="absolute top-0 left-0 w-2 h-px bg-current opacity-60" aria-hidden />
      {children}
    </span>
  )
}
