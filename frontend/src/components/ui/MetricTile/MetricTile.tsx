import { type FC } from 'react'
import { cn } from '@/lib/cn'

interface MetricTileProps {
  label: string
  value: string
  valueColor?: 'primary' | 'secondary' | 'error' | 'default'
  className?: string
}

const valueColorStyles = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  error: 'text-error',
  default: 'text-on-surface',
}

export const MetricTile: FC<MetricTileProps> = ({ label, value, valueColor = 'default', className }) => {
  return (
    <div className={cn('bg-surface-container border-l-2 border-primary p-4', className)}>
      <p className="text-[9px] font-label uppercase tracking-widest text-on-surface-variant mb-1">{label}</p>
      <p className={cn('text-2xl font-bold italic font-headline', valueColorStyles[valueColor])}>{value}</p>
    </div>
  )
}
