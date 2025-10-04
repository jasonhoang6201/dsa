import type {
  SortFrame,
  ArraySearchFrame,
  TreeSearchFrame,
  PathFrame,
  SortMetrics,
  SearchMetrics,
} from '@/types/frames'

export type SortAlgorithmRunner = (
  input: number[],
) => {
  frames: SortFrame[]
  metrics: SortMetrics
}

export type ArraySearchRunner = (
  data: number[],
  target: number,
) => {
  frames: ArraySearchFrame[]
  metrics: SearchMetrics
  foundIndex: number | null
}

export type TreeSearchRunner = (
  values: number[],
  target: number,
) => {
  frames: TreeSearchFrame[]
  metrics: SearchMetrics
  foundId: number | null
}

export type PathFindingRunner = (
  grid: {
    width: number
    height: number
    start: [number, number]
    end: [number, number]
    obstacles: Set<string>
    diagonal: boolean
  },
) => {
  frames: PathFrame[]
  metrics: SearchMetrics
  found: boolean
}
