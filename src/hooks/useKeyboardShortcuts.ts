import { useEffect } from 'react'
import { useAppStore } from '@/stores/appStore'
import { clamp } from '@/lib/clamp'

const SPEED_STEPS = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4]

const getNextSpeed = (current: number, direction: 1 | -1) => {
  const index = SPEED_STEPS.findIndex((value) => value >= current)
  if (index === -1) {
    return SPEED_STEPS[SPEED_STEPS.length - 1]
  }
  const nextIndex = clamp(index + direction, 0, SPEED_STEPS.length - 1)
  return SPEED_STEPS[nextIndex]
}

export const useKeyboardShortcuts = () => {
  const togglePlaying = useAppStore((state) => state.togglePlaying)
  const setSpeed = useAppStore((state) => state.setSpeed)
  const speed = useAppStore((state) => state.speed)
  const resetPlayback = useAppStore((state) => state.resetPlayback)

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) {
        return
      }
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }
      switch (event.key) {
        case ' ':
          event.preventDefault()
          togglePlaying()
          break
        case '[':
          event.preventDefault()
          setSpeed(getNextSpeed(speed, -1))
          break
        case ']':
          event.preventDefault()
          setSpeed(getNextSpeed(speed, 1))
          break
        case '0':
          resetPlayback()
          break
        default:
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [resetPlayback, setSpeed, speed, togglePlaying])
}
