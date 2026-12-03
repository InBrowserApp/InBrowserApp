export type Word = {
  text: string
  left: number
  right: number
  top: number
  bottom: number
}

export type Grid = { columns: number[]; rows: number[] }

const centerX = (word: Word) => (word.left + word.right) / 2
const centerY = (word: Word) => (word.top + word.bottom) / 2
const height = (word: Word) => word.bottom - word.top

function textLines(words: Word[], slope: number) {
  const y = (word: Word) => centerY(word) - centerX(word) * slope
  const lines: Word[][] = []
  for (const word of words.slice().sort((a, b) => y(a) - y(b))) {
    const line = lines.at(-1)
    const anchor = line?.[0]
    if (
      line &&
      anchor &&
      y(word) - y(anchor) <= Math.max(height(anchor), height(word)) / 2
    ) {
      line.push(word)
    } else {
      lines.push([word])
    }
  }
  return lines.map((line) => line.sort((a, b) => a.left - b.left))
}

function columnCuts(lines: Word[][], words: Word[]) {
  const heights = words.map(height).sort((a, b) => a - b)
  const gap = heights[Math.floor(heights.length / 2)]! * 0.65
  const events = new Map<number, number>()
  function mark(position: number, change: number) {
    events.set(position, (events.get(position) ?? 0) + change)
  }
  for (const line of lines) {
    for (let index = 1; index < line.length; index++) {
      const left = line[index - 1]!.right
      const right = line[index]!.left
      if (right - left < gap) continue
      mark(left + gap / 4, 1)
      mark(right - gap / 4, -1)
    }
  }
  // A wide title or one wrapped value may cross a true gutter. Count it
  // against the gap so recurring column spacing still wins.
  for (const word of words) {
    mark(word.left, -1)
    mark(word.right, 1)
  }

  const threshold =
    lines.length === 1 ? 1 : Math.max(2, Math.ceil(lines.length / 3))
  const cuts: number[] = []
  let score = 0
  let best = threshold - 1
  let cut = 0
  const positions = [...events.keys()].sort((a, b) => a - b)
  for (const [index, position] of positions.entries()) {
    score += events.get(position)!
    const end = positions[index + 1] ?? position
    if (score >= threshold) {
      if (score > best) {
        best = score
        cut = (position + end) / 2
      }
    } else if (best >= threshold) {
      cuts.push(cut)
      best = threshold - 1
    }
  }
  return cuts
}

function cellText(
  words: Word[],
  order: ReadonlyMap<Word, number>,
  slope: number
) {
  return textLines(words, slope)
    .map((line) => {
      if (
        line.some(({ text }) =>
          /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(text)
        )
      ) {
        line.sort((a, b) => order.get(a)! - order.get(b)!)
      }
      return (
        line
          .map(({ text }) => text)
          .join(" ")
          // OCR may return each adjacent Han character as a separate word.
          .replace(/(\p{Script=Han}) (?=\p{Script=Han})/gu, "$1")
      )
    })
    .join("\n")
}

function band(cuts: number[], center: number) {
  const next = cuts.findIndex((cut) => center < cut)
  return next < 0 ? cuts.length : next
}

export function buildTable(words: Word[], grid: Grid, slope = 0) {
  if (!words.length) return []

  const ruled = grid.columns.length >= 2 && grid.rows.length >= 2
  const inGrid = ruled
    ? words.filter(
        (word) =>
          centerX(word) >= grid.columns[0]! &&
          centerX(word) <= grid.columns.at(-1)! &&
          centerY(word) >= grid.rows[0]! &&
          centerY(word) <= grid.rows.at(-1)!
      )
    : []
  const useGrid =
    inGrid.length > words.length / 2 &&
    (grid.columns.length > 2 || grid.rows.length > 2)
  const selected = useGrid ? inGrid : words
  const lines = textLines(selected, slope)
  const cuts =
    useGrid && grid.columns.length > 2
      ? grid.columns.slice(1, -1)
      : columnCuts(lines, selected)
  let groups = lines

  if (useGrid && grid.rows.length > 2) {
    const rowCuts = grid.rows.slice(1, -1)
    groups = Array.from({ length: rowCuts.length + 1 }, () => [])
    for (const word of selected)
      groups[band(rowCuts, centerY(word))]!.push(word)
  }

  const order = new Map(selected.map((word, index) => [word, index]))
  return groups.map((line) => {
    const cells = Array.from({ length: cuts.length + 1 }, () => [] as Word[])
    for (const word of line) cells[band(cuts, centerX(word))]!.push(word)
    return cells.map((cell) => cellText(cell, order, slope))
  })
}
