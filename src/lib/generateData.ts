import { fewUniques, nearlySorted, randomRange, reversedRange, shuffle } from './random'
import type { SortDistribution, SearchMatrixState } from '@/stores/types'

export const generateSortArray = (
  size: number,
  distribution: SortDistribution,
  [min, max]: [number, number],
): number[] => {
  const clampedMin = Math.min(min, max)
  const clampedMax = Math.max(min, max)
  switch (distribution) {
    case 'nearlySorted':
      return nearlySorted(randomRange(size, clampedMin, clampedMax), Math.max(1, Math.floor(size / 8)))
    case 'reversed':
      return reversedRange(size, clampedMin, clampedMax)
    case 'fewUniques':
      return fewUniques(size, clampedMin, clampedMax, Math.max(3, Math.floor(size / 10)))
    case 'random':
    default:
      return randomRange(size, clampedMin, clampedMax)
  }
}

export const generateSortTreeSequence = (
  size: number,
  [min, max]: [number, number],
): number[] => {
  const base = randomRange(size, min, max)
  return shuffle(base)
}

export const defaultSearchMatrixState = (
  width = 30,
  height = 20,
): SearchMatrixState => ({
  width,
  height,
  obstacles: new Set<string>(),
  diagonal: false,
  start: [0, 0],
  end: [width - 1, height - 1],
})

export const cloneMatrixState = (state: SearchMatrixState): SearchMatrixState => ({
  width: state.width,
  height: state.height,
  obstacles: new Set<string>(state.obstacles),
  diagonal: state.diagonal,
  start: [...state.start] as [number, number],
  end: [...state.end] as [number, number],
})

export const toggleMatrixObstacle = (
  state: SearchMatrixState,
  cell: [number, number],
  nextValue?: boolean,
): SearchMatrixState => {
  const key = `${cell[0]}:${cell[1]}`
  const obstacles = new Set(state.obstacles)
  const shouldAdd = nextValue ?? !obstacles.has(key)
  if (shouldAdd) {
    obstacles.add(key)
  } else {
    obstacles.delete(key)
  }
  return {
    ...state,
    obstacles,
  }
}

export const matrixObstaclesToArray = (obstacles: Set<string>): string[] => Array.from(obstacles)
