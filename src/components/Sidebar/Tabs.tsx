import { motion } from 'framer-motion'
import { Icon, type IconName } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { useAppStore } from '@/stores/appStore'
import type { TabKey } from '@/stores/types'

const tabs: Array<{ key: TabKey; label: string; icon: IconName; blurb: string }> = [
  { key: 'sort', label: 'Sort', icon: 'sort', blurb: 'Compare classic sorting strategies.' },
  { key: 'search', label: 'Search', icon: 'search', blurb: 'Traverse arrays, trees, and grids.' },
]

export const Tabs = () => {
  const activeTab = useAppStore((state) => state.activeTab)
  const setActiveTab = useAppStore((state) => state.setActiveTab)

  return (
    <nav aria-label="Visualization mode" className="grid gap-2">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key
        return (
          <motion.button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.97 }}
            className={cn(
              'relative flex items-center gap-3 rounded-xl border border-slate-700/80 bg-surface px-4 py-3 text-left transition-colors duration-200 ease-spring focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
              isActive ? 'border-primary/70 bg-primary/10 shadow-glow' : 'hover:border-slate-500/80',
            )}
          >
            <span className={cn('flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700/60', isActive && 'bg-primary/80 text-slate-900')}>
              <Icon name={tab.icon} className="h-6 w-6" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold text-slate-100">{tab.label}</span>
              <span className="text-xs text-slate-400">{tab.blurb}</span>
            </span>
            {isActive ? (
              <motion.span
                layoutId="tab-active"
                className="absolute inset-y-2 right-2 w-1 rounded-full bg-primary/80"
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              />
            ) : null}
          </motion.button>
        )
      })}
    </nav>
  )
}
