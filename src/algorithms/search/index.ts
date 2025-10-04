import { linearSearch } from './linear'
import { binarySearch } from './binary'
import type { ArraySearchRunner } from '../types'

export const arraySearchAlgorithms: Record<string, ArraySearchRunner> = {
  linear: linearSearch,
  binary: binarySearch,
}
