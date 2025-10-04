import { describe, expect, it } from 'vitest'
import { arraySearchAlgorithms } from '@/algorithms/search'

const data = [1, 3, 5, 7, 9, 11]

describe('array search algorithms', () => {
  it('linear search finds existing value', () => {
    const { foundIndex } = arraySearchAlgorithms.linear(data, 7)
    expect(foundIndex).toBe(3)
  })

  it('binary search finds existing value', () => {
    const { foundIndex } = arraySearchAlgorithms.binary(data, 11)
    expect(foundIndex).toBe(5)
  })

  it('binary search reports missing value', () => {
    const { foundIndex } = arraySearchAlgorithms.binary(data, 4)
    expect(foundIndex).toBeNull()
  })
})
