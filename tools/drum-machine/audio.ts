import {
  drums,
  drumsAt,
  stepCount,
  stepInterval,
  type Drum,
  type Pattern,
} from "./core/pattern"
import { drumSamples } from "./core/sounds"

type Settings = { pattern: Pattern; tempo: number }
type Position = { time: number; step: number }

export function createDrumAudio() {
  const context = new AudioContext()
  const output = context.createDynamicsCompressor()
  output.threshold.value = -7
  output.knee.value = 6
  output.ratio.value = 10
  output.attack.value = 0.002
  output.release.value = 0.12
  const master = context.createGain()
  master.gain.value = 0.8
  output.connect(master)
  master.connect(context.destination)

  const buffers = new Map(
    drums.map((drum) => {
      const sample = drumSamples(drum, context.sampleRate)
      const buffer = context.createBuffer(1, sample.length, context.sampleRate)
      buffer.copyToChannel(sample, 0)
      return [drum, buffer]
    })
  )

  function hit(drum: Drum, time: number, bus: AudioNode) {
    const source = context.createBufferSource()
    source.buffer = buffers.get(drum)!
    source.connect(bus)
    source.onended = () => source.disconnect()
    source.start(time)
  }

  function loop(settings: () => Settings, showStep: (step: number) => void) {
    const bus = context.createGain()
    bus.connect(output)
    const upcoming: Position[] = []
    let nextTime = context.currentTime + 0.025
    let nextStep = 0
    let shownStep = -1
    let frameId = 0

    function schedule() {
      const now = context.currentTime
      const { pattern, tempo } = settings()
      const interval = stepInterval(tempo)
      if (nextTime < now) {
        // Skip elapsed steps after browser timer throttling instead of firing a burst.
        const missed = Math.ceil((now - nextTime) / interval)
        nextTime += missed * interval
        nextStep = (nextStep + missed) % stepCount
      }
      while (nextTime < now + 0.1) {
        upcoming.push({ time: nextTime, step: nextStep })
        for (const drum of drumsAt(pattern, nextStep)) hit(drum, nextTime, bus)
        nextTime += interval
        nextStep = (nextStep + 1) % stepCount
      }
      while (upcoming.length > 1 && upcoming[1]!.time <= now) upcoming.shift()
    }

    function draw() {
      const now = context.currentTime
      let current: Position | undefined
      while (upcoming[0] && upcoming[0].time <= now) current = upcoming.shift()
      if (current && current.step !== shownStep) {
        shownStep = current.step
        showStep(current.step)
      }
      frameId = requestAnimationFrame(draw)
    }

    schedule()
    const timer = window.setInterval(schedule, 25)
    frameId = requestAnimationFrame(draw)
    return () => {
      window.clearInterval(timer)
      cancelAnimationFrame(frameId)
      bus.disconnect()
    }
  }

  return {
    resume: () =>
      context.state === "running" ? Promise.resolve() : context.resume(),
    audition: (drum: Drum) => hit(drum, context.currentTime, output),
    loop,
    close() {
      void context.close().catch(() => {})
    },
  }
}
