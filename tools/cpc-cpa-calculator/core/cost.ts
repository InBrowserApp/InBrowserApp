import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

// Summing 1,000 amounts with 12 integer and 6 fractional digits takes up to 21 digits.
const D = Decimal.clone({ precision: 30 })
type Stats = { spend: Decimal; clicks: Decimal; conversions: Decimal | null }
function metrics({ spend, clicks, conversions }: Stats) {
  return {
    spend,
    clicks,
    conversions,
    cpc: clicks.isZero() ? null : spend.div(clicks),
    cpa: !conversions || conversions.isZero() ? null : spend.div(conversions),
    rate: !conversions || clicks.isZero() ? null : conversions.div(clicks),
  }
}
export type Metrics = ReturnType<typeof metrics>
function parse(raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) & 15))
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid" || !/^\+?[\d.]+$/.test(parsed.value))
    return "invalid"
  if (!/^\+?\d{1,12}(?:\.\d{0,6})?$/.test(parsed.value)) return "range"
  return new D(parsed.value)
}
export function calculate(text: string, lang: string) {
  if (text.length > 100000) return { kind: "limit" } as const
  const rows: { line: number; stats: ReturnType<typeof metrics> }[] = []
  let spend = new D(0),
    clicks = new D(0),
    conversions: Decimal | null = null
  for (const [i, row] of text.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    if (rows.length === 1000) return { kind: "limit" } as const
    const line = i + 1
    const cells = row.includes("\t") ? row.split("\t") : row.trim().split(/ +/)
    const invalid = { kind: "invalid", line } as const
    if (
      (cells.length !== 2 && cells.length !== 3) ||
      (rows.length > 0 && (cells.length === 3) !== (conversions !== null))
    )
      return invalid
    const cost = parse(cells[0]!, lang),
      count = parse(cells[1]!, lang),
      actions = cells.length === 3 ? parse(cells[2]!, lang) : null
    if (typeof cost === "string") return { kind: cost, line } as const
    if (typeof count === "string") return { kind: count, line } as const
    if (typeof actions === "string") return { kind: actions, line } as const
    if (!count.isInteger()) return invalid
    spend = spend.plus(cost)
    clicks = clicks.plus(count)
    if (actions) conversions = actions.plus(conversions ?? 0)
    rows.push({
      line,
      stats: metrics({ spend: cost, clicks: count, conversions: actions }),
    })
  }
  if (!rows.length) return { kind: "empty" } as const
  return {
    kind: "valid",
    rows,
    overall: metrics({ spend, clicks, conversions }),
  } as const
}
