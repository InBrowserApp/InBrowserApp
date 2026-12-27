import { readCell, splitCells } from "@workspace/localized-number/cells"
import Decimal from "decimal.js"
import { pchisq } from "lib-r-math.js"

export const example =
  "2\t4\t4\n1\t2\t3\n3\t2\t5\n2\t3\t5\n3\t4\t5\n2\t3\t4\n2\t5\t4\n1\t3\t5\n3\t3\t4\n2\t4\t5\n1\t4\t3\n3\t4\t5"

export function analyze(text: string, lang: string) {
  const limit = { error: "limit" } as const
  if (text.length > 256000) return limit
  let n = 0
  let ties = 0
  let tiedRows = 0
  const sums: number[] = []
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim() && !line.includes("\t")) continue
    const row = index + 1
    const cells = splitCells(line, 21).map((cell) => cell.trim())
    if (cells.length > 20 || (n + 1) * cells.length > 10000) return limit
    if ((n && cells.length !== sums.length) || cells.includes(""))
      return { error: "incomplete", row } as const
    const ordered = []
    for (const [column, cell] of cells.entries()) {
      if (cell.length > 32) return limit
      const value = readCell(cell, lang)
      if (value === null)
        return { error: "invalid", row, column: column + 1 } as const
      ordered.push({ column, value: new Decimal(value) })
    }
    if (!n) sums.push(...cells.map(() => 0))
    n++
    ordered.sort((a, b) => a.value.cmp(b.value))
    for (let i = 0; i < ordered.length;) {
      let end = i + 1
      while (end < ordered.length && ordered[i]!.value.eq(ordered[end]!.value))
        end++
      const size = end - i
      if (size === ordered.length) tiedRows++
      ties += size ** 3 - size
      const rank = (i + 1 + end) / 2
      for (; i < end; i++) sums[ordered[i]!.column]! += rank
    }
  }
  const k = sums.length
  if (!n) return { error: "empty" } as const
  if (n < 2 || k < 3) return { error: "few" } as const
  // Center midranks and subtract tie terms in integer units before division.
  const variation = n * (k ** 3 - k) - ties
  if (!variation) return { error: "constant" } as const
  const center = (n * (k + 1)) / 2
  const spread = sums.reduce((total, sum) => total + (sum - center) ** 2, 0)
  const df = k - 1
  const q = (12 * df * spread) / variation
  const w = q / (n * df)
  const p = pchisq(q, df, undefined, false)
  return { sums, n, p, q, df, w, small: n - tiedRows <= 10 || k < 7 }
}
