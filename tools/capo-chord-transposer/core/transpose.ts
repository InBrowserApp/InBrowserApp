export type Spelling = "sharps" | "flats"

const pitchClasses: Record<string, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
}
const noteNames = {
  sharps: ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"],
  flats: ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"],
}

const note = "([A-Ga-g])([#♯]{1,2}|[b♭]{1,2})?"
const chord = new RegExp(`^${note}(.*?)(?:/${note})?$`)
const quality =
  /^(?:maj|min|dim|aug|sus|add|omit|no|[mM°øΔ+\d()#♯b♭, -]|\/(?=\d))*$/
// Keep commas and spaces inside a chord such as C7(b9, #11) together.
const tokens = /[\s,，、;；|:]+|(?:[^\s,，、;；|:()]|\([^()\r\n]*\))+|[()]/g
const passthrough = /^(?:[\s,，、;；|:]+|N\.C\.|%)$/i

function transposeNote(
  letter: string,
  accidental: string = "",
  semitones: number,
  spelling: Spelling
) {
  const offset = /^[#♯]/.test(accidental)
    ? accidental.length
    : -accidental.length
  const pitch = pitchClasses[letter.toUpperCase()]! + offset + semitones
  return noteNames[spelling][((pitch % 12) + 12) % 12]!
}

export function transposeProgression(
  input: string,
  semitones: number,
  spelling: Spelling
): { output: string; invalid: string | null } {
  let invalid: string | null = null
  const output = input.replace(tokens, (token) => {
    if (passthrough.test(token)) return token

    const match = chord.exec(token)
    if (!match || !quality.test(match[3]!)) {
      invalid ??= token
      return token
    }
    if (semitones === 0) return token

    const [, root, accidental, suffix, bass, bassAccidental] = match
    const name = transposeNote(root!, accidental, semitones, spelling)
    return bass
      ? `${name}${suffix}/${transposeNote(bass, bassAccidental, semitones, spelling)}`
      : name + suffix
  })

  return { output, invalid }
}
