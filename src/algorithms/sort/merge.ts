import { createContext, finalize, snapshot, withAlgorithm } from './base'

export const mergeSort = withAlgorithm((values) => {
  const ctx = createContext(values)
  const arr = [...values]
  const temp = Array(arr.length)

  const merge = (left: number, mid: number, right: number) => {
    let i = left
    let j = mid + 1
    let k = left

    while (i <= mid && j <= right) {
      ctx.metrics.comparisons += 1
      snapshot(ctx, arr, { comparing: [i, j], mergedRange: [left, right] })
      if (arr[i] <= arr[j]) {
        temp[k++] = arr[i++]
      } else {
        temp[k++] = arr[j++]
      }
    }

    while (i <= mid) {
      temp[k++] = arr[i++]
    }
    while (j <= right) {
      temp[k++] = arr[j++]
    }

    for (let idx = left; idx <= right; idx += 1) {
      arr[idx] = temp[idx]
      snapshot(ctx, arr, {
        mergedRange: [left, right],
      })
    }
  }

  const divide = (left: number, right: number) => {
    if (left >= right) return
    const mid = Math.floor((left + right) / 2)
    divide(left, mid)
    divide(mid + 1, right)
    merge(left, mid, right)
  }

  divide(0, arr.length - 1)
  snapshot(ctx, arr)
  return finalize(ctx)
})
