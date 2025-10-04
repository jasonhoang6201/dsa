import { createContext, finalize, snapshot, withAlgorithm } from './base'

export const selectionSort = withAlgorithm((values) => {
  const ctx = createContext(values)
  const arr = [...values]

  for (let i = 0; i < arr.length - 1; i += 1) {
    let minIndex = i
    for (let j = i + 1; j < arr.length; j += 1) {
      ctx.metrics.comparisons += 1
      snapshot(ctx, arr, { comparing: [minIndex, j] })
      if (arr[j] < arr[minIndex]) {
        minIndex = j
      }
    }
    if (minIndex !== i) {
      ;[arr[i], arr[minIndex]] = [arr[minIndex], arr[i]]
      ctx.metrics.swaps += 1
      snapshot(ctx, arr, { swapping: [i, minIndex] })
    }
  }

  snapshot(ctx, arr)
  return finalize(ctx)
})
