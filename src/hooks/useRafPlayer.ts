import { useCallback, useEffect, useRef } from 'react'
import { useAppStore } from '@/stores/appStore'
import type { VisualizationFrame } from '@/types/frames'

const BASE_FPS = 60

export const useRafPlayer = (framesRef: React.MutableRefObject<VisualizationFrame[]>) => {
  const playing = useAppStore((state) => state.playing)
  const speed = useAppStore((state) => state.speed)
  const frameIndex = useAppStore((state) => state.frameIndex)
  const loopToken = useAppStore((state) => state.loopToken)
  const setFrameIndex = useAppStore((state) => state.setFrameIndex)
  const setPlaying = useAppStore((state) => state.setPlaying)
  const setIsAnimating = useAppStore((state) => state.setIsAnimating)

  const rafRef = useRef<number | null>(null)
  const lastTickRef = useRef<number | null>(null)
  const accumulatorRef = useRef(0)

  const stop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    lastTickRef.current = null
    accumulatorRef.current = 0
    setIsAnimating(false)
  }, [setIsAnimating])

  const advanceFrame = useCallback(
    (delta: number) => {
      const frames = framesRef.current
      if (!frames.length) {
        return
      }
      const msPerFrame = 1000 / (BASE_FPS * speed)
      accumulatorRef.current += delta
      let steps = 0
      while (accumulatorRef.current >= msPerFrame) {
        accumulatorRef.current -= msPerFrame
        steps += 1
      }
      if (steps === 0) {
        return
      }
      const nextIndex = Math.min(frameIndex + steps, frames.length - 1)
      setFrameIndex(nextIndex)
      if (nextIndex >= frames.length - 1) {
        setPlaying(false)
        stop()
      }
    },
    [frameIndex, framesRef, setFrameIndex, setPlaying, speed, stop],
  )

  const tick = useCallback(
    (timestamp: number) => {
      if (!playing) {
        stop()
        return
      }
      if (lastTickRef.current === null) {
        lastTickRef.current = timestamp
        setIsAnimating(true)
      }
      const delta = timestamp - (lastTickRef.current ?? timestamp)
      lastTickRef.current = timestamp
      advanceFrame(delta)
      rafRef.current = requestAnimationFrame(tick)
    },
    [advanceFrame, playing, setIsAnimating, stop],
  )

  useEffect(() => {
    if (playing) {
      rafRef.current = requestAnimationFrame(tick)
    } else {
      stop()
    }
    return () => stop()
  }, [playing, tick, stop, loopToken])

  useEffect(() => {
    return () => stop()
  }, [stop])

  const play = useCallback(() => setPlaying(true), [setPlaying])
  const pause = useCallback(() => setPlaying(false), [setPlaying])
  const step = useCallback(() => {
    const frames = framesRef.current
    if (!frames.length) return
    const nextIndex = Math.min(frameIndex + 1, frames.length - 1)
    setFrameIndex(nextIndex)
    if (nextIndex >= frames.length - 1) {
      setPlaying(false)
    }
  }, [frameIndex, framesRef, setFrameIndex, setPlaying])

  const reset = useCallback(() => {
    setPlaying(false)
    setFrameIndex(0)
    setIsAnimating(false)
  }, [setFrameIndex, setIsAnimating, setPlaying])

  return {
    play,
    pause,
    step,
    reset,
    frameIndex,
    playing,
  }
}
