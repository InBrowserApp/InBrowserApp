import { useEffect, useRef, useState } from "react"

export function useTone() {
  const audio = useRef<AudioContext | null>(null)
  const source = useRef<AudioBufferSourceNode | null>(null)
  const [blocked, setBlocked] = useState(false)
  function silence() {
    source.current?.stop()
    source.current = null
  }
  useEffect(
    () => () => {
      silence()
      void audio.current?.close()
    },
    []
  )
  function play(duration: number) {
    silence()
    try {
      const ctx = (audio.current ??= new AudioContext())
      const check = () => setBlocked(ctx.state !== "running")
      ctx.onstatechange = check
      check()
      void ctx.resume().catch(() => setBlocked(true))
      if (!duration) return
      // Two short beeps with soft edges, repeated by Web Audio independently of UI timers.
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
      const samples = buffer.getChannelData(0)
      for (let i = 0; i < ctx.sampleRate * 0.6; i++) {
        const t = (i / ctx.sampleRate) % 0.3
        const envelope = Math.max(0, Math.min(1, t * 100, (0.21 - t) * 50))
        samples[i] = 0.2 * envelope * Math.sin(2 * Math.PI * 880 * t)
      }
      const node = ctx.createBufferSource()
      node.buffer = buffer
      node.loop = true
      node.connect(ctx.destination)
      node.start()
      node.stop(ctx.currentTime + duration)
      source.current = node
    } catch {
      setBlocked(true)
    }
  }
  return { play, silence, blocked }
}
