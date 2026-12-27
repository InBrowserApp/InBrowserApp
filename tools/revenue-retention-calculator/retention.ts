import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const example = {
  start: "10000",
  expansion: "1500",
  contraction: "400",
  churn: "600",
}
export const sample = "5000\t6500\n4400\t4000\n600\t0\n0\t900"
type Field = keyof typeof example
type Totals = Record<Field, Decimal>
// Up to 5,000 accounts with 12 integer and 6 fractional digits.
const D = Decimal.clone({ precision: 36 })
const zero = new D(0)
function amount(raw: string, lang: string) {
  const value = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (value.length > 20) return
  const parsed = parseDecimalText(value, lang, { allowGrouping: false })
  if (
    parsed.kind === "valid" &&
    /^\+?\d{1,12}(?:\.\d{0,6})?$/.test(parsed.value)
  )
    return new D(parsed.value)
  return undefined
}
function metrics(
  { start, expansion, contraction, churn }: Totals,
  excluded?: Decimal
) {
  const gross = start.minus(churn).minus(contraction)
  const end = gross.plus(expansion)
  return {
    start,
    expansion,
    contraction,
    churn,
    excluded,
    gross,
    end,
    nrr: end.div(start),
    grr: gross.div(start),
  }
}
type Analysis = {
  result?: ReturnType<typeof metrics>
  error?: "amount" | "positive" | "losses" | "noBase" | "invalid" | "limit"
  field?: Field
  line?: number
}
export function calculate(
  input: typeof example | string,
  lang: string
): Analysis {
  if (typeof input !== "string") {
    const totals: Totals = {
      start: zero,
      expansion: zero,
      contraction: zero,
      churn: zero,
    }
    for (const key of Object.keys(input) as Field[]) {
      if (!input[key].trim()) continue
      const n = amount(input[key], lang)
      if (!n) return { error: "amount", field: key }
      totals[key] = n
    }
    if (!input.start.trim()) return {}
    if (totals.start.isZero()) return { error: "positive", field: "start" }
    const result = metrics(totals)
    if (result.gross.lt(0)) return { error: "losses" }
    if (result.gross.isZero() && result.expansion.gt(0))
      return { error: "noBase" }
    return { result }
  }
  if (input.length > 250000) return { error: "limit" }
  let start = zero,
    expansion = zero,
    contraction = zero,
    churn = zero,
    excluded = zero
  let count = 0
  for (const [i, row] of input.split(/\r\n?|\n/).entries()) {
    if (!row.trim() && !row.includes("\t")) continue
    if (++count > 5000) return { error: "limit" }
    const cells = row.includes("\t")
      ? row.split("\t", 3)
      : row.trim().split(/[ 　]+/, 3)
    const a = amount(cells[0]!, lang)
    const b = amount(cells[1] ?? "", lang)
    if (cells.length !== 2 || !a || !b) return { error: "invalid", line: i + 1 }
    if (a.isZero()) {
      excluded = excluded.plus(b)
      continue
    }
    start = start.plus(a)
    if (b.isZero()) churn = churn.plus(a)
    else if (a.gt(b)) contraction = contraction.plus(a.minus(b))
    else expansion = expansion.plus(b.minus(a))
  }
  if (!count) return {}
  if (start.isZero()) return { error: "positive" }
  return { result: metrics({ start, expansion, contraction, churn }, excluded) }
}
