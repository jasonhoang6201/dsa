import { create } from 'zustand'
import { devtools, subscribeWithSelector } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import type { AppState } from './types'
import { createUiSlice } from './uiStore'
import { createSortSlice } from './sortStore'
import { createSearchSlice } from './searchStore'

export const useAppStore = create<AppState>()(
  devtools(
    subscribeWithSelector(
      immer((...args) => ({
        ...createUiSlice(...args),
        ...createSortSlice(...args),
        ...createSearchSlice(...args),
      })),
    ),
    {
      name: 'AppStore',
    },
  ),
)

export const useUiState = <T>(selector: (state: AppState) => T) => useAppStore(selector)
export const useSortState = <T>(selector: (state: AppState) => T) => useAppStore(selector)
export const useSearchState = <T>(selector: (state: AppState) => T) => useAppStore(selector)
