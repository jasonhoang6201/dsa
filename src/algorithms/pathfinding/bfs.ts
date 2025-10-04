import { createPathFrame, emptySearchMetrics } from '@/lib/frameBuilder'
import type { PathFindingRunner } from '../types'

const directions: Array<[number, number]> = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
]

export const bfsPath: PathFindingRunner = (grid) => {
  const frames = []
  const metrics = emptySearchMetrics()
  const queue: Array<[number, number]> = [grid.start]
  const visited = new Set<string>([`${grid.start[0]}:${grid.start[1]}`])
  const parent = new Map<string, string | null>()
  parent.set(`${grid.start[0]}:${grid.start[1]}`, null)
  const obstacleSet = grid.obstacles

  let found = false
  let finalPath: Array<[number, number]> = []

  const enqueueFrame = (current?: [number, number]) => {
    frames.push(
      createPathFrame(grid, {
        visited: Array.from(visited).map((key) => key.split(':').map(Number) as [number, number]),
        frontier: [...queue],
        path: current ? [current] : [],
        metrics: {
          ...metrics,
          frontier: queue.length,
          visited: visited.size,
        },
      }),
    )
  }

  enqueueFrame()

  while (queue.length) {
    const current = queue.shift()!
    const currentKey = `${current[0]}:${current[1]}`
    enqueueFrame(current)

    if (current[0] === grid.end[0] && current[1] === grid.end[1]) {
      found = true
      const path: Array<[number, number]> = []
      let trace: string | null = currentKey
      while (trace) {
        const [x, y] = trace.split(':').map(Number) as [number, number]
        path.push([x, y])
        trace = parent.get(trace) ?? null
      }
      path.reverse()
      finalPath = path
      metrics.pathLength = path.length
      frames.push(
        createPathFrame(grid, {
          visited: Array.from(visited).map((key) => key.split(':').map(Number) as [number, number]),
          frontier: [...queue],
          path,
          metrics: { ...metrics, visited: visited.size, frontier: queue.length },
        }),
      )
      break
    }

    for (const [dx, dy] of directions) {
      const nx = current[0] + dx
      const ny = current[1] + dy
      if (nx < 0 || ny < 0 || nx >= grid.width || ny >= grid.height) continue
      const neighborKey = `${nx}:${ny}`
      if (obstacleSet.has(neighborKey) || visited.has(neighborKey)) continue
      visited.add(neighborKey)
      queue.push([nx, ny])
      parent.set(neighborKey, currentKey)
    }
  }

  if (!found) {
    frames.push(
      createPathFrame(grid, {
        visited: Array.from(visited).map((key) => key.split(':').map(Number) as [number, number]),
        frontier: [],
        path: finalPath,
        metrics: { ...metrics, visited: visited.size },
      }),
    )
  }

  metrics.visited = visited.size
  metrics.frontier = 0
  metrics.exploredPercent = Number(
    ((visited.size / (grid.width * grid.height)) * 100).toFixed(1),
  )

  return { frames, metrics, found }
}
