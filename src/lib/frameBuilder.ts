import type {
  ArraySearchFrame,
  ArraySearchAlgorithm,
  PathFrame,
  SearchMetrics,
  SortFrame,
  SortMetrics,
  TreeFrame,
} from '@/types'
import { matrixObstaclesToArray } from './generateData'

export const createSortFrame = (values: number[], partial?: Partial<SortFrame>): SortFrame => ({
  domain: 'sort',
  mode: 'array',
  values: [...values],
  highlights: {
    comparing: [],
    swapping: [],
    pivot: null,
    mergedRange: null,
    ...partial?.highlights,
  },
  metrics: {
    comparisons: 0,
    swaps: 0,
    memory: 0,
    pivotIndex: null,
    indices: [],
    ...partial?.metrics,
  },
  ...partial,
})

export const createTreeFrame = (partial: Omit<TreeFrame, 'domain'>): TreeFrame => ({
  domain: 'tree',
  ...partial,
})

export const createArraySearchFrame = (
  data: number[],
  { target, algorithm }: { target: number | null; algorithm: ArraySearchAlgorithm },
  partial?: Partial<ArraySearchFrame>,
): ArraySearchFrame => ({
  domain: 'search-array',
  data: [...data],
  target: target ?? null,
  index: partial?.index ?? 0,
  metrics: partial?.metrics ?? { visited: 0, frontier: 0, pathLength: 0 },
  foundIndex: partial?.foundIndex ?? null,
  visitedIndices: partial?.visitedIndices ?? [],
  ...partial,
})

export const createPathFrame = (
  base: {
    width: number
    height: number
    start: [number, number]
    end: [number, number]
    obstacles: Set<string>
  },
  partial?: Partial<PathFrame>,
): PathFrame => ({
  domain: 'path',
  width: base.width,
  height: base.height,
  start: base.start,
  end: base.end,
  visited: [],
  frontier: [],
  path: [],
  obstacles: matrixObstaclesToArray(base.obstacles),
  metrics: partial?.metrics ?? { visited: 0, frontier: 0, pathLength: 0 },
  ...partial,
})

export const emptyMetrics = (): SortMetrics => ({
  comparisons: 0,
  swaps: 0,
  memory: 0,
  indices: [],
  pivotIndex: null,
})

export const emptySearchMetrics = (): SearchMetrics => ({
  visited: 0,
  frontier: 0,
  pathLength: 0,
  exploredPercent: 0,
})
