import { useCallback, useEffect, useMemo, useRef } from 'react'
import { Sidebar } from '@/components/Sidebar/Sidebar'
import { StageShell } from '@/components/Stage/StageShell'
import { ArrayViz } from '@/components/Stage/ArrayViz'
import { TreeViz } from '@/components/Stage/TreeViz'
import { MatrixCanvas } from '@/components/Stage/MatrixCanvas'
import { ControlPanel } from '@/components/ControlPanel/ControlPanel'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'
import { useRafPlayer } from '@/hooks/useRafPlayer'
import { useAppStore, useSearchState, useSortState } from '@/stores/appStore'
import { sortAlgorithms } from '@/algorithms/sort'
import { arraySearchAlgorithms } from '@/algorithms/search'
import { pathfindingAlgorithms } from '@/algorithms/pathfinding'
import { createArraySearchFrame, createPathFrame, createSortFrame } from '@/lib/frameBuilder'
import { generateSortArray, generateSortTreeSequence, toggleMatrixObstacle } from '@/lib/generateData'
import type { VisualizationFrame } from '@/types'

const useFrames = () => {
  const framesRef = useRef<VisualizationFrame[]>([])
  const frameIndex = useAppStore((state) => state.frameIndex)
  const setFrameIndex = useAppStore((state) => state.setFrameIndex)

  const setFrames = useCallback(
    (frames: VisualizationFrame[]) => {
      framesRef.current = frames
      setFrameIndex(0)
    },
    [setFrameIndex],
  )

  const currentFrame = framesRef.current[frameIndex] ?? null
  const frameCount = framesRef.current.length

  return { framesRef, setFrames, currentFrame, frameCount }
}

const useSkipLink = () => (
  <a
    href="#visual-stage"
    className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-slate-900"
  >
    Skip to visualization stage
  </a>
)

const SortStage = ({ frame }: { frame: VisualizationFrame | null }) => {
  const sortMode = useSortState((state) => state.sortMode)
  const sortValues = useSortState((state) => state.sortValues)
  const metrics = useSortState((state) => state.sortMetrics)
  const showValues = useAppStore((state) => state.showValues)

  if (sortMode === 'tree') {
    if (frame && frame.domain === 'tree') {
      return <TreeViz frame={frame} />
    }
    return <TreeViz frame={null} />
  }

  const derivedFrame = useMemo(() => {
    if (frame && frame.domain === 'sort') {
      return frame
    }
    return createSortFrame(sortValues, { mode: sortMode, metrics })
  }, [frame, metrics, sortMode, sortValues])

  return <ArrayViz frame={derivedFrame} showValues={showValues} />
}

const SearchStage = ({
  frame,
  onToggleMatrixCell,
}: {
  frame: VisualizationFrame | null
  onToggleMatrixCell?: (cell: [number, number], add?: boolean) => void
}) => {
  const searchMode = useSearchState((state) => state.searchMode)
  const arrayState = useSearchState((state) => state.searchArray)
  const matrixState = useSearchState((state) => state.searchMatrix)
  const showValues = useAppStore((state) => state.showValues)

  if (searchMode === 'matrix') {
    const derivedFrame =
      frame && frame.domain === 'path' ? frame : createPathFrame(matrixState)
    return <MatrixCanvas frame={derivedFrame} onToggleCell={onToggleMatrixCell} />
  }

  if (searchMode === 'tree') {
    if (frame && frame.domain === 'tree') {
      return <TreeViz frame={frame} />
    }
    return <TreeViz frame={null} />
  }

  const derivedFrame =
    frame && frame.domain === 'search-array'
      ? frame
      : createArraySearchFrame(arrayState.values, {
          target: arrayState.target,
          algorithm: 'linear',
        })

  return <ArrayViz frame={derivedFrame} showValues={showValues} />
}

function App() {
  useKeyboardShortcuts()
  const skipLink = useSkipLink()

  const activeTab = useAppStore((state) => state.activeTab)
  const frameIndex = useAppStore((state) => state.frameIndex)
  const setFrameIndex = useAppStore((state) => state.setFrameIndex)
  const resetPlayback = useAppStore((state) => state.resetPlayback)

  const { frameCount, currentFrame, setFrames, framesRef } = useFrames()
  const playerControls = useRafPlayer(framesRef)
  const { reset: resetPlayer, step: stepPlayer } = playerControls

  const sortValues = useSortState((state) => state.sortValues)
  const setSortValues = useSortState((state) => state.setSortValues)
  const sortDistribution = useSortState((state) => state.sortDistribution)
  const sortArraySize = useSortState((state) => state.sortArraySize)
  const sortValueRange = useSortState((state) => state.sortValueRange)
  const sortMode = useSortState((state) => state.sortMode)
  const sortAlgorithm = useSortState((state) => state.sortAlgorithm)
  const setSortTreeValues = useSortState((state) => state.setSortTreeValues)
  const resetSortMetrics = useSortState((state) => state.resetSortMetrics)
  const sortMetrics = useSortState((state) => state.sortMetrics)
  const setSortMetrics = useSortState((state) => state.setSortMetrics)

  const searchMode = useSearchState((state) => state.searchMode)
  const arrayState = useSearchState((state) => state.searchArray)
  const setSearchArray = useSearchState((state) => state.setSearchArray)
  const treeState = useSearchState((state) => state.searchTree)
  const setSearchTree = useSearchState((state) => state.setSearchTree)
  const matrixState = useSearchState((state) => state.searchMatrix)
  const setSearchMatrix = useSearchState((state) => state.setSearchMatrix)
  const resetSearchMetrics = useSearchState((state) => state.resetSearchMetrics)
  const searchMetrics = useSearchState((state) => state.searchMetrics)
  const arrayAlgorithm = useSearchState((state) => state.arraySearchAlgorithm)
  const matrixAlgorithm = useSearchState((state) => state.matrixSearchAlgorithm)
  const setSearchMetrics = useSearchState((state) => state.setSearchMetrics)

  useEffect(() => {
    if (activeTab !== 'sort') return
    if (sortMode !== 'array') {
      setFrames([])
      return
    }
    const runner = sortAlgorithms[sortAlgorithm] ?? sortAlgorithms.bubble
    const result = runner(sortValues)
    setFrames(result.frames)
    setSortMetrics(result.metrics)
    resetPlayer()
  }, [activeTab, resetPlayer, setFrames, setSortMetrics, sortAlgorithm, sortMode, sortValues])

  useEffect(() => {
    if (activeTab !== 'search') return
    if (searchMode === 'array1d') {
      const runner = arraySearchAlgorithms[arrayAlgorithm] ?? arraySearchAlgorithms.linear
      const baseData =
        arrayAlgorithm === 'binary'
          ? [...arrayState.values].sort((a, b) => a - b)
          : arrayState.values
      const target = arrayState.target ?? baseData[0] ?? 0
      const result = runner(baseData, target)
      setFrames(result.frames)
      setSearchMetrics(result.metrics)
    } else if (searchMode === 'matrix') {
      const runner = pathfindingAlgorithms[matrixAlgorithm] ?? pathfindingAlgorithms.matrixBfs
      const result = runner(matrixState)
      setFrames(result.frames)
      setSearchMetrics(result.metrics)
    } else {
      setFrames([])
    }
    resetPlayer()
  }, [
    activeTab,
    arrayAlgorithm,
    arrayState.target,
    arrayState.values,
    matrixAlgorithm,
    matrixState,
    searchMode,
    resetPlayer,
    setFrames,
    setSearchMetrics,
  ])

  const handleGenerate = () => {
    if (activeTab === 'sort') {
      const values = generateSortArray(sortArraySize, sortDistribution, sortValueRange)
      setSortValues(values)
      setSortTreeValues(generateSortTreeSequence(sortArraySize, sortValueRange))
      resetSortMetrics()
      resetPlayback()
    } else {
      if (searchMode === 'array1d') {
        const nextValues = [...Array.from({ length: 24 }, (_, index) => index * 2 + 1)]
        setSearchArray({ values: nextValues })
      }
      if (searchMode === 'tree') {
        const treeValues = generateSortTreeSequence(treeState.values.length || 12, [1, 99])
        setSearchTree({ values: treeValues })
      }
      if (searchMode === 'matrix') {
        setSearchMatrix({ obstacles: new Set<string>() })
      }
      resetSearchMetrics()
      resetPlayback()
    }
    resetPlayer()
  }

  const handleReset = () => {
    resetPlayer()
  }

  const handleStep = () => {
    stepPlayer()
  }

  const handleToggleMatrixCell = (cell: [number, number], add?: boolean) => {
    if (searchMode !== 'matrix') return
    const next = toggleMatrixObstacle(matrixState, cell, add)
    setSearchMatrix(next)
  }

  return (
    <div className="flex h-screen flex-col bg-background text-slate-100">
      {skipLink}
      <div className="flex h-full flex-1 flex-col overflow-hidden lg:flex-row">
        <Sidebar />
        <main className="flex flex-1 flex-col overflow-hidden">
          {activeTab === 'sort' ? (
            <StageShell
              title="Sorting Visualizer"
              subtitle="Watch comparisons, swaps, and pivots unfold."
              metrics={
                <div className="hidden items-center gap-4 text-xs text-slate-300 sm:flex">
                  <span>Comparisons: {sortMetrics.comparisons}</span>
                  <span>Swaps: {sortMetrics.swaps}</span>
                  <span>Memory: {sortMetrics.memory.toFixed(1)} KB</span>
                </div>
              }
            >
              <SortStage frame={currentFrame ?? null} />
            </StageShell>
          ) : (
            <StageShell
              title="Search & Pathfinding"
              subtitle="Explore traversals across arrays, trees, and grids."
              metrics={
                <div className="hidden items-center gap-4 text-xs text-slate-300 sm:flex">
                  <span>Visited: {searchMetrics.visited}</span>
                  <span>Frontier: {searchMetrics.frontier}</span>
                  <span>Path length: {searchMetrics.pathLength}</span>
                </div>
              }
            >
              <SearchStage frame={currentFrame ?? null} onToggleMatrixCell={handleToggleMatrixCell} />
            </StageShell>
          )}
        </main>
        <ControlPanel
          frameCount={frameCount}
          onGenerate={handleGenerate}
          onReset={handleReset}
          onStep={handleStep}
        />
      </div>
    </div>
  )
}

export default App
