import type { ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { useAppStore } from '@/stores/appStore'

export type StageShellProps = {
  title: string
  subtitle?: string
  children: ReactNode
  metrics?: ReactNode
}

export const StageShell = ({ title, subtitle, children, metrics }: StageShellProps) => {
  const sidebarCollapsed = useAppStore((state) => state.sidebarCollapsed)
  const setSidebarCollapsed = useAppStore((state) => state.setSidebarCollapsed)

  return (
    <section className="flex h-full flex-1 flex-col gap-4 overflow-hidden p-4" aria-live="polite">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-100" id="visual-stage">
            {title}
          </h2>
          {subtitle ? <p className="text-sm text-slate-400">{subtitle}</p> : null}
        </div>
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            iconOnly
            className="lg:hidden"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label="Toggle sidebar"
          >
            <Icon name="menu" className="h-5 w-5" />
          </Button>
          {metrics}
        </div>
      </header>
      <div className="relative flex flex-1 items-stretch justify-center overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-br from-surface to-background shadow-inner min-h-[340px] lg:min-h-[420px] xl:min-h-[520px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.08),transparent_60%)]" aria-hidden="true" />
        <div className="relative z-10 flex h-full w-full items-center justify-center p-6 xl:p-8">
          <div className="h-full w-full max-w-[1600px]">{children}</div>
        </div>
      </div>
    </section>
  )
}
