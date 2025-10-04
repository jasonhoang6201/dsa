import { cn } from '@/lib/cn'
import type { ReactNode } from 'react'

export type FieldProps = {
  label: string
  htmlFor: string
  description?: ReactNode
  trailing?: ReactNode
  children: ReactNode
  className?: string
}

export const Field = ({
  label,
  htmlFor,
  description,
  trailing,
  children,
  className,
}: FieldProps) => (
  <div className={cn('space-y-2', className)}>
    <div className="flex items-center justify-between gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-slate-200">
        {label}
      </label>
      {trailing}
    </div>
    {description ? <p className="text-xs text-slate-400">{description}</p> : null}
    <div>{children}</div>
  </div>
)
