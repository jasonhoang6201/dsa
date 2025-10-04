import { forwardRef } from 'react'
import type { ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

const variants = {
  primary: 'bg-primary/90 hover:bg-primary text-slate-900 shadow-glow',
  secondary: 'bg-slate-700/60 hover:bg-slate-600 text-slate-50',
  ghost: 'bg-transparent hover:bg-slate-700/40 text-slate-100 border border-transparent',
  outline: 'border border-slate-600 hover:border-primary/70 text-slate-100',
  danger: 'bg-danger/80 hover:bg-danger text-white',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-3 text-base',
  icon: 'p-2',
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  iconOnly?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, iconOnly = false, children, ...props }, ref) => (
    <motion.button
      whileTap={{ scale: 0.96 }}
      whileHover={{
        scale: iconOnly ? 1.05 : 1.01,
        transition: { type: 'spring', stiffness: 400, damping: 20 },
      }}
      ref={ref}
      className={cn(
        'rounded-lg font-medium transition-colors duration-200 ease-spring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        iconOnly && 'rounded-full',
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  ),
)
Button.displayName = 'Button'
