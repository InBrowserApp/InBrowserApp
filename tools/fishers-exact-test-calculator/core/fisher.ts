function choose(n: number, k: number) {
  let value = 1n
  for (let i = 1; i <= Math.min(k, n - k); i++)
    value = (value * BigInt(n - i + 1)) / BigInt(i)
  return value
}

export function fisher(a: number, b: number, c: number, d: number) {
  const rowA = a + b
  const rowB = c + d
  const yes = a + c
  const low = Math.max(0, yes - rowB)
  const high = Math.min(rowA, yes)
  // With fixed margins every table has the same denominator. Compare
  // integer weights so all tables tied with the observed one are included.
  const weightAt = (x: number) => choose(rowA, x) * choose(rowB, yes - x)
  const observed = weightAt(a)
  let weight = weightAt(low)
  let two = 0n
  let less = 0n
  let greater = 0n
  for (let x = low; x <= high; x++) {
    if (weight <= observed) two += weight
    if (x <= a) less += weight
    if (x >= a) greater += weight
    // Ratio of successive hypergeometric weights.
    weight =
      (weight * BigInt((rowA - x) * (yes - x))) /
      BigInt((x + 1) * (rowB - yes + x + 1))
  }
  return {
    two,
    less,
    greater,
    // Both inclusive tails contain the observed table.
    sum: less + greater - observed,
    odds: (a * d) / (b * c),
    total: rowA + rowB,
  }
}

function count(value: string) {
  const digits = value.trim().replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (c) => {
    const n = c.charCodeAt(0)
    return String(n >= 0x966 && n <= 0x96f ? n - 0x966 : n % 16)
  })
  return !digits ? null : /^\d+$/.test(digits) ? Number(digits) : NaN
}

export function analyze(cells: string[]) {
  const values = cells.map(count)
  const invalid = values.findIndex(Number.isNaN)
  if (invalid >= 0) return { error: "invalid", invalid } as const
  if (values.some((n) => n !== null && n > 10000))
    return { error: "limit" } as const
  const [a, b, c, d] = values
  if (a == null || b == null || c == null || d == null) return {}
  if (a + b + c + d > 10000) return { error: "limit" } as const
  if (Math.min(a + b, c + d, a + c, b + d) === 0)
    return { error: "margin" } as const
  return { result: fisher(a, b, c, d) }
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
