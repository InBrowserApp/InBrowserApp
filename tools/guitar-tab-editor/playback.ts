import { tunings, type Tab } from "./core/tab"

export async function playTab(
  context: AudioContext,
  tab: Tab,
  signal: AbortSignal,
  highlight: (step: number | null) => void,
  ended: () => void
) {
  await context.resume()
  if (signal.aborted) return

  const secondsPerStep = 30 / tab.tempo
  const steps = tab.bars.flat()
  const pitches = tunings[tab.tuning].midi
  const start = context.currentTime + 0.055
  const voice = context.createPeriodicWave(
    new Float32Array(5),
    Float32Array.of(0, 1, 0.43, 0.19, 0.08)
  )
  let audioEnd = start + steps.length * secondsPerStep
  let scheduled = 0
  let lastStep = -1
  let timer = 0
  let frame = 0

  function cancel() {
    window.clearInterval(timer)
    cancelAnimationFrame(frame)
    signal.removeEventListener("abort", cancel)
  }

  function schedule() {
    const now = context.currentTime
    if (now >= audioEnd) {
      cancel()
      ended()
      return
    }

    // Timer throttling can leave a gap. Resume at the next onset in time.
    scheduled = Math.max(scheduled, Math.ceil((now - start) / secondsPerStep))
    while (
      scheduled < steps.length &&
      start + scheduled * secondsPerStep < now + 0.2
    ) {
      const when = start + scheduled * secondsPerStep
      for (const [string, fret] of steps[scheduled]!.entries()) {
        if (fret === null) continue
        const tone = context.createOscillator()
        const envelope = context.createGain()
        const reattacks = steps[scheduled + 1]?.[string] != null
        const release =
          when + Math.min(0.6, secondsPerStep * (reattacks ? 1 : 1.85))
        audioEnd = Math.max(audioEnd, release)
        tone.setPeriodicWave(voice)
        tone.frequency.value = 440 * 2 ** ((pitches[string]! + fret - 69) / 12)
        envelope.gain.setValueAtTime(0, when)
        envelope.gain.linearRampToValueAtTime(0.11, when + 0.007)
        envelope.gain.exponentialRampToValueAtTime(0.001, release)
        tone.connect(envelope).connect(context.destination)
        tone.onended = () => {
          tone.disconnect()
          envelope.disconnect()
        }
        tone.start(when)
        tone.stop(release)
      }
      scheduled++
    }
  }

  function draw() {
    const step = Math.min(
      steps.length - 1,
      Math.floor((context.currentTime - start) / secondsPerStep)
    )
    if (step >= 0 && step !== lastStep) {
      lastStep = step
      highlight(step)
    }
    frame = requestAnimationFrame(draw)
  }

  schedule()
  timer = window.setInterval(schedule, 25)
  frame = requestAnimationFrame(draw)
  signal.addEventListener("abort", cancel, { once: true })
}
