import { type FC, type ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

const buttonVariants = cva(
  'inline-flex items-center gap-2 font-headline font-semibold text-sm tracking-wider uppercase transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-40 disabled:cursor-not-allowed active:scale-95',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-on-primary chamfer-both px-6 py-3 hover:shadow-[2px_2px_0_#ff7075,-2px_-2px_0_#8ff5ff] hover:translate-x-[1px]',
        secondary: 'border border-primary/30 text-primary chamfer-both px-6 py-3 hover:border-primary/60 hover:bg-primary/5',
        ghost: 'text-on-surface-variant hover:text-on-surface px-3 py-2',
        destructive: 'bg-error-container text-on-error-container chamfer-both px-6 py-3 hover:brightness-110',
      },
      size: {
        sm: 'text-xs px-4 py-2',
        md: 'text-sm px-6 py-3',
        lg: 'text-base px-8 py-4',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button: FC<ButtonProps> = ({ className, variant, size, children, ...props }) => {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
    </button>
  )
}
