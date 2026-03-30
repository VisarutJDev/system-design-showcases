import { type FC } from 'react'
import { cn } from '@/lib/cn'

interface LanguageLabelProps {
  language: string
  className?: string
}

export const LanguageLabel: FC<LanguageLabelProps> = ({ language, className }) => {
  return (
    <span className={cn(
      'bg-tertiary-container text-on-tertiary chamfer-sm px-2 py-0.5 text-[9px] font-label uppercase tracking-widest',
      className
    )}>
      {language}
    </span>
  )
}
