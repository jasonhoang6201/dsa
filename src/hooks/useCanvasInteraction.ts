import { useCallback, useRef, useState } from 'react'

export type CanvasInteractionMode = 'draw' | 'erase' | 'start' | 'end'

export type UseCanvasInteractionOptions = {
  getCellAtPoint: (event: PointerEvent) => [number, number] | null
  onToggleWall: (cell: [number, number], nextValue?: boolean) => void
  onSetStart: (cell: [number, number]) => void
  onSetEnd: (cell: [number, number]) => void
}

export const useCanvasInteraction = ({
  getCellAtPoint,
  onToggleWall,
  onSetStart,
  onSetEnd,
}: UseCanvasInteractionOptions) => {
  const [isPanning, setIsPanning] = useState(false)
  const drawModeRef = useRef<CanvasInteractionMode>('draw')

  const applyInteraction = useCallback(
    (event: PointerEvent) => {
      const cell = getCellAtPoint(event)
      if (!cell) return
      switch (drawModeRef.current) {
        case 'start':
          onSetStart(cell)
          drawModeRef.current = 'draw'
          break
        case 'end':
          onSetEnd(cell)
          drawModeRef.current = 'draw'
          break
        case 'draw':
          onToggleWall(cell, true)
          break
        case 'erase':
          onToggleWall(cell, false)
          break
        default:
      }
    },
    [getCellAtPoint, onSetEnd, onSetStart, onToggleWall],
  )

  const onPointerDown = useCallback(
    (event: PointerEvent, mode?: CanvasInteractionMode) => {
      event.preventDefault()
      if (mode) {
        drawModeRef.current = mode
      } else if (event.button === 2 || event.shiftKey) {
        drawModeRef.current = 'erase'
      } else {
        drawModeRef.current = 'draw'
      }
      setIsPanning(true)
      applyInteraction(event)
    },
    [applyInteraction],
  )

  const onPointerMove = useCallback(
    (event: PointerEvent) => {
      if (!isPanning) return
      event.preventDefault()
      applyInteraction(event)
    },
    [applyInteraction, isPanning],
  )

  const onPointerUp = useCallback((event?: PointerEvent) => {
    event?.preventDefault()
    setIsPanning(false)
  }, [])

  const setMode = useCallback((mode: CanvasInteractionMode) => {
    drawModeRef.current = mode
  }, [])

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    setMode,
  }
}
