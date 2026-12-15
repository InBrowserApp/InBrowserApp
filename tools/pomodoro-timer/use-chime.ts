import { useEffect, useEffectEvent, useRef, useState } from "react"

export function useChime(
  enabled: boolean,
  running: boolean,
  finished: boolean
) {
  const audio = useRef<AudioContext | null>(null)
  const [unavailable, setUnavailable] = useState(false)

  // Use a start or sound-toggle gesture when possible. On a reload the
  // browser can leave resume() pending until the tab gets another gesture.
  async function prepare() {
    try {
      const context = (audio.current ??= new AudioContext())
      if (context.state === "suspended") setUnavailable(true)
      await context.resume()
      setUnavailable(false)
    } catch {
      setUnavailable(true)
    }
  }

  useEffect(() => {
    if (enabled && running && !audio.current) void prepare()
  }, [enabled, running])

  const ring = useEffectEvent(() => {
    const context = audio.current
    if (!enabled || !context) return
    if (context.state !== "running") {
      setUnavailable(true)
      return
    }

    const now = context.currentTime
    const tone = context.createOscillator()
    const gain = context.createGain()
    tone.frequency.value = 660
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(0.18, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8)
    tone.connect(gain)
    gain.connect(context.destination)
    tone.start(now)
    tone.stop(now + 0.8)
  })

  useEffect(() => {
    if (finished) ring()
  }, [finished])

  useEffect(
    () => () => {
      void audio.current?.close()
    },
    []
  )

  return { prepare, unavailable }
}
