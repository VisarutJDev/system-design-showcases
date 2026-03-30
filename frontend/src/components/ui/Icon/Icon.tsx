import { type FC } from 'react'
import { cn } from '@/lib/cn'

interface IconProps {
  name: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  'aria-label'?: string
}

const sizeMap = {
  sm: 'text-base',
  md: 'text-2xl',
  lg: 'text-3xl',
  xl: 'text-4xl',
}

export const Icon: FC<IconProps> = ({ name, size = 'md', className, 'aria-label': ariaLabel }) => {
  return (
    <span
      className={cn('material-symbols-outlined', sizeMap[size], className)}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
      role={ariaLabel ? 'img' : undefined}
    >
      {name}
    </span>
  )
}
