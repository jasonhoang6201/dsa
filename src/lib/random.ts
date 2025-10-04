export const randomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export const randomRange = (length: number, min: number, max: number): number[] => {
  return Array.from({ length }, () => randomInt(min, max))
}

export const shuffle = <T>(input: T[]): T[] => {
  const array = [...input]
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

export const nearlySorted = (input: number[], swaps: number): number[] => {
  const array = [...input].sort((a, b) => a - b)
  for (let i = 0; i < swaps; i += 1) {
    const idx = randomInt(0, array.length - 1)
    const swapWith = Math.min(array.length - 1, Math.max(0, idx + randomInt(-2, 2)))
    ;[array[idx], array[swapWith]] = [array[swapWith], array[idx]]
  }
  return array
}

export const reversedRange = (length: number, min: number, max: number): number[] => {
  const step = length > 1 ? (max - min) / (length - 1) : 0
  return Array.from({ length }, (_, i) => Math.round(max - i * step))
}

export const fewUniques = (length: number, min: number, max: number, uniqueCount: number): number[] => {
  const palette = randomRange(uniqueCount, min, max)
  return Array.from({ length }, () => palette[randomInt(0, palette.length - 1)])
}
