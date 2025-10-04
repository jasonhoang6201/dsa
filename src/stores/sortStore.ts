import type { StateCreator } from 'zustand'
import { generateSortArray, generateSortTreeSequence } from '@/lib/generateData'
import type { SortMetrics } from '@/types/frames'
import type { AppState, SortSlice } from './types'

const defaultMetrics = (): SortMetrics => ({
  comparisons: 0,
  swaps: 0,
  memory: 0,
  pivotIndex: null,
  indices: [],
})

export const createSortSlice: StateCreator<AppState, [['zustand/immer', never]], [], SortSlice> = (
  set,
) => ({
  sortMode: 'array',
  sortAlgorithm: 'merge',
  sortDistribution: 'random',
  sortArraySize: 32,
  sortValueRange: [10, 400],
  sortValues: generateSortArray(32, 'random', [10, 400]),
  sortTreeValues: generateSortTreeSequence(32, [10, 400]),
  sortMetrics: defaultMetrics(),
  setSortMode: (mode) =>
    set((state) => {
      state.sortMode = mode
    }),
  setSortAlgorithm: (algorithm) =>
    set((state) => {
      state.sortAlgorithm = algorithm
    }),
  setSortDistribution: (distribution) =>
    set((state) => {
      state.sortDistribution = distribution
      state.sortValues = generateSortArray(
        state.sortArraySize,
        distribution,
        state.sortValueRange,
      )
    }),
  setSortArraySize: (size) =>
    set((state) => {
      state.sortArraySize = size
      state.sortValues = generateSortArray(size, state.sortDistribution, state.sortValueRange)
      state.sortTreeValues = generateSortTreeSequence(size, state.sortValueRange)
    }),
  setSortValueRange: (range) =>
    set((state) => {
      state.sortValueRange = range
      state.sortValues = generateSortArray(
        state.sortArraySize,
        state.sortDistribution,
        range,
      )
      state.sortTreeValues = generateSortTreeSequence(state.sortArraySize, range)
    }),
  setSortValues: (values) =>
    set((state) => {
      state.sortValues = values
    }),
  setSortTreeValues: (values) =>
    set((state) => {
      state.sortTreeValues = values
    }),
  setSortMetrics: (metrics) =>
    set((state) => {
      state.sortMetrics = metrics
    }),
  resetSortMetrics: () =>
    set((state) => {
      state.sortMetrics = defaultMetrics()
    }),
})
