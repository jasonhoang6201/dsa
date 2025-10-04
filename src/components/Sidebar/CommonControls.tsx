import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Slider } from '@/components/ui/Slider'
import { useAppStore } from '@/stores/appStore'
import type { FC } from 'react'

export type CommonControlsProps = {
  onGenerate?: () => void
  onReset?: () => void
  onStep?: () => void
  frameCount: number
}

export const CommonControls: FC<CommonControlsProps> = ({ onGenerate, onReset, onStep, frameCount }) => {
  const playing = useAppStore((state) => state.playing)
  const togglePlaying = useAppStore((state) => state.togglePlaying)
  const setPlaying = useAppStore((state) => state.setPlaying)
  const resetPlayback = useAppStore((state) => state.resetPlayback)
  const speed = useAppStore((state) => state.speed)
  const setSpeed = useAppStore((state) => state.setSpeed)
  const frameIndex = useAppStore((state) => state.frameIndex)

  const handleReset = () => {
    resetPlayback()
    onReset?.()
  }

  const handleStep = () => {
    setPlaying(false)
    onStep?.()
  }

  return (
    <section aria-label="Playback controls" className="space-y-4 rounded-xl border border-slate-700/60 bg-surface p-4 shadow-sm">
      <div className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-400">
        <span>Timeline</span>
        <span>
          Frame {frameIndex + 1} / {Math.max(frameCount, 1)}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" onClick={onGenerate}>
          Generate
        </Button>
        <Button type="button" variant={playing ? 'danger' : 'primary'} onClick={togglePlaying}>
          <Icon name={playing ? 'pause' : 'play'} className="mr-2 h-4 w-4" />
          {playing ? 'Pause' : 'Start'}
        </Button>
        <Button type="button" variant="ghost" onClick={handleStep}>
          <Icon name="step" className="mr-2 h-4 w-4" />
          Step
        </Button>
        <Button type="button" variant="outline" onClick={handleReset}>
          <Icon name="reset" className="mr-2 h-4 w-4" />
          Reset
        </Button>
      </div>
      <Slider
        label="Speed"
        min={0.25}
        max={4}
        step={0.25}
        value={speed}
        onValueChange={setSpeed}
        aria-label="Animation speed"
      />
      <dl className="grid grid-cols-2 gap-4 text-xs text-slate-400">
        <div>
          <dt>Playback</dt>
          <dd className="text-slate-200">{playing ? 'Playing' : 'Paused'}</dd>
        </div>
        <div>
          <dt>FPS Target</dt>
          <dd className="text-slate-200">{(60 * speed).toFixed(0)}</dd>
        </div>
      </dl>
    </section>
  )
}
