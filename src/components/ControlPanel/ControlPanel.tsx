import { useMemo } from 'react'
import { CommonControls, type CommonControlsProps } from '@/components/Sidebar/CommonControls'
import { SortPanel } from '@/components/Sidebar/SortPanel'
import { SearchPanel } from '@/components/Sidebar/SearchPanel'
import { Toggle } from '@/components/ui/Toggle'
import { cn } from '@/lib/cn'
import { useAppStore, useSearchState, useSortState } from '@/stores/appStore'

export type ControlPanelProps = CommonControlsProps & {
  className?: string
}

export const ControlPanel = ({ frameCount, onGenerate, onReset, onStep, className }: ControlPanelProps) => {
  const activeTab = useAppStore((state) => state.activeTab)
  const showValues = useAppStore((state) => state.showValues)
  const setShowValues = useAppStore((state) => state.setShowValues)
  const sortMode = useSortState((state) => state.sortMode)
  const searchMode = useSearchState((state) => state.searchMode)

  const labelsEnabled =
    (activeTab === 'sort' && sortMode === 'array') ||
    (activeTab === 'search' && searchMode === 'array1d')

  const panel = useMemo(() => {
    if (activeTab === 'sort') return <SortPanel />
    return <SearchPanel />
  }, [activeTab])

  return (
    <aside
      className={cn(
        'flex w-full max-w-sm flex-col gap-6 border-l border-slate-800/80 bg-surface/90 p-4 text-slate-100 shadow-xl backdrop-blur-lg',
        className,
      )}
    >
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">Controls</h2>

      <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">{panel}</div>

      <section className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Visualization</h3>
            <p className="text-xs text-slate-400">Toggle labels over array bars.</p>
          </div>
          <Toggle
            checked={labelsEnabled ? showValues : false}
            onCheckedChange={(value) => setShowValues(value)}
            aria-label="Toggle value labels"
            disabled={!labelsEnabled}
            className={!labelsEnabled ? 'opacity-50' : undefined}
          />
        </div>
      </section>

      <CommonControls
        frameCount={frameCount}
        onGenerate={onGenerate}
        onReset={onReset}
        onStep={onStep}
      />
    </aside>
  )
}
