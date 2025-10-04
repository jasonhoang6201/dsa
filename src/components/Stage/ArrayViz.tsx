import { useEffect, useRef, useState } from 'react'
import type { ArraySearchFrame, SortFrame } from '@/types'

type Frame = SortFrame | ArraySearchFrame

export type ArrayVizProps = {
  frame: Frame | null
  showValues?: boolean
}

const MAX_BAR_WIDTH = 28
const MIN_BAR_WIDTH = 4
const MIN_GAP = 4

const highlightColor = (frame: Frame, index: number) => {
  if (frame.domain === 'sort') {
    if (frame.highlights.swapping?.includes(index)) return '#f59e0b'
    if (frame.highlights.pivot === index) return '#22d3ee'
    if (frame.highlights.comparing?.includes(index)) return '#60a5fa'
    return '#475569'
  }
  if (frame.domain === 'search-array') {
    if (frame.foundIndex === index) return '#34d399'
    if (frame.index === index) return '#22d3ee'
    if (frame.visitedIndices.includes(index)) return '#60a5fa'
    return '#475569'
  }
  return '#475569'
}

export const ArrayViz = ({ frame, showValues = false }: ArrayVizProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [containerWidth, setContainerWidth] = useState(0)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return
    const updateWidth = () => {
      setContainerWidth(element.getBoundingClientRect().width)
    }
    updateWidth()
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => updateWidth())
      observer.observe(element)
      return () => observer.disconnect()
    }
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])
  if (!frame) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-400">
        Generate a dataset to begin.
      </div>
    )
  }
  const values = frame.domain === 'sort' ? frame.values : frame.data
  const count = values.length
  const fallbackWidth = Math.max(count * (MAX_BAR_WIDTH + MIN_GAP), 640)
  const targetWidth = containerWidth > 0 ? containerWidth : fallbackWidth

  const baseGap = count > 1 ? MIN_GAP : 0
  let barWidth = count > 0 ? (targetWidth - baseGap * (count - 1)) / count : MAX_BAR_WIDTH
  barWidth = Math.min(MAX_BAR_WIDTH, Math.max(MIN_BAR_WIDTH, barWidth))

  let gap = count > 1 ? (targetWidth - barWidth * count) / (count - 1) : 0
  if (count > 1 && gap < MIN_GAP) {
    gap = MIN_GAP
    barWidth = Math.min(
      MAX_BAR_WIDTH,
      Math.max(MIN_BAR_WIDTH, (targetWidth - gap * (count - 1)) / count),
    )
  }

  const usedWidth = count > 0 ? barWidth * count + gap * Math.max(count - 1, 0) : 0
  const svgWidth = Math.max(targetWidth, usedWidth)
  const offset = count > 1 ? Math.max((svgWidth - usedWidth) / 2, 0) : (svgWidth - barWidth) / 2
  const maxValue = Math.max(...values, 1)
  const svgHeight = 360
  const allowLabels = showValues && barWidth >= 16

  return (
    <div ref={containerRef} className="h-full w-full">
      <svg
        role="img"
        aria-label="Array visualization"
        className="h-full w-full"
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        preserveAspectRatio="xMidYMax meet"
      >
        {values.map((value, index) => {
          const barHeight = (value / maxValue) * (svgHeight - 60)
          const x = offset + index * (barWidth + gap)
          const y = svgHeight - barHeight
          const valueLabel = String(value)
          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                className="origin-bottom rounded-sm transition-all duration-200 ease-spring"
                style={{ fill: highlightColor(frame, index) }}
                rx={Math.min(6, barWidth / 2)}
              />
              {allowLabels ? (
                <g transform={`translate(${x + barWidth / 2}, ${y - 12})`}>
                  <text
                    x={0}
                    y={0}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={600}
                    fill="#e2e8f0"
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    {valueLabel}
                  </text>
                </g>
              ) : null}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
