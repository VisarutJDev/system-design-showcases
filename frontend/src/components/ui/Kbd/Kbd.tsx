import { type FC, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface KbdProps {
  children: ReactNode
  className?: string
}

export const Kbd: FC<KbdProps> = ({ children, className }) => {
  return (
    <kbd className={cn('bg-surface-container-highest px-1.5 py-0.5 text-xs font-mono text-on-surface-variant chamfer-sm', className)}>
      {children}
    </kbd>
  )
}
