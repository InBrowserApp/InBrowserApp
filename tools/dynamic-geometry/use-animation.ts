import { useEffect, useState } from "react"

type Motion = {
  id: number
  domain: [number, number]
  start: number
  loop: boolean
  speed: number
}

export function useAnimation() {
  const [motion, setMotion] = useState<Motion>()
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    if (!motion) return
    let id = 0
    let started: number | undefined
    function frame(now: number) {
      started ??= now
      setPhase((now - started) / 5000)
      id = requestAnimationFrame(frame)
    }
    id = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(id)
  }, [motion])

  function start(next: Motion) {
    setPhase(0)
    setMotion(next)
  }

  const parameter = motion && animatedParameter(motion, phase)
  return { motion, parameter, start, stop: () => setMotion(undefined) }
}

function animatedParameter(
  { domain, start, loop, speed }: Motion,
  phase: number
) {
  const [min, max] = domain
  const fromStart = (start - min) / (max - min)
  const fraction = loop
    ? ((fromStart % 1) + 1) % 1
    : Math.max(0, Math.min(1, fromStart))
  const time = fraction + phase * speed
  const position = loop ? time % 1 : 1 - Math.abs((time % 2) - 1)
  return min + (max - min) * position
}
