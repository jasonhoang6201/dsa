import { describe, expect, it } from 'vitest'
import { bfsPath } from '@/algorithms/pathfinding/bfs'

const grid = {
  width: 5,
  height: 5,
  start: [0, 0] as [number, number],
  end: [4, 4] as [number, number],
  obstacles: new Set<string>(),
  diagonal: false,
}

describe('pathfinding bfs', () => {
  it('finds a path when available', () => {
    const { frames, metrics, found } = bfsPath(grid)
    expect(frames.length).toBeGreaterThan(0)
    expect(found).toBe(true)
    expect(metrics.pathLength).toBeGreaterThan(0)
  })

  it('reports no path when blocked', () => {
    const blocked = new Set<string>()
    for (let i = 0; i < 5; i += 1) {
      blocked.add(`${i}:2`)
    }
    const { found } = bfsPath({ ...grid, obstacles: blocked })
    expect(found).toBe(false)
  })
})
