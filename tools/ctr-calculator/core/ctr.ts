import { parseDecimalText } from "@workspace/localized-number"

export function calculate(text: string, lang: string) {
  const group = new Intl.NumberFormat(lang)
    .formatToParts(10000)
    .find((part) => part.type === "group")!.value
  function count(cell: string) {
    const normalized = group.trim()
      ? cell
      : cell.trim().replace(/[ \u00a0\u2009\u202f]/g, group)
    const parsed = parseDecimalText(normalized, lang)
    return parsed.kind === "valid" && /^\d{1,15}$/.test(parsed.value)
      ? BigInt(parsed.value)
      : null
  }
  const rows: { line: number; clicks: bigint; impressions: bigint }[] = []
  let clicks = 0n,
    impressions = 0n
  for (const [i, row] of text.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    const line = i + 1
    if (rows.length === 1000) return { kind: "limit" } as const
    const cells = row.includes("\t") ? row.split("\t") : row.trim().split(/ +/)
    const invalid = { kind: "invalid", line } as const
    if (cells.length !== 2) return invalid
    const c = count(cells[0]!)
    const n = count(cells[1]!)
    if (c === null || n === null) return invalid
    if (n === 0n) return { kind: "zero", line } as const
    rows.push({ line, clicks: c, impressions: n })
    clicks += c
    impressions += n
  }
  if (!rows.length) return { kind: "empty" } as const
  return {
    kind: "valid",
    rows,
    clicks,
    impressions,
    warning: rows.find((row) => row.clicks > row.impressions)?.line,
  } as const
}
