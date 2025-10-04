import { Field } from '@/components/ui/Field'
import { Slider } from '@/components/ui/Slider'
import { cn } from '@/lib/cn'
import { useAppStore, useSortState } from '@/stores/appStore'
import type { SortAlgorithm } from '@/types'

const sortAlgorithms: Array<{ value: SortAlgorithm; label: string; detail: string }> = [
  { value: 'bubble', label: 'Bubble Sort', detail: 'O(n²) • Stable' },
  { value: 'insertion', label: 'Insertion Sort', detail: 'O(n²) • Stable' },
  { value: 'selection', label: 'Selection Sort', detail: 'O(n²)' },
  { value: 'merge', label: 'Merge Sort', detail: 'O(n log n) • Stable' },
  { value: 'quick', label: 'Quick Sort', detail: 'O(n log n) avg' },
  { value: 'heap', label: 'Heap Sort', detail: 'O(n log n)' },
  { value: 'treeSort', label: 'Tree Sort', detail: 'BST insert + inorder' },
]

const distributions = [
  { value: 'random', label: 'Random' },
  { value: 'nearlySorted', label: 'Nearly sorted' },
  { value: 'reversed', label: 'Reversed' },
  { value: 'fewUniques', label: 'Few uniques' },
]

export const SortPanel = () => {
  const sortMode = useSortState((state) => state.sortMode)
  const setSortMode = useSortState((state) => state.setSortMode)
  const sortArraySize = useSortState((state) => state.sortArraySize)
  const setSortArraySize = useSortState((state) => state.setSortArraySize)
  const sortDistribution = useSortState((state) => state.sortDistribution)
  const setSortDistribution = useSortState((state) => state.setSortDistribution)
  const sortAlgorithm = useSortState((state) => state.sortAlgorithm)
  const setSortAlgorithm = useSortState((state) => state.setSortAlgorithm)
  const sortMetrics = useSortState((state) => state.sortMetrics)
  const resetSortMetrics = useSortState((state) => state.resetSortMetrics)
  const resetPlayback = useAppStore((state) => state.resetPlayback)

  const handleMode = (mode: 'array' | 'tree') => {
    setSortMode(mode)
    resetSortMetrics()
    resetPlayback()
  }

  return (
    <section className="grid gap-5">
      <div>
        <p className="text-xs uppercase tracking-wide text-slate-400">Data Mode</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(
            [
              { value: 'array', label: 'Array (1D)', icon: 'spark' },
              { value: 'tree', label: 'Tree', icon: 'tree' },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleMode(option.value)}
              className={cn(
                'rounded-lg border border-slate-700/80 bg-slate-800/60 px-3 py-2 text-left text-sm transition-colors duration-200 ease-spring hover:border-slate-500/70',
                sortMode === option.value && 'border-primary/70 bg-primary/10 shadow-glow text-slate-100',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <Field
        htmlFor="sort-size"
        label="Array Size"
        description="5 – 200 elements. Larger arrays render via virtual bars."
      >
        <Slider
          id="sort-size"
          min={5}
          max={200}
          step={1}
          value={sortArraySize}
          onValueChange={setSortArraySize}
        />
      </Field>

      {sortMode === 'array' ? (
        <Field htmlFor="sort-distribution" label="Distribution" description="Controls initial value order.">
          <div className="relative">
            <select
              id="sort-distribution"
              value={sortDistribution}
              onChange={(event) => setSortDistribution(event.target.value as typeof sortDistribution)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 focus:border-primary focus:ring-2 focus:ring-primary"
            >
              {distributions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </Field>
      ) : null}

      <Field htmlFor="sort-algorithm" label="Algorithm" description="Visualize and compare algorithm behavior.">
        <div className="relative">
          <select
            id="sort-algorithm"
            value={sortAlgorithm}
            onChange={(event) => setSortAlgorithm(event.target.value as SortAlgorithm)}
            className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 focus:border-primary focus:ring-2 focus:ring-primary"
          >
            {sortAlgorithms
              .filter((algorithm) => (sortMode === 'tree' ? true : algorithm.value !== 'treeSort'))
              .map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label} — {option.detail}
                </option>
              ))}
          </select>
        </div>
      </Field>

      <section aria-label="Sort metrics" className="rounded-lg border border-slate-700/60 bg-slate-900/60 p-4 shadow-inner">
        <h3 className="text-sm font-semibold text-slate-200">Metrics</h3>
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          <div>
            <dt className="text-slate-400">Comparisons</dt>
            <dd className="text-slate-100">{sortMetrics.comparisons}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Swaps</dt>
            <dd className="text-slate-100">{sortMetrics.swaps}</dd>
          </div>
          <div>
            <dt className="text-slate-400">Memory</dt>
            <dd className="text-slate-100">{sortMetrics.memory.toFixed(2)} KB</dd>
          </div>
          {sortMetrics.pivotIndex !== undefined ? (
            <div>
              <dt className="text-slate-400">Pivot</dt>
              <dd className="text-slate-100">
                {sortMetrics.pivotIndex === null ? '—' : `Index ${sortMetrics.pivotIndex}`}
              </dd>
            </div>
          ) : null}
        </dl>
      </section>
    </section>
  )
}
