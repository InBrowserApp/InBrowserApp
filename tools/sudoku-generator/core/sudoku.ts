const indices = Array.from({ length: 81 }, (_, i) => i)
const row = (i: number) => Math.floor(i / 9)
const column = (i: number) => i % 9
const box = (i: number) => Math.floor(i / 27) * 3 + Math.floor(column(i) / 3)
const peers = indices.map((i) =>
  indices.filter(
    (j) => row(i) === row(j) || column(i) === column(j) || box(i) === box(j)
  )
)
const solution = indices.map(
  (i) => ((row(i) * 3 + Math.floor(i / 27) + column(i)) % 9) + 1
)

function shuffle(values: number[]) {
  const a = [...values]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j]!, a[i]!]
  }
  return a
}

// Every forced digit agrees with the full grid. Completing it this way proves uniqueness.
function forced(blanks: number[]) {
  const board = solution.slice()
  for (const i of blanks) board[i] = 0
  let left = blanks.length
  while (left) {
    const before = left
    for (const i of blanks) {
      if (board[i]) continue
      let mask = 0x3fe
      for (const j of peers[i]!) mask &= ~(1 << board[j]!)
      if (!(mask & (mask - 1))) {
        board[i] = solution[i]!
        left--
      }
    }
    if (left === before) return false
  }
  return true
}

function remove(order: number[]) {
  const blanks: number[] = []
  for (const i of order) {
    blanks.push(i)
    if (!forced(blanks)) blanks.pop()
    if (blanks.length === 49) return blanks
  }
  return blanks
}

// Shuffling bands and rows within each band preserves 3×3 boxes. Likewise for columns.
function axis() {
  const groups = [0, 1, 2]
  return shuffle(groups).flatMap((group) =>
    shuffle(groups).map((offset) => 3 * group + offset)
  )
}

const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9]
export function worksheet() {
  // A different top-left digit keeps the four puzzles distinct.
  return shuffle(digits)
    .slice(0, 4)
    .map((first) => generate(first, shuffle(indices)))
}

export function generate(first: number, candidates: number[]) {
  const rows = axis(),
    cols = axis()
  const positions = rows.flatMap((r) => cols.map((c) => r * 9 + c))
  const names = shuffle(digits)
  const start = solution[positions[0]!]! - 1
  const swap = names.indexOf(first)
  names[swap] = names[start]!
  names[start] = first
  const answer = positions.map((i) => names[solution[i]! - 1]).join("")
  const random = remove(candidates)
  // If a removal order gets stuck, row-major removal on the base grid reaches 49.
  const order = random.length === 49 ? random : remove(indices)
  return { answer, blanks: order.map((i) => positions.indexOf(i)) }
}

export function puzzle(
  { answer, blanks }: ReturnType<typeof generate>,
  clues: number
) {
  const grid = answer.split("")
  for (const i of blanks.slice(0, 81 - clues)) grid[i] = "0"
  return grid.join("")
}
