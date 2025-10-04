import { motion } from 'framer-motion'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type ToggleProps = {
  checked: boolean
  onCheckedChange: (value: boolean) => void
  label?: string
  className?: string
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'>

export const Toggle = ({
  checked,
  onCheckedChange,
  label,
  className,
  ...props
}: ToggleProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onCheckedChange(!checked)}
    className={cn(
      'relative inline-flex h-7 w-12 items-center rounded-full border border-slate-600 bg-slate-800/80 transition-colors duration-200 ease-spring focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
      checked && 'bg-primary/80 border-primary/70',
      className,
    )}
    {...props}
  >
    <motion.span
      layout
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={cn(
        'absolute left-1 h-5 w-5 rounded-full bg-slate-300 shadow-lg',
        checked && 'left-6 bg-slate-900',
      )}
    />
  </button>
)
