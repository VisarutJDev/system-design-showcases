import { type FC, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'

interface CopyButtonProps {
  text: string
  className?: string
}

export const CopyButton: FC<CopyButtonProps> = ({ text, className }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard not available
    }
  }

  return (
    <button
      onClick={handleCopy}
      className={cn(
        'flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors text-xs font-label uppercase tracking-wider',
        copied && 'text-primary',
        className
      )}
      aria-label={copied ? 'Copied!' : 'Copy code'}
    >
      <Icon name={copied ? 'check' : 'content_copy'} size="sm" />
      <span>{copied ? 'COPIED' : 'COPY'}</span>
    </button>
  )
}
