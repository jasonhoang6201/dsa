import { createContext, finalize, snapshot, withAlgorithm } from './base'

export const heapSort = withAlgorithm((values) => {
  const ctx = createContext(values)
  const arr = [...values]
  const n = arr.length

  const heapify = (length: number, i: number) => {
    let largest = i
    const left = 2 * i + 1
    const right = 2 * i + 2

    if (left < length) {
      ctx.metrics.comparisons += 1
      snapshot(ctx, arr, { comparing: [i, left] })
      if (arr[left] > arr[largest]) {
        largest = left
      }
    }

    if (right < length) {
      ctx.metrics.comparisons += 1
      snapshot(ctx, arr, { comparing: [largest, right] })
      if (arr[right] > arr[largest]) {
        largest = right
      }
    }

    if (largest !== i) {
      ;[arr[i], arr[largest]] = [arr[largest], arr[i]]
      ctx.metrics.swaps += 1
      snapshot(ctx, arr, { swapping: [i, largest] })
      heapify(length, largest)
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i -= 1) {
    heapify(n, i)
  }

  for (let i = n - 1; i > 0; i -= 1) {
    ;[arr[0], arr[i]] = [arr[i], arr[0]]
    ctx.metrics.swaps += 1
    snapshot(ctx, arr, { swapping: [0, i], pivot: i })
    heapify(i, 0)
  }

  snapshot(ctx, arr)
  return finalize(ctx)
})
