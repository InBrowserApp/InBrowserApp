const letters = "CDEFGAB"
const natural = [0, 2, 4, 5, 7, 9, 11]
export const tuning = [64, 59, 55, 50, 45, 40] // string 1 (high E) first
export const patterns = {
  major: ["1", "2", "3", "4", "5", "6", "7"],
  minor: ["1", "2", "♭3", "4", "5", "♭6", "♭7"],
  majorPentatonic: ["1", "2", "3", "5", "6"],
  minorPentatonic: ["1", "♭3", "4", "5", "♭7"],
  blues: ["1", "♭3", "4", "♭5", "5", "♭7"],
}
export type Scale = keyof typeof patterns

// Choose tonic spellings that avoid double accidentals, including the blues ♭5.
export function tonics(scale: Scale) {
  return scale === "major" || scale === "majorPentatonic"
    ? ["C", "D♭", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"]
    : ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "B♭", "B"]
}

export function scaleNotes(root: number, scale: Scale) {
  const first = letters.indexOf(tonics(scale)[root]![0]!)
  return patterns[scale].map((degree) => {
    const index = Number(degree.at(-1)) - 1
    const pitch = (root + natural[index]! - Number(degree.startsWith("♭"))) % 12
    const letter = (first + index) % 7
    const offset = (pitch - natural[letter]! + 12) % 12
    const name =
      letters[letter]! + (offset === 0 ? "" : offset === 1 ? "♯" : "♭")
    return { degree, name, pitch }
  })
}

export function positions(notes: ReturnType<typeof scaleNotes>) {
  return tuning.flatMap((open, row) =>
    Array.from({ length: 13 }, (_, fret) => {
      const midi = open + fret
      const note = notes.find((n) => n.pitch === midi % 12)
      return { string: row + 1, fret, midi, note }
    })
  )
}

type Position = ReturnType<typeof positions>[number]
export function neighbor(
  cells: Position[],
  current: Position,
  dx: number,
  dy: number
) {
  if (dx) {
    for (let fret = current.fret + dx; fret >= 0 && fret <= 12; fret += dx) {
      const cell = cells.find(
        (c) => c.string === current.string && c.fret === fret
      )
      if (cell?.note) return cell
    }
    return
  }
  let nearest: Position | undefined
  for (const cell of cells) {
    if (
      cell.string === current.string + dy &&
      cell.note &&
      (!nearest ||
        Math.abs(cell.fret - current.fret) <
          Math.abs(nearest.fret - current.fret))
    )
      nearest = cell
  }
  return nearest
}

export function playNote(context: BaseAudioContext, midi: number) {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const now = context.currentTime
  oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12)
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.14, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8)
  oscillator.connect(gain).connect(context.destination)
  oscillator.start(now)
  oscillator.stop(now + 0.8)
  return oscillator
}
