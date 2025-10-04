import { Field } from '@/components/ui/Field'
import { Slider } from '@/components/ui/Slider'
import { cn } from '@/lib/cn'
import { useAppStore, useSearchState } from '@/stores/appStore'
import type { ArraySearchAlgorithm, MatrixAlgorithm, TreeSearchAlgorithm } from '@/types'

const arrayAlgorithms: Array<{ value: ArraySearchAlgorithm; label: string; detail: string }> = [
  { value: 'linear', label: 'Linear Search', detail: 'Sequential scan' },
  { value: 'binary', label: 'Binary Search', detail: 'Requires sorted array' },
]

const treeAlgorithms: Array<{ value: TreeSearchAlgorithm; label: string; detail: string }> = [
  { value: 'bfs', label: 'Breadth-First', detail: 'Queue level traversal' },
  { value: 'dfsPre', label: 'DFS Preorder', detail: 'Stack traversal' },
  { value: 'dfsIn', label: 'DFS Inorder', detail: 'Left → Root → Right' },
  { value: 'dfsPost', label: 'DFS Postorder', detail: 'Children before parent' },
  { value: 'bst', label: 'Binary Search', detail: 'BST property' },
]

const matrixAlgorithms: Array<{ value: MatrixAlgorithm; label: string; detail: string }> = [
  { value: 'matrixBfs', label: 'BFS', detail: 'Uniform cost' },
  { value: 'matrixDfs', label: 'DFS', detail: 'Depth first' },
  { value: 'dijkstra', label: 'Dijkstra', detail: 'Weighted shortest path' },
  { value: 'astar', label: 'A*', detail: 'Heuristic search' },
]

export const SearchPanel = () => {
  const searchMode = useSearchState((state) => state.searchMode)
  const setSearchMode = useSearchState((state) => state.setSearchMode)
  const searchMetrics = useSearchState((state) => state.searchMetrics)
  const resetSearchMetrics = useSearchState((state) => state.resetSearchMetrics)
  const resetPlayback = useAppStore((state) => state.resetPlayback)

  const arrayState = useSearchState((state) => state.searchArray)
  const setSearchArray = useSearchState((state) => state.setSearchArray)
  const arrayAlgorithm = useSearchState((state) => state.arraySearchAlgorithm)
  const setArrayAlgorithm = useSearchState((state) => state.setArraySearchAlgorithm)

  const treeState = useSearchState((state) => state.searchTree)
  const setSearchTree = useSearchState((state) => state.setSearchTree)
  const treeAlgorithm = useSearchState((state) => state.treeSearchAlgorithm)
  const setTreeAlgorithm = useSearchState((state) => state.setTreeSearchAlgorithm)

  const matrixState = useSearchState((state) => state.searchMatrix)
  const setSearchMatrix = useSearchState((state) => state.setSearchMatrix)
  const matrixAlgorithm = useSearchState((state) => state.matrixSearchAlgorithm)
  const setMatrixAlgorithm = useSearchState((state) => state.setMatrixSearchAlgorithm)

  const handleMode = (mode: 'array1d' | 'tree' | 'matrix') => {
    setSearchMode(mode)
    resetSearchMetrics()
    resetPlayback()
  }

  return (
    <section className="grid gap-5">
      <div>
        <p className="text-xs uppercase tracking-wide text-slate-400">Data Mode</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {(
            [
              { value: 'array1d', label: 'Array' },
              { value: 'tree', label: 'Tree' },
              { value: 'matrix', label: 'Matrix' },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleMode(option.value)}
              className={cn(
                'rounded-lg border border-slate-700/80 bg-slate-800/60 px-3 py-2 text-center text-sm transition-colors duration-200 ease-spring hover:border-slate-500/70',
                searchMode === option.value && 'border-accent/70 bg-accent/10 text-slate-100',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {searchMode === 'array1d' ? (
        <div className="space-y-4">
          <Field htmlFor="array-target" label="Target value" description="Value to locate during search.">
            <input
              id="array-target"
              type="number"
              value={arrayState.target ?? ''}
              onChange={(event) => setSearchArray({ target: Number(event.target.value) })}
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent"
            />
          </Field>
          <Field htmlFor="array-algorithm" label="Algorithm">
            <select
              id="array-algorithm"
              value={arrayAlgorithm}
              onChange={(event) => setArrayAlgorithm(event.target.value as ArraySearchAlgorithm)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent"
            >
              {arrayAlgorithms.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label} — {option.detail}
                </option>
              ))}
            </select>
          </Field>
        </div>
      ) : null}

      {searchMode === 'tree' ? (
        <div className="space-y-4">
          <Field htmlFor="tree-target" label="Target value">
            <input
              id="tree-target"
              type="number"
              value={treeState.target ?? ''}
              onChange={(event) => setSearchTree({ target: Number(event.target.value) })}
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent"
            />
          </Field>
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={treeState.balanced}
              onChange={(event) => setSearchTree({ balanced: event.target.checked })}
            />
            Generate balanced BST
          </label>
          <Field htmlFor="tree-algorithm" label="Algorithm">
            <select
              id="tree-algorithm"
              value={treeAlgorithm}
              onChange={(event) => setTreeAlgorithm(event.target.value as TreeSearchAlgorithm)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent"
            >
              {treeAlgorithms.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label} — {option.detail}
                </option>
              ))}
            </select>
          </Field>
        </div>
      ) : null}

      {searchMode === 'matrix' ? (
        <div className="space-y-4">
          <Field htmlFor="matrix-width" label="Grid Width">
            <Slider
              id="matrix-width"
              min={10}
              max={60}
              step={1}
              value={matrixState.width}
              onValueChange={(value) => setSearchMatrix({ width: value })}
            />
          </Field>
          <Field htmlFor="matrix-height" label="Grid Height">
            <Slider
              id="matrix-height"
              min={10}
              max={40}
              step={1}
              value={matrixState.height}
              onValueChange={(value) => setSearchMatrix({ height: value })}
            />
          </Field>
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={matrixState.diagonal}
              onChange={(event) => setSearchMatrix({ diagonal: event.target.checked })}
            />
            Allow diagonal movement
          </label>
          <Field htmlFor="matrix-algo" label="Pathfinding">
            <select
              id="matrix-algo"
              value={matrixAlgorithm}
              onChange={(event) => setMatrixAlgorithm(event.target.value as MatrixAlgorithm)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 focus:border-accent focus:ring-2 focus:ring-accent"
            >
              {matrixAlgorithms.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label} — {option.detail}
                </option>
              ))}
            </select>
          </Field>
        </div>
      ) : null}

      <section aria-label="Search metrics" className="rounded-lg border border-slate-700/60 bg-slate-900/60 p-4 shadow-inner">
        <h3 className="text-sm font-semibold text-slate-200">Metrics</h3>
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          <div>
            <dt className="text-slate-400">Visited</dt>
            <dd className="text-slate-100">{searchMetrics.visited}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Frontier</dt>
            <dd className="text-slate-100">{searchMetrics.frontier}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Path Length</dt>
            <dd className="text-slate-100">{searchMetrics.pathLength}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Explored %</dt>
            <dd className="text-slate-100">{searchMetrics.exploredPercent?.toFixed(1) ?? '0.0'}%</dd>
          </div>
        </dl>
      </section>
    </section>
  )
}
