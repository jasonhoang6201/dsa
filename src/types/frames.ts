export type SortMode = 'array' | 'tree'
export type SortAlgorithm =
  | 'bubble'
  | 'insertion'
  | 'selection'
  | 'merge'
  | 'quick'
  | 'heap'
  | 'treeSort'

export type SortMetrics = {
  comparisons: number
  swaps: number
  memory: number
  phase?: string
  pivotIndex?: number | null
  indices?: number[]
}

export type SortFrame = {
  domain: 'sort'
  mode: SortMode
  values: number[]
  highlights: {
    comparing?: number[]
    swapping?: number[]
    pivot?: number | null
    mergedRange?: [number, number] | null
  }
  metrics: SortMetrics
}

export type TreeNodeRender = {
  id: number
  value: number
  x: number
  y: number
  depth: number
  parentId: number | null
}

export type TreeFrame = {
  domain: 'tree'
  nodes: TreeNodeRender[]
  edges: Array<{ from: number; to: number }>
  activeNodeId: number | null
  traversalPath: number[]
  metrics: {
    visited: number
    comparisons: number
  }
}

export type SearchMode = 'array1d' | 'tree' | 'matrix'
export type ArraySearchAlgorithm = 'linear' | 'binary'
export type TreeSearchAlgorithm = 'bfs' | 'dfsPre' | 'dfsIn' | 'dfsPost' | 'bst'
export type MatrixAlgorithm = 'matrixBfs' | 'matrixDfs' | 'dijkstra' | 'astar'

export type SearchMetrics = {
  visited: number
  frontier: number
  pathLength: number
  exploredPercent?: number
}

export type ArraySearchFrame = {
  domain: 'search-array'
  data: number[]
  target: number | null
  index: number
  metrics: SearchMetrics
  foundIndex: number | null
  visitedIndices: number[]
}

export type TreeSearchFrame = {
  domain: 'search-tree'
  nodes: TreeNodeRender[]
  activeNodeId: number | null
  visitedNodeIds: number[]
  frontierNodeIds: number[]
  metrics: SearchMetrics
}

export type PathCellState = 'empty' | 'wall' | 'start' | 'end' | 'visited' | 'frontier' | 'path'

export type PathFrame = {
  domain: 'path'
  width: number
  height: number
  start: [number, number]
  end: [number, number]
  visited: Array<[number, number]>
  frontier: Array<[number, number]>
  path: Array<[number, number]>
  obstacles: string[]
  metrics: SearchMetrics
}

export type VisualizationFrame = SortFrame | TreeFrame | ArraySearchFrame | TreeSearchFrame | PathFrame
