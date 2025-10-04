import { createArraySearchFrame, emptySearchMetrics } from '@/lib/frameBuilder'
import type { ArraySearchRunner } from '../types'

export const linearSearch: ArraySearchRunner = (data, target) => {
  const frames = []
  const metrics = emptySearchMetrics()
  for (let index = 0; index < data.length; index += 1) {
    metrics.visited = index + 1
    const frame = createArraySearchFrame(data, { target, algorithm: 'linear' }, {
      index,
      visitedIndices: Array.from({ length: index + 1 }, (_, i) => i),
      metrics: { ...metrics },
    })
    frames.push(frame)
    if (data[index] === target) {
      frames.push(
        createArraySearchFrame(data, { target, algorithm: 'linear' }, {
          index,
          visitedIndices: frame.visitedIndices,
          foundIndex: index,
          metrics: { ...metrics, pathLength: 1 },
        }),
      )
      return { frames, metrics: { ...metrics, pathLength: 1 }, foundIndex: index }
    }
  }

  frames.push(
    createArraySearchFrame(data, { target, algorithm: 'linear' }, {
      index: data.length - 1,
      visitedIndices: Array.from({ length: data.length }, (_, i) => i),
      foundIndex: null,
      metrics: { ...metrics },
    }),
  )

  return { frames, metrics, foundIndex: null }
}
