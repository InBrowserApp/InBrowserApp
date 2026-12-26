import { pchisq } from "lib-r-math.js"

export function analyze(text: string) {
  if (text.length > 65536 || new TextEncoder().encode(text).length > 65536)
    return { error: "limit" } as const
  const lines = text
    .split(/\r\n?|\n/)
    .filter((line) => line.includes("\t") || line.trim())
  if (!lines.length) return { error: "empty" } as const
  if (lines.length > 50) return { error: "limit" } as const
  const table: number[][] = []
  for (const [i, line] of lines.entries()) {
    // Preserve empty cells at either edge of spreadsheet rows.
    // Nonbreaking spaces may group thousands inside a single count.
    const cells = line.includes("\t")
      ? line.split("\t").map((v) => v.trim())
      : line.trim().split(/[ \u3000]+/)
    if (cells.length > 50) return { error: "limit" } as const
    const row = cells.map((v) => {
      const digits = v.replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (c) => {
        const n = c.charCodeAt(0)
        return String(n >= 0x966 && n <= 0x96f ? n - 0x966 : n % 16)
      })
      return /^\d+$/.test(digits) ? Number(digits) : NaN
    })
    if (row.some((n) => !Number.isFinite(n) || n > 1e9))
      return { error: "invalid", row: i + 1 } as const
    if (row.length < 2 || (i && row.length !== table[0]!.length))
      return { error: "shape" } as const
    table.push(row)
  }
  if (table.length < 2) return { error: "shape" } as const
  const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)
  const rows = table.map(sum)
  const columns = table[0]!.map((_, j) => sum(table.map((row) => row[j]!)))
  if (rows.includes(0) || columns.includes(0)) return { error: "zero" } as const
  const total = sum(rows)
  let statistic = 0
  let sparse = false
  const expected = table.map((row, i) =>
    row.map((observed, j) => {
      // Cross-products can exceed Number.MAX_SAFE_INTEGER even when their difference is one.
      const product = BigInt(rows[i]!) * BigInt(columns[j]!)
      const delta = Number(BigInt(observed) * BigInt(total) - product) / total
      const count = Number(product) / total
      statistic += delta ** 2 / count
      if (count < 5) sparse = true
      return count
    })
  )
  const df = (rows.length - 1) * (columns.length - 1)
  const probability = pchisq(statistic, df, undefined, false)
  const effect = Math.min(
    1,
    Math.sqrt(statistic / (total * (Math.min(rows.length, columns.length) - 1)))
  )
  return { statistic, df, probability, effect, total, expected, sparse }
}
