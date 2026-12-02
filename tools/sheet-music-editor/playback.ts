import { lengths, type Score } from "./core/score"

export async function playScore(
  context: AudioContext,
  score: Score,
  signal: AbortSignal,
  highlight: (index: number) => void,
  ended: () => void
) {
  await context.resume()
  if (signal.aborted) return
  const unit = 15 / score.tempo
  let time = context.currentTime + 0.05
  const starts = score.notes.map(({ pitch, length }) => {
    const when = time
    time += lengths[length] * unit
    if (pitch !== null) {
      const tone = context.createOscillator()
      const volume = context.createGain()
      tone.type = "triangle"
      tone.frequency.value = 440 * 2 ** ((pitch - 69) / 12)
      const release = time - Math.min(0.02, unit / 4)
      volume.gain.setValueAtTime(0, when)
      volume.gain.linearRampToValueAtTime(0.2, when + 0.008)
      volume.gain.exponentialRampToValueAtTime(0.001, release)
      tone.connect(volume).connect(context.destination)
      tone.start(when)
      tone.stop(release)
    }
    return when
  })
  let frame = 0
  let index = -1
  function draw() {
    const now = context.currentTime
    if (now >= time) {
      ended()
      return
    }
    let next = index
    while (next + 1 < starts.length && now >= starts[next + 1]!) next++
    if (next !== index) {
      index = next
      highlight(index)
    }
    frame = requestAnimationFrame(draw)
  }
  signal.addEventListener("abort", () => cancelAnimationFrame(frame), {
    once: true,
  })
  draw()
}
