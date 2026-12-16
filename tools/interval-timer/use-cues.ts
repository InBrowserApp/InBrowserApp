import { useEffect, useRef, useState } from "react"
import type { Phase } from "./core/timer"

export function useCues(enabled: boolean) {
  const pending = useRef<{ phase: Phase; at: number } | null>(null)
  useEffect(() => {
    if (!enabled) pending.current = null
  }, [enabled])
  const audio = useRef<AudioContext | null>(null)
  const [blocked, setBlocked] = useState(false)
  async function prepare() {
    try {
      const context = (audio.current ??= new AudioContext())
      setBlocked(context.state !== "running")
      await context.resume()
      setBlocked(false)
      // The first work interval may begin before the audio gesture resolves.
      const waiting = pending.current
      pending.current = null
      if (waiting && Date.now() - waiting.at < 500) cue(waiting.phase)
    } catch {
      setBlocked(true)
    }
  }
  function cue(phase: Phase) {
    const context = audio.current
    if (!context || context.state !== "running") {
      pending.current = { phase, at: Date.now() }
      setBlocked(true)
      return
    }
    pending.current = null
    const play = (start: number) => {
      const tone = context.createOscillator()
      const gain = context.createGain()
      tone.frequency.value = phase === "rest" ? 440 : 880
      gain.gain.setValueAtTime(0, start)
      gain.gain.linearRampToValueAtTime(0.16, start + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25)
      tone.connect(gain)
      gain.connect(context.destination)
      tone.start(start)
      tone.stop(start + 0.25)
    }
    play(context.currentTime)
    if (phase === "done") play(context.currentTime + 0.32)
  }
  useEffect(
    () => () => {
      pending.current = null
      void audio.current?.close()
    },
    []
  )
  return { prepare, cue, blocked }
}
