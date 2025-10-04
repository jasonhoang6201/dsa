import { createContext, finalize, snapshot, withAlgorithm } from './base'

export const insertionSort = withAlgorithm((values) => {
  const ctx = createContext(values)
  const arr = [...values]

  for (let i = 1; i < arr.length; i += 1) {
    const key = arr[i]
    let j = i - 1
    while (j >= 0 && arr[j] > key) {
      ctx.metrics.comparisons += 1
      arr[j + 1] = arr[j]
      ctx.metrics.swaps += 1
      snapshot(ctx, arr, { comparing: [j, j + 1], swapping: [j, j + 1] })
      j -= 1
    }
    ctx.metrics.comparisons += 1
    arr[j + 1] = key
    snapshot(ctx, arr, { pivot: j + 1 })
  }

  snapshot(ctx, arr)
  return finalize(ctx)
})
