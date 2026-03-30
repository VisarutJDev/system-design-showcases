import { type FC } from 'react'
import { MetricTile } from '@/components/ui/MetricTile'

const METRICS = [
  { label: 'ACTIVE_GRID', value: '12_GRID', valueColor: 'primary' as const },
  { label: 'THROUGHPUT', value: '8.4M/s', valueColor: 'default' as const },
  { label: 'ERROR_RATE', value: '0.003%', valueColor: 'error' as const },
  { label: 'ENCRYPTION', value: 'ENCRYPTED', valueColor: 'secondary' as const },
]

interface SystemStatusBarProps {
  className?: string
}

export const SystemStatusBar: FC<SystemStatusBarProps> = ({ className }) => {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-4 gap-px bg-surface-container-low ${className ?? ''}`} role="region" aria-label="System status">
      {METRICS.map((metric) => (
        <MetricTile
          key={metric.label}
          label={metric.label}
          value={metric.value}
          valueColor={metric.valueColor}
        />
      ))}
    </div>
  )
}
