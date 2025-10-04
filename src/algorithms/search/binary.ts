import { createArraySearchFrame, emptySearchMetrics } from '@/lib/frameBuilder'
import type { ArraySearchRunner } from '../types'

export const binarySearch: ArraySearchRunner = (data, target) => {
  const frames = []
  const metrics = emptySearchMetrics()
  const visited: number[] = []
  let left = 0
  let right = data.length - 1

  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    visited.push(mid)
    metrics.visited = visited.length
    const frame = createArraySearchFrame(data, { target, algorithm: 'binary' }, {
      index: mid,
      visitedIndices: [...visited],
      metrics: { ...metrics },
    })
    frames.push(frame)

    if (data[mid] === target) {
      const successFrame = createArraySearchFrame(data, { target, algorithm: 'binary' }, {
        index: mid,
        foundIndex: mid,
        visitedIndices: [...visited],
        metrics: { ...metrics, pathLength: visited.length },
      })
      frames.push(successFrame)
      return {
        frames,
        metrics: { ...metrics, pathLength: visited.length },
        foundIndex: mid,
      }
    }

    if (data[mid] < target) {
      left = mid + 1
    } else {
      right = mid - 1
    }
  }

  frames.push(
    createArraySearchFrame(data, { target, algorithm: 'binary' }, {
      index: -1,
      visitedIndices: [...visited],
      foundIndex: null,
      metrics: { ...metrics },
    }),
  )

  return { frames, metrics, foundIndex: null }
}
