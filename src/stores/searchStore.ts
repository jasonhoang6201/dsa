import type { StateCreator } from 'zustand'
import { cloneMatrixState, defaultSearchMatrixState } from '@/lib/generateData'
import type { SearchMetrics } from '@/types/frames'
import type { AppState, SearchSlice } from './types'

const defaultMetrics = (): SearchMetrics => ({
  visited: 0,
  frontier: 0,
  pathLength: 0,
  exploredPercent: 0,
})

export const createSearchSlice: StateCreator<
  AppState,
  [['zustand/immer', never]],
  [],
  SearchSlice
> = (set) => ({
  searchMode: 'array1d',
  arraySearchAlgorithm: 'linear',
  treeSearchAlgorithm: 'bfs',
  matrixSearchAlgorithm: 'matrixBfs',
  searchArray: {
    values: [1, 5, 9, 12, 19, 22],
    target: 12,
  },
  searchTree: {
    values: [10, 4, 2, 6, 18, 15, 22],
    target: 15,
    balanced: false,
  },
  searchMatrix: defaultSearchMatrixState(),
  searchMetrics: defaultMetrics(),
  setSearchMode: (mode) =>
    set((state) => {
      state.searchMode = mode
    }),
  setArraySearchAlgorithm: (algorithm) =>
    set((state) => {
      state.arraySearchAlgorithm = algorithm
    }),
  setTreeSearchAlgorithm: (algorithm) =>
    set((state) => {
      state.treeSearchAlgorithm = algorithm
    }),
  setMatrixSearchAlgorithm: (algorithm) =>
    set((state) => {
      state.matrixSearchAlgorithm = algorithm
    }),
  setSearchArray: (updater) =>
    set((state) => {
      state.searchArray = { ...state.searchArray, ...updater }
    }),
  setSearchTree: (updater) =>
    set((state) => {
      state.searchTree = { ...state.searchTree, ...updater }
    }),
  setSearchMatrix: (updater) =>
    set((state) => {
      const next = { ...cloneMatrixState(state.searchMatrix), ...updater }
      state.searchMatrix = next
    }),
  setSearchMetrics: (metrics) =>
    set((state) => {
      state.searchMetrics = metrics
    }),
  resetSearchMetrics: () =>
    set((state) => {
      state.searchMetrics = defaultMetrics()
    }),
})
