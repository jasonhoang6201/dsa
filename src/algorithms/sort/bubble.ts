import { createContext, finalize, snapshot, withAlgorithm } from './base'

export const bubbleSort = withAlgorithm((values) => {
  const ctx = createContext(values)
  const arr = [...values]
  const n = arr.length

  for (let i = 0; i < n - 1; i += 1) {
    for (let j = 0; j < n - i - 1; j += 1) {
      ctx.metrics.comparisons += 1
      snapshot(ctx, arr, { comparing: [j, j + 1] })
      if (arr[j] > arr[j + 1]) {
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        ctx.metrics.swaps += 1
        snapshot(ctx, arr, { swapping: [j, j + 1] })
      }
    }
  }

  snapshot(ctx, arr)

  return finalize(ctx)
})
