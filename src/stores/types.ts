import type {
  SortAlgorithm,
  SortMetrics,
  SortMode,
  ArraySearchAlgorithm,
  TreeSearchAlgorithm,
  MatrixAlgorithm,
  SearchMetrics,
} from '@/types/frames'

export type TabKey = 'sort' | 'search'

export type SortDistribution = 'random' | 'nearlySorted' | 'reversed' | 'fewUniques'
export type SortDataMode = SortMode

export type SearchMatrixMode = {
  width: number
  height: number
  obstacles: Set<string>
  diagonal: boolean
  start: [number, number]
  end: [number, number]
}

export type UiSlice = {
  activeTab: TabKey
  playing: boolean
  speed: number
  frameIndex: number
  isAnimating: boolean
  sidebarCollapsed: boolean
  loopToken: number
  showValues: boolean
  setActiveTab: (tab: TabKey) => void
  setPlaying: (playing: boolean) => void
  togglePlaying: () => void
  setIsAnimating: (animating: boolean) => void
  setSpeed: (speed: number) => void
  setFrameIndex: (index: number) => void
  setSidebarCollapsed: (collapsed: boolean) => void
  resetPlayback: () => void
  incrementLoopToken: () => void
  toggleShowValues: () => void
  setShowValues: (value: boolean) => void
}

export type SortSlice = {
  sortMode: SortDataMode
  sortAlgorithm: SortAlgorithm
  sortDistribution: SortDistribution
  sortArraySize: number
  sortValueRange: [number, number]
  sortValues: number[]
  sortTreeValues: number[]
  sortMetrics: SortMetrics
  setSortMode: (mode: SortDataMode) => void
  setSortAlgorithm: (algorithm: SortAlgorithm) => void
  setSortDistribution: (distribution: SortDistribution) => void
  setSortArraySize: (size: number) => void
  setSortValueRange: (range: [number, number]) => void
  setSortValues: (values: number[]) => void
  setSortTreeValues: (values: number[]) => void
  setSortMetrics: (metrics: SortMetrics) => void
  resetSortMetrics: () => void
}

export type SearchArrayState = {
  values: number[]
  target: number | null
}

export type SearchTreeState = {
  values: number[]
  target: number | null
  balanced: boolean
}

export type SearchMatrixState = SearchMatrixMode

export type SearchSlice = {
  searchMode: 'array1d' | 'tree' | 'matrix'
  arraySearchAlgorithm: ArraySearchAlgorithm
  treeSearchAlgorithm: TreeSearchAlgorithm
  matrixSearchAlgorithm: MatrixAlgorithm
  searchArray: SearchArrayState
  searchTree: SearchTreeState
  searchMatrix: SearchMatrixState
  searchMetrics: SearchMetrics
  setSearchMode: (mode: 'array1d' | 'tree' | 'matrix') => void
  setArraySearchAlgorithm: (algorithm: ArraySearchAlgorithm) => void
  setTreeSearchAlgorithm: (algorithm: TreeSearchAlgorithm) => void
  setMatrixSearchAlgorithm: (algorithm: MatrixAlgorithm) => void
  setSearchArray: (updater: Partial<SearchArrayState>) => void
  setSearchTree: (updater: Partial<SearchTreeState>) => void
  setSearchMatrix: (updater: Partial<SearchMatrixState>) => void
  setSearchMetrics: (metrics: SearchMetrics) => void
  resetSearchMetrics: () => void
}

export type AppState = UiSlice & SortSlice & SearchSlice
