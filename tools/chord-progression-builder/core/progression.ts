import { writeMidi, type MidiEvent } from "midi-file"

export type Mode = "major" | "minor"
export type Progression = {
  root: number
  mode: Mode
  degrees: number[]
  tempo: number
  beats: number
  loop: boolean
}

export const minTempo = 30
export const maxTempo = 300
export const beatOptions = [1, 2, 4]
export const keyNames: Record<Mode, string[]> = {
  major: ["C", "D♭", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"],
  minor: ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "G♯", "A", "B♭", "B"],
}

export const example: Progression = {
  root: 0,
  mode: "major",
  degrees: [0, 4, 5, 3],
  tempo: 96,
  beats: 2,
  loop: true,
}

const scales: Record<Mode, number[]> = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
}
const roman = ["I", "II", "III", "IV", "V", "VI", "VII"]
const letters = ["C", "D", "E", "F", "G", "A", "B"]
const naturalPitches = scales.major

export function chordsFor(root: number, mode: Mode) {
  const scale = scales[mode]
  const startingLetter = letters.indexOf(keyNames[mode][root]![0]!)
  return scale.map((offset, degree) => {
    const bass = 48 + root + offset
    const pitch = bass % 12
    const letter = (startingLetter + degree) % letters.length
    const accidental = ((pitch - naturalPitches[letter]! + 18) % 12) - 6
    const name =
      letters[letter]! +
      (accidental > 0 ? "♯".repeat(accidental) : "♭".repeat(-accidental))
    const third = (scale[(degree + 2) % 7]! - offset + 12) % 12
    const fifth = (scale[(degree + 4) % 7]! - offset + 12) % 12
    const suffix = fifth === 6 ? "dim" : third === 3 ? "m" : ""
    const numeral = third === 3 ? roman[degree]!.toLowerCase() : roman[degree]!
    return {
      name: name + suffix,
      degree: numeral + (fifth === 6 ? "°" : ""),
      pitches: [bass, bass + third, bass + fifth],
    }
  })
}

export function moveChord(sequence: number[], from: number, to: number) {
  const next = sequence.slice()
  const [chord] = next.splice(from, 1)
  next.splice(to, 0, chord!)
  return next
}

export function restoreProgression(raw: string): Progression | undefined {
  try {
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== "object") return undefined
    const { root, mode, degrees, tempo, beats, loop } =
      value as Partial<Progression>
    if (
      typeof root !== "number" ||
      !Number.isInteger(root) ||
      root < 0 ||
      root > 11 ||
      (mode !== "major" && mode !== "minor") ||
      !Array.isArray(degrees) ||
      !degrees.every(
        (degree: unknown) =>
          typeof degree === "number" &&
          Number.isInteger(degree) &&
          degree >= 0 &&
          degree < 7
      ) ||
      typeof tempo !== "number" ||
      !Number.isInteger(tempo) ||
      tempo < minTempo ||
      tempo > maxTempo ||
      !beatOptions.some((option) => option === beats) ||
      typeof loop !== "boolean"
    )
      return undefined
    return { root, mode, degrees, tempo, beats: beats!, loop }
  } catch {
    return undefined
  }
}

export function progressionMidi(progression: Progression) {
  const ticksPerBeat = 480
  const palette = chordsFor(progression.root, progression.mode)
  const track: MidiEvent[] = [
    {
      type: "setTempo",
      deltaTime: 0,
      microsecondsPerBeat: Math.round(60_000_000 / progression.tempo),
      meta: true,
    },
  ]
  for (const degree of progression.degrees) {
    const pitches = palette[degree]!.pitches
    for (const noteNumber of pitches) {
      track.push({
        type: "noteOn",
        deltaTime: 0,
        channel: 0,
        noteNumber,
        velocity: 75,
      })
    }
    for (const [index, noteNumber] of pitches.entries()) {
      track.push({
        type: "noteOff",
        deltaTime: index === 0 ? progression.beats * ticksPerBeat : 0,
        channel: 0,
        noteNumber,
        velocity: 0,
      })
    }
  }
  track.push({ type: "endOfTrack", deltaTime: 0, meta: true })
  return new Uint8Array(
    writeMidi({
      header: { format: 0, ticksPerBeat, numTracks: 1 },
      tracks: [track],
    })
  )
}
