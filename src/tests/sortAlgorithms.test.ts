import { describe, expect, it } from 'vitest'
import { sortAlgorithms } from '@/algorithms/sort'

const sample = [5, 1, 9, 3, 7]

describe('sort algorithms', () => {
  Object.entries(sortAlgorithms).forEach(([name, algorithm]) => {
    it(`sorts correctly using ${name}`, () => {
      const { frames, metrics } = algorithm(sample)
      const lastFrame = frames.at(-1)
      expect(lastFrame).toBeDefined()
      if (lastFrame?.domain === 'sort') {
        expect([...lastFrame.values]).toEqual([...sample].sort((a, b) => a - b))
      }
      expect(metrics.comparisons).toBeGreaterThan(0)
    })
  })
})
