const order = "FCGDAEB"
const letters = "CDEFGAB"
const qualities = ["", "m", "m", "", "", "m", "°"]
export const modes = ["major", "minor"] as const
export type Mode = (typeof modes)[number]

export function signature(fifths: number) {
  const sharp = fifths > 0
  const sign = sharp ? "♯" : "♭"
  const altered = [...order]
  if (!sharp) altered.reverse()
  const marks = altered.slice(0, Math.abs(fifths))
  const start = (4 * fifths + 28) % 7
  const notes = Array.from({ length: 7 }, (_, i) => {
    const letter = letters[(start + i) % 7]!
    return marks.includes(letter) ? letter + sign : letter
  })
  const chords = notes.map((note, i) => note + qualities[i])
  // The relative minor starts on degree six of the same major scale.
  const relative = (values: string[]) => [
    ...values.slice(5),
    ...values.slice(0, 5),
  ]
  return {
    fifths,
    symbol: fifths ? Math.abs(fifths) + sign : "0",
    accidentals: marks.map((letter) => letter + sign),
    pair: notes[0] + " / " + chords[5],
    major: { notes, chords },
    minor: { notes: relative(notes), chords: relative(chords) },
  }
}
export const keys = Array.from({ length: 15 }, (_, i) => signature(i - 7))
export function circle(selected: number) {
  // Retain the selected enharmonic spelling on the 12-position wheel.
  const low = selected === 7 ? -4 : Math.min(-5, selected)
  return Array.from(
    { length: 12 },
    (_, i) => keys[(i > low + 11 ? i - 12 : i) + 7]!
  )
}

export function playScale(
  audio: AudioContext,
  fifths: number,
  mode: Mode,
  done: () => void
) {
  const minor = mode === "minor"
  const tonic = 60 + ((7 * fifths + 120 + (minor ? 9 : 0)) % 12)
  const steps = minor ? [0, 2, 3, 5, 7, 8, 10, 12] : [0, 2, 4, 5, 7, 9, 11, 12]
  const start = audio.currentTime + 0.04
  steps.forEach((step, i) => {
    const tone = audio.createOscillator()
    const gain = audio.createGain()
    const at = start + i * 0.33
    tone.frequency.value = 440 * 2 ** ((tonic + step - 69) / 12)
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(0.12, at + 0.02)
    gain.gain.linearRampToValueAtTime(0, at + 0.32)
    tone.connect(gain).connect(audio.destination)
    if (i === 7) tone.onended = done
    tone.start(at)
    tone.stop(at + 0.32)
  })
}
