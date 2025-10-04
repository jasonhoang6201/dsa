import { createSortFrame, emptyMetrics } from '@/lib/frameBuilder'
import type { SortFrame } from '@/types'
import type { SortAlgorithmRunner } from '../types'

export type SortContext = {
  frames: SortFrame[]
  metrics: ReturnType<typeof emptyMetrics>
}

export const createContext = (values: number[]) => {
  const metrics = emptyMetrics()
  metrics.memory = Number(((values.length * 8) / 1024).toFixed(2))
  const initialFrame = createSortFrame(values)
  const frames: SortFrame[] = [initialFrame]
  return { frames, metrics }
}

export const snapshot = (
  ctx: SortContext,
  values: number[],
  highlights?: Partial<SortFrame['highlights']>,
) => {
  ctx.frames.push(
    createSortFrame(values, {
      highlights: {
        comparing: [],
        swapping: [],
        pivot: null,
        mergedRange: null,
        ...highlights,
      },
      metrics: { ...ctx.metrics },
    }),
  )
}

export const finalize = (ctx: ReturnType<typeof createContext>) => ({
  frames: ctx.frames,
  metrics: ctx.metrics,
})

export const withAlgorithm = (runner: (input: number[]) => ReturnType<typeof finalize>) => {
  const algorithm: SortAlgorithmRunner = (input) => runner([...input])
  return algorithm
}
