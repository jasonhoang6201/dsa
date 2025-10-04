import { createContext, finalize, snapshot, withAlgorithm } from './base'

export const quickSort = withAlgorithm((values) => {
  const ctx = createContext(values)
  const arr = [...values]

  const partition = (low: number, high: number): number => {
    const pivot = arr[high]
    let i = low - 1
    for (let j = low; j < high; j += 1) {
      ctx.metrics.comparisons += 1
      snapshot(ctx, arr, { comparing: [j, high], pivot: high })
      if (arr[j] <= pivot) {
        i += 1
        if (i !== j) {
          ;[arr[i], arr[j]] = [arr[j], arr[i]]
          ctx.metrics.swaps += 1
          snapshot(ctx, arr, { swapping: [i, j], pivot: high })
        }
      }
    }
    if (i + 1 !== high) {
      ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
      ctx.metrics.swaps += 1
      snapshot(ctx, arr, { swapping: [i + 1, high], pivot: i + 1 })
    }
    return i + 1
  }

  const quick = (low: number, high: number) => {
    if (low < high) {
      const pi = partition(low, high)
      quick(low, pi - 1)
      quick(pi + 1, high)
    }
  }

  quick(0, arr.length - 1)
  snapshot(ctx, arr)

  return finalize(ctx)
})
