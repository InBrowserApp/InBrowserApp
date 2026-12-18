type Entry = { letters: string[]; clue: string }
const rtl = /^[\p{Script=Hebrew}\p{Script=Arabic}]/u

export function read(text: string, lang: string) {
  if (text.length > 2000) return { error: "long" } as const
  const entries: Entry[] = []
  const segmenter = new Intl.Segmenter(lang)
  for (const [i, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    if (entries.length === 8) return { error: "many" } as const
    const separator = line.search(/[|\t]/)
    if (separator < 0) return { error: "invalid", line: i + 1 } as const
    const raw = line.slice(0, separator)
    const clue = line.slice(separator + 1).trim()
    const word = raw.replace(/\s+/gu, "").toLocaleUpperCase(lang).normalize()
    const letters = Array.from(segmenter.segment(word), (s) => s.segment)
    if (
      !clue ||
      Array.from(clue).length > 40 ||
      letters.length < 2 ||
      letters.length > 12 ||
      letters.some((c) => c.length > 8 || !/^\p{L}[\p{L}\p{M}]*$/u.test(c))
    )
      return { error: "invalid", line: i + 1 } as const
    if (entries.some((e) => e.letters.join("") === word))
      return { error: "duplicate", line: i + 1 } as const
    entries.push({ letters, clue })
  }
  if (entries.length < 2) return {}
  const reverse = rtl.test(entries[0]!.letters[0]!)
  if (entries.some((e) => e.letters.some((c) => rtl.test(c) !== reverse)))
    return { error: "direction" } as const
  const grid = layout(entries)
  return grid ? { grid, reverse } : ({ error: "fit" } as const)
}

// Coordinates have a margin for trial placements on either end of a word.
const stride = 64
const origin = 32 * stride + 32
type Placement = Entry & { start: number; step: number }
type Board = {
  cells: Map<number, string>
  placed: Placement[]
  left: number
  right: number
  top: number
  bottom: number
}
function place(board: Board, p: Placement) {
  const { start, step, letters } = p
  const end = start + step * (letters.length - 1)
  const left = Math.min(board.left, start % stride)
  const right = Math.max(board.right, end % stride)
  const top = Math.min(board.top, Math.floor(start / stride))
  const bottom = Math.max(board.bottom, Math.floor(end / stride))
  const { cells } = board
  if (
    right - left >= 15 ||
    bottom - top >= 15 ||
    cells.has(start - step) ||
    cells.has(end + step)
  )
    return
  const side = step === 1 ? stride : 1
  for (const [i, letter] of letters.entries()) {
    const k = start + i * step
    if (cells.has(k)) {
      // An intersection must cross a perpendicular word, not overlap a run.
      if (cells.get(k) !== letter || cells.has(k - step) || cells.has(k + step))
        return
    } else if (cells.has(k - side) || cells.has(k + side)) return
  }
  const next = new Map(cells)
  letters.forEach((c, i) => next.set(start + i * step, c))
  return { cells: next, placed: [...board.placed, p], left, right, top, bottom }
}
function layout(entries: Entry[]) {
  const sorted = [...entries].sort(
    (a, b) => b.letters.length - a.letters.length
  )
  const first = sorted[0]!
  const initial = place(
    { cells: new Map(), placed: [], left: 32, right: 32, top: 32, bottom: 32 },
    { ...first, start: origin, step: 1 }
  )!
  // Bound the search on repetitive or disconnected input.
  let remaining = 160
  function search(board: Board, unused: Entry[]): Board | undefined {
    if (!unused.length) return board
    if (--remaining < 0) return
    const options: { board: Board; entry: Entry; score: number }[] = []
    for (const entry of unused) {
      const seen = new Set<number>()
      for (const word of board.placed) {
        const step = word.step === 1 ? stride : 1
        for (const [i, letter] of word.letters.entries()) {
          for (const [j, c] of entry.letters.entries()) {
            if (letter !== c) continue
            const start = word.start + i * word.step - j * step
            const id = start * 2 + Number(step === 1)
            if (seen.has(id)) continue
            seen.add(id)
            const next = place(board, { ...entry, start, step })
            if (next) {
              const area =
                (next.right - next.left + 1) * (next.bottom - next.top + 1)
              options.push({
                board: next,
                entry,
                score: area - 4 * entry.letters.length,
              })
            }
          }
        }
      }
    }
    options.sort((a, b) => a.score - b.score)
    for (const option of options) {
      const result = search(
        option.board,
        unused.filter((e) => e !== option.entry)
      )
      if (result) return result
      if (remaining < 0) break
    }
    return undefined
  }
  const board = search(initial, sorted.slice(1))
  if (!board) return
  const starts = [...new Set(board.placed.map((p) => p.start))].sort(
    (a, b) => a - b
  )
  const width = board.right - board.left + 1
  const height = board.bottom - board.top + 1
  const cells = Array.from({ length: width * height }, (_, i) => {
    const k =
      (board.top + Math.floor(i / width)) * stride + board.left + (i % width)
    return { letter: board.cells.get(k), number: starts.indexOf(k) + 1 }
  })
  const clues = board.placed
    .map((p) => ({
      number: starts.indexOf(p.start) + 1,
      clue: p.clue,
      down: p.step === stride,
    }))
    .sort((a, b) => a.number - b.number)
  return { width, height, cells, clues }
}
export type Grid = NonNullable<ReturnType<typeof layout>>
