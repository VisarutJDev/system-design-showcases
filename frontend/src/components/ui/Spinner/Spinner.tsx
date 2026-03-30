import { type FC } from 'react'
import { cn } from '@/lib/cn'

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = { sm: 'w-6 h-6', md: 'w-10 h-10', lg: 'w-16 h-16' }
const innerSizeMap = { sm: 'w-3 h-3', md: 'w-5 h-5', lg: 'w-8 h-8' }

export const Spinner: FC<SpinnerProps> = ({ size = 'md', className }) => {
  return (
    <div className={cn('relative flex items-center justify-center', sizeMap[size], className)} role="status" aria-label="Loading">
      <div className={cn('absolute border border-primary/20 rounded-full', sizeMap[size])} />
      <div className={cn('absolute border border-dashed border-primary/60 rounded-full animate-spin-slow', innerSizeMap[size])} />
      <div className="w-1 h-1 bg-primary rounded-full" />
    </div>
  )
}
