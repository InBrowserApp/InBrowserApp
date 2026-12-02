import { chordsFor, type Progression } from "./core/progression"

export async function playProgression(
  context: AudioContext,
  progression: Progression,
  signal: AbortSignal,
  active: (index: number) => void,
  done: () => void
) {
  await context.resume()
  if (signal.aborted) return

  const seconds = (60 / progression.tempo) * progression.beats
  const palette = chordsFor(progression.root, progression.mode)
  const notes = progression.degrees.map((degree) => palette[degree]!.pitches)
  const start = context.currentTime + 0.055
  const end = progression.loop ? Infinity : start + notes.length * seconds
  let next = 0
  let selected = -1
  let timer = 0
  let frame = 0

  function cancel() {
    clearInterval(timer)
    cancelAnimationFrame(frame)
    signal.removeEventListener("abort", cancel)
  }

  function schedule() {
    const now = context.currentTime
    if (now >= end) {
      cancel()
      done()
      return
    }
    // Skip elapsed onsets if a background tab delays the timer.
    next = Math.max(next, Math.ceil((now - start) / seconds))
    while (start + next * seconds < Math.min(now + 0.2, end)) {
      const time = start + next * seconds
      for (const pitch of notes[next % notes.length]!) {
        const tone = context.createOscillator()
        const volume = context.createGain()
        tone.type = "triangle"
        tone.frequency.value = 440 * 2 ** ((pitch - 69) / 12)
        volume.gain.setValueAtTime(0, time)
        volume.gain.linearRampToValueAtTime(0.09, time + 0.012)
        volume.gain.exponentialRampToValueAtTime(0.001, time + seconds - 0.015)
        tone.connect(volume).connect(context.destination)
        tone.onended = () => {
          tone.disconnect()
          volume.disconnect()
        }
        tone.start(time)
        tone.stop(time + seconds)
      }
      next++
    }
  }

  function draw() {
    const now = context.currentTime
    if (now >= end) return
    const step = Math.floor((now - start) / seconds)
    if (step >= 0 && step !== selected) {
      selected = step
      active(step % notes.length)
    }
    frame = requestAnimationFrame(draw)
  }

  schedule()
  timer = window.setInterval(schedule, 25)
  frame = requestAnimationFrame(draw)
  signal.addEventListener("abort", cancel, { once: true })
}
