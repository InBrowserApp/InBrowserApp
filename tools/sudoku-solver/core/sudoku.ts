export const empty = "0".repeat(81)
export const example =
  "530070000600195000098000060800060003400803001700020006060000280000419005000080079"
const digits = "０１２３４５６７８９٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"
export function normalize(text: string) {
  return text
    .replace(/\s/g, "")
    .replaceAll(".", "0")
    .replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (d) => String(digits.indexOf(d) % 10))
}

// Each cell belongs to three of the 27 units. Keep each unit's used digits as a bit mask.
const cells = Array.from({ length: 81 }, (_, i) => {
  const row = Math.floor(i / 9),
    col = i % 9
  return [
    row,
    9 + col,
    18 + Math.floor(row / 3) * 3 + Math.floor(col / 3),
  ] as const
})

export function conflicts(grid: string) {
  const first = new Map<number, number>()
  const bad = new Set<number>()
  cells.forEach((units, i) => {
    const digit = Number(grid[i])
    if (!digit) return
    for (const unit of units) {
      const key = unit * 10 + digit
      const prior = first.get(key)
      if (prior === undefined) first.set(key, i)
      else bad.add(prior).add(i)
    }
  })
  return bad
}

export function solve(grid: string, budget = 50000) {
  if (conflicts(grid).size) return "duplicate"
  const board = Array.from(grid, Number)
  const used = new Int32Array(27)
  function toggle(i: number, bit: number) {
    for (const unit of cells[i]!) used[unit] = used[unit]! ^ bit
  }
  board.forEach((digit, i) => {
    if (digit) toggle(i, 1 << digit)
  })
  let first = ""
  let count = 0
  function search() {
    if (--budget < 0) return
    let best = -1,
      choices = 0,
      fewest = 10
    for (let i = 0; i < 81; i++) {
      if (board[i]) continue
      const [row, column, box] = cells[i]!
      const mask = 0x3fe & ~(used[row]! | used[column]! | used[box]!)
      if (!mask) return
      let size = 0
      for (let bits = mask; bits; bits &= bits - 1) size++
      if (size < fewest) {
        best = i
        choices = mask
        fewest = size
      }
    }
    if (best < 0) {
      if (!count) first = board.join("")
      count++
      return
    }
    while (choices && count < 2 && budget >= 0) {
      const bit = choices & -choices
      choices ^= bit
      board[best] = Math.log2(bit)
      toggle(best, bit)
      search()
      toggle(best, bit)
      board[best] = 0
    }
  }
  search()
  if (budget < 0) return "limit"
  if (!count) return "none"
  return count === 2 ? "multiple" : { solution: first }
}
