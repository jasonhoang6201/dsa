import { useEffect, useMemo, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { renderMatrixFrame } from '@/viz/matrixCanvas'
import type { PathFrame } from '@/types'

export type MatrixCanvasProps = {
  frame: PathFrame | null
  onToggleCell?: (cell: [number, number], add?: boolean) => void
}

export const MatrixCanvas = ({ frame, onToggleCell }: MatrixCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const { width, height, cellSize } = useMemo(() => {
    if (!frame) {
      return { width: 0, height: 0, cellSize: 0 }
    }
    const maxWidth = 640
    const maxHeight = 420
    const cell = Math.floor(Math.min(maxWidth / frame.width, maxHeight / frame.height))
    return {
      width: frame.width * cell,
      height: frame.height * cell,
      cellSize: cell,
    }
  }, [frame])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !frame || !cellSize) return
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    renderMatrixFrame(ctx, frame, cellSize)
  }, [cellSize, frame, height, width])

  const handlePointer = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!frame || !cellSize) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.floor(((event.clientX - rect.left) / rect.width) * frame.width)
    const y = Math.floor(((event.clientY - rect.top) / rect.height) * frame.height)
    if (x < 0 || y < 0 || x >= frame.width || y >= frame.height) return
    const key = `${x}:${y}`
    const isObstacle = frame.obstacles.includes(key)
    onToggleCell?.([x, y], !isObstacle)
  }

  if (!frame) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-400">
        Configure a matrix search to see the grid.
      </div>
    )
  }

  return (
    <div className="flex h-full w-full items-center justify-center">
      <canvas
        ref={canvasRef}
        className="max-h-full max-w-full cursor-crosshair rounded-lg border border-slate-700/80 bg-slate-900"
        onPointerDown={handlePointer}
        onContextMenu={(event) => event.preventDefault()}
      />
    </div>
  )
}
