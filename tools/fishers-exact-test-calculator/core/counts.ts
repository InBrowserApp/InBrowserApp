function count(value: string) {
  const digits = value.trim().replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (c) => {
    const n = c.charCodeAt(0)
    return String(n >= 0x966 && n <= 0x96f ? n - 0x966 : n % 16)
  })
  return !digits ? null : /^\d+$/.test(digits) ? Number(digits) : NaN
}

export function parseCounts(cells: string[], limit = 10000) {
  const values = cells.map(count)
  const invalid = values.findIndex(Number.isNaN)
  if (invalid >= 0) return { error: "invalid", invalid } as const
  if (values.reduce<number>((sum, n) => sum + (n ?? 0), 0) > limit)
    return { error: "limit" } as const
  const [a, b, c, d] = values
  if (a == null || b == null || c == null || d == null) return {}
  return { counts: [a, b, c, d] as const }
}

export function range(text: string) {
  const rows = text.replace(/\r\n?/g, "\n").replace(/\n$/, "").split("\n")
  if (rows.length !== 2) return
  const cells = rows.map((row) =>
    row.includes("\t") ? row.split("\t") : row.trim().split(/[ 　]+/)
  )
  if (cells.every((row) => row.length === 2))
    return cells.flat().map((s) => s.trim())
  return undefined
}
