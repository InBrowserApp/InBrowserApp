const letters = [
  "A",
  "W",
  "S",
  "E",
  "D",
  "F",
  "T",
  "G",
  "Y",
  "H",
  "U",
  "J",
  "K",
]
const pitches = [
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

export function letterOffset(key: string) {
  return letters.indexOf(key.toUpperCase())
}

export function pianoKeys(octave: number) {
  const root = (octave + 1) * 12
  let white = 0
  return letters.map((letter, offset) => {
    const name = pitches[offset % 12]!
    const black = name.endsWith("♯")
    const position = white
    if (!black) white++
    return {
      note: root + offset,
      name: `${name}${octave + Math.floor(offset / 12)}`,
      black,
      position,
      letter,
    }
  })
}
