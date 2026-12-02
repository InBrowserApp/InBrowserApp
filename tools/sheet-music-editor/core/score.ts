export const lengths = {
  whole: 16,
  half: 8,
  quarter: 4,
  eighth: 2,
  sixteenth: 1,
} as const
export type Length = keyof typeof lengths
export type Clef = "treble" | "bass"
export type Note = { pitch: number | null; length: Length }
export type Score = { notes: Note[]; tempo: number; clef: Clef }

export const octaves = [3, 4, 5]
export const pitches = [
  "C",
  "C♯",
  "D",
  "D♯",
  "E",
  "F",
  "F♯",
  "G",
  "G♯",
  "A",
  "A♯",
  "B",
]
export const minTempo = 30
export const maxTempo = 300

export const exampleScore: Score = {
  tempo: 96,
  clef: "treble",
  notes: [
    { pitch: 60, length: "quarter" },
    { pitch: 62, length: "quarter" },
    { pitch: 64, length: "half" },
    { pitch: 67, length: "quarter" },
    { pitch: 64, length: "quarter" },
    { pitch: 62, length: "quarter" },
    { pitch: 60, length: "quarter" },
  ],
}

export function pitchLabel(pitch: number) {
  return `${pitches[pitch % 12]}${Math.floor(pitch / 12) - 1}`
}

export function restoreScore(raw: string): Score | undefined {
  try {
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== "object") return undefined
    const { notes, tempo, clef } = value as Partial<Score>
    if (
      (clef !== "treble" && clef !== "bass") ||
      typeof tempo !== "number" ||
      !Number.isInteger(tempo) ||
      tempo < minTempo ||
      tempo > maxTempo ||
      !Array.isArray(notes) ||
      !notes.every((note: unknown) => {
        if (!note || typeof note !== "object") return false
        const { length, pitch } = note as Partial<Note>
        return (
          typeof length === "string" &&
          Object.hasOwn(lengths, length) &&
          (pitch === null ||
            (typeof pitch === "number" &&
              Number.isInteger(pitch) &&
              pitch >= 48 &&
              pitch <= 83))
        )
      })
    )
      return undefined
    return { notes, tempo, clef }
  } catch {
    return undefined
  }
}

const measureLength = 16
const engravedLengths = [16, 12, 8, 6, 4, 3, 2, 1]

export function writeAbc(score: Score, barsPerLine = 2) {
  let source = `X:1\nT:\nM:4/4\nL:1/16\nQ:1/4=${score.tempo}\nI:propagate-accidentals octave\nK:C clef=${score.clef}\n`
  const eventOffsets = new Map<number, number>()
  if (score.notes.length === 0)
    return { source: source + "x16 |]\n", eventOffsets }

  const accidentals = new Map<string, boolean>()
  let position = 0
  let bars = 0
  for (const [index, { pitch, length }] of score.notes.entries()) {
    let remaining = lengths[length]
    while (remaining > 0) {
      const available = Math.min(remaining, measureLength - position)
      const segment = engravedLengths.find((value) => value <= available)!
      eventOffsets.set(source.length, index)
      if (pitch === null) {
        source += "z"
      } else {
        const name = pitches[pitch % 12]!
        const letter = name[0]!
        const octave = Math.floor(pitch / 12) - 1
        const abcPitch =
          octave === 3
            ? letter + ","
            : octave === 4
              ? letter
              : letter.toLowerCase()
        const sharp = name.length === 2
        // A tie carries the current pitch through the bar line. It does not
        // set the accidental for a new attack in the next bar.
        if (
          remaining === lengths[length] &&
          sharp !== (accidentals.get(abcPitch) ?? false)
        ) {
          source += sharp ? "^" : "="
          accidentals.set(abcPitch, sharp)
        }
        source += abcPitch
      }
      if (segment > 1) source += segment
      remaining -= segment
      position += segment
      if (pitch !== null && remaining > 0) source += "-"
      source += " "
      if (position === measureLength) {
        bars++
        position = 0
        accidentals.clear()
        source += bars % barsPerLine === 0 ? "|\n" : "| "
      }
    }
  }

  return {
    source: position === 0 ? source.trimEnd() + "]\n" : source + "|]\n",
    eventOffsets,
  }
}
