export const roots = [
  "C",
  "C♯",
  "D♭",
  "D",
  "D♯",
  "E♭",
  "E",
  "F",
  "F♯",
  "G♭",
  "G",
  "G♯",
  "A♭",
  "A",
  "A♯",
  "B♭",
  "B",
]
export const types = [
  "major",
  "minor",
  "dim",
  "aug",
  "sus2",
  "sus4",
  "7",
  "maj7",
  "m7",
  "dim7",
] as const
export type Quality = (typeof types)[number]
const steps: Record<Quality, number[]> = {
  major: [0, 4, 7],
  minor: [0, 3, 7],
  dim: [0, 3, 6],
  aug: [0, 4, 8],
  sus2: [0, 2, 7],
  sus4: [0, 5, 7],
  "7": [0, 4, 7, 10],
  maj7: [0, 4, 7, 11],
  m7: [0, 3, 7, 10],
  dim7: [0, 3, 6, 9],
}
const letters = "CDEFGAB"
export const white = [0, 2, 4, 5, 7, 9, 11]
function natural(index: number) {
  return white[index % 7]! + 12 * Math.floor(index / 7)
}
export function chord(root: string, quality: Quality, inversion: number) {
  const letter = letters.indexOf(root[0]!)
  const tonic =
    natural(letter) + (root[1] === "♯" ? 1 : root[1] === "♭" ? -1 : 0)
  const offsets = steps[quality]
  const notes = offsets.map((step, i) => {
    const second = quality === "sus2" ? 1 : quality === "sus4" ? 3 : 2
    const index = letter + (i === 1 ? second : 2 * i)
    const pitch = tonic + step
    const delta = pitch - natural(index)
    const name =
      letters[index % 7]! + (delta < 0 ? "♭" : "♯").repeat(Math.abs(delta))
    return { name, pitch }
  })
  // Place the bass in the octave beginning at middle C, with the other notes above it.
  const bass = notes[inversion]!
  const low = 60 + (bass.pitch % 12)
  const ordered = notes.map((_, i) => {
    const { name, pitch } = notes[(i + inversion) % notes.length]!
    return { name, midi: low + ((pitch - bass.pitch + 12) % 12) }
  })
  const suffix = quality === "major" ? "" : quality === "minor" ? "m" : quality
  return {
    symbol: root + suffix + (inversion ? "/" + bass.name : ""),
    notes: ordered,
  }
}

export type Mode = "chord" | "arpeggio"
export function playNotes(
  audio: AudioContext,
  notes: { midi: number }[],
  mode: Mode,
  done: () => void
) {
  const start = audio.currentTime + 0.04
  const separate = mode === "arpeggio"
  notes.forEach(({ midi }, i) => {
    const tone = audio.createOscillator()
    const gain = audio.createGain()
    const at = start + (separate ? i * 0.42 : 0)
    const end = at + (separate ? 0.4 : 1.4)
    tone.frequency.value = 440 * 2 ** ((midi - 69) / 12)
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(0.12, at + 0.015)
    gain.gain.linearRampToValueAtTime(0, end)
    tone.connect(gain).connect(audio.destination)
    if (i === notes.length - 1) tone.onended = done
    tone.start(at)
    tone.stop(end)
  })
}
