import type { PathFrame } from '@/types'

export const renderMatrixFrame = (
  ctx: CanvasRenderingContext2D,
  frame: PathFrame,
  cellSize: number,
) => {
  const { width, height } = frame
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.fillStyle = '#0b0f14'
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)

  const obstacleSet = new Set(frame.obstacles)
  const drawCell = (x: number, y: number, color: string) => {
    ctx.fillStyle = color
    ctx.fillRect(x * cellSize, y * cellSize, cellSize - 1, cellSize - 1)
  }

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const key = `${x}:${y}`
      if (obstacleSet.has(key)) {
        drawCell(x, y, '#1e293b')
      } else {
        drawCell(x, y, '#111827')
      }
    }
  }

  frame.visited.forEach(([x, y]) => drawCell(x, y, '#1d4ed8'))
  frame.frontier.forEach(([x, y]) => drawCell(x, y, '#22d3ee'))
  frame.path.forEach(([x, y]) => drawCell(x, y, '#34d399'))

  const [sx, sy] = frame.start
  const [ex, ey] = frame.end
  drawCell(sx, sy, '#22d3ee')
  drawCell(ex, ey, '#ef4444')
}
