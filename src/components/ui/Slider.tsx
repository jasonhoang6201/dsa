import type { ChangeEventHandler, InputHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> & {
  value: number
  onValueChange: (value: number) => void
  label?: string
}

export const Slider = ({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  className,
  label,
  ...props
}: SliderProps) => {
  const denominator = Number(max) - Number(min) || 1
  const percentage = ((value - Number(min)) / denominator) * 100

  const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    const next = Number(event.target.value)
    onValueChange(next)
  }

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label ? <span className="text-xs uppercase tracking-wide text-slate-400">{label}</span> : null}
      <div className="relative h-10">
        <div className="absolute inset-x-1 top-1/2 h-1 -translate-y-1/2 rounded-full bg-slate-700" />
        <div
          className="absolute left-1 top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary"
          style={{ width: `calc(${percentage}% - 0.5rem)` }}
        />
        <input
          {...props}
          type="range"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={handleChange}
          className="relative z-10 h-10 w-full cursor-pointer appearance-none bg-transparent"
        />
      </div>
      <div className="flex justify-between text-xs text-slate-400">
        <span>{min}</span>
        <span>{value.toFixed(2)}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}
