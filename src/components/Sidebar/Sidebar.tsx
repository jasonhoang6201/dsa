import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/cn'
import { useAppStore } from '@/stores/appStore'
import { Tabs } from './Tabs'

export type SidebarProps = {
  className?: string
}

export const Sidebar = ({ className }: SidebarProps) => {
  const sidebarCollapsed = useAppStore((state) => state.sidebarCollapsed)
  const setSidebarCollapsed = useAppStore((state) => state.setSidebarCollapsed)

  return (
    <aside
      className={cn(
        'relative flex w-full flex-col gap-6 border-r border-slate-800/80 bg-surface/95 p-4 text-slate-100 shadow-xl backdrop-blur lg:w-60 lg:border-slate-800',
        sidebarCollapsed && 'hidden lg:flex',
        className,
      )}
    >
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-100">Algorithm Studio</h1>
          <p className="text-xs text-slate-400">Choose a mode to begin</p>
        </div>
        <Button
          type="button"
          variant="ghost"
          iconOnly
          className="lg:hidden"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        >
          <Icon name="menu" className="h-5 w-5" />
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">
        <Tabs />
      </div>
    </aside>
  )
}
