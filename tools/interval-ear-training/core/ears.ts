export const intervals = [
  "minorSecond",
  "majorSecond",
  "minorThird",
  "majorThird",
  "fourth",
  "tritone",
  "fifth",
  "minorSixth",
  "majorSixth",
  "minorSeventh",
  "majorSeventh",
  "octave",
] as const
export type Interval = (typeof intervals)[number]
export const basic: Interval[] = ["minorThird", "majorThird", "fifth", "octave"]
export const modes = ["up", "down", "together"] as const
export type Mode = (typeof modes)[number]
export const steps = (name: Interval) => intervals.indexOf(name) + 1
export type Pair = { root: number; interval: Interval }
export function draw(choices: readonly Interval[], previous?: Pair): Pair {
  const interval = choices[Math.floor(Math.random() * choices.length)]!
  // Pick a different reference pitch without restricting the next answer.
  const notes = Array.from({ length: 13 }, (_, i) => 60 + i).filter(
    (n) => n !== previous?.root
  )
  return { root: notes[Math.floor(Math.random() * notes.length)]!, interval }
}

export function playPair(
  audio: AudioContext,
  pair: Pair,
  mode: Mode,
  done: () => void
) {
  const start = audio.currentTime + 0.04
  const distance = steps(pair.interval) * (mode === "down" ? -1 : 1)
  const together = mode === "together"
  function tone(midi: number, at: number) {
    const oscillator = audio.createOscillator()
    const gain = audio.createGain()
    const end = at + (together ? 1.2 : 0.65)
    oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12)
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(together ? 0.075 : 0.12, at + 0.025)
    gain.gain.linearRampToValueAtTime(0.065, end - 0.1)
    gain.gain.linearRampToValueAtTime(0, end)
    oscillator.connect(gain).connect(audio.destination)
    oscillator.start(at)
    oscillator.stop(end)
    return oscillator
  }
  tone(pair.root, start)
  tone(pair.root + distance, start + (together ? 0 : 0.75)).onended = done
}
