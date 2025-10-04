import type { StateCreator } from 'zustand'
import type { AppState, UiSlice } from './types'

export const createUiSlice: StateCreator<AppState, [['zustand/immer', never]], [], UiSlice> = (
  set,
) => ({
  activeTab: 'sort',
  playing: false,
  speed: 1,
  frameIndex: 0,
  isAnimating: false,
  sidebarCollapsed: false,
  loopToken: 0,
  showValues: false,
  setActiveTab: (tab) =>
    set((state) => {
      state.activeTab = tab
    }),
  setPlaying: (playing) =>
    set((state) => {
      state.playing = playing
      if (!playing) {
        state.isAnimating = false
      }
    }),
  togglePlaying: () =>
    set((state) => {
      state.playing = !state.playing
      if (!state.playing) {
        state.isAnimating = false
      }
    }),
  setIsAnimating: (animating) =>
    set((state) => {
      state.isAnimating = animating
    }),
  setSpeed: (speed) =>
    set((state) => {
      state.speed = speed
    }),
  setFrameIndex: (index) =>
    set((state) => {
      state.frameIndex = index
    }),
  setSidebarCollapsed: (collapsed) =>
    set((state) => {
      state.sidebarCollapsed = collapsed
    }),
  resetPlayback: () =>
    set((state) => {
      state.playing = false
      state.frameIndex = 0
      state.isAnimating = false
      state.loopToken += 1
    }),
  incrementLoopToken: () =>
    set((state) => {
      state.loopToken += 1
    }),
  toggleShowValues: () =>
    set((state) => {
      state.showValues = !state.showValues
    }),
  setShowValues: (value) =>
    set((state) => {
      state.showValues = value
    }),
})
