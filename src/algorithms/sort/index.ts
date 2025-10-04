import { bubbleSort } from './bubble'
import { insertionSort } from './insertion'
import { selectionSort } from './selection'
import { mergeSort } from './merge'
import { quickSort } from './quick'
import { heapSort } from './heap'
import type { SortAlgorithmRunner } from '../types'

export const sortAlgorithms: Record<string, SortAlgorithmRunner> = {
  bubble: bubbleSort,
  insertion: insertionSort,
  selection: selectionSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort,
}

export type SortAlgorithmKey = keyof typeof sortAlgorithms
