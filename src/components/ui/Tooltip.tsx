import type { ReactNode } from 'react'

export type TooltipProps = {
  label: string
  children: ReactNode
  className?: string
}

export const Tooltip = ({ label, children }: TooltipProps) => (
  <span title={label} className="inline-flex items-center">
    {children}
  </span>
)
