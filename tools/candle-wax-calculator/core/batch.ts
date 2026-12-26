import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export type Basis = "waxBasis" | "blendBasis"
export const sample = { count: "6", fill: "180", rate: "8" }
export type Field = keyof typeof sample
const D = Decimal.clone({ precision: 100 })

export function calculate(values: typeof sample, basis: Basis, lang: string) {
  const errors: Partial<Record<Field, boolean>> = {}
  function read(key: Field) {
    const raw = values[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const parsed =
      raw.length <= 24 && !/e/i.test(raw)
        ? parseDecimalText(
            lang === "ar" ? raw.replace(".", "٫") : raw,
            lang === "th" ? "th-u-nu-thai" : lang,
            { allowGrouping: false }
          )
        : null
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)
      if (
        key === "rate"
          ? n.gte(0) && n.lt(100)
          : n.gt(0) && (key !== "count" || n.isInteger())
      )
        return n.abs()
    }
    errors[key] = true
    return undefined
  }
  const count = read("count"),
    fill = read("fill"),
    rate = read("rate")
  if (!count || !fill || !rate) return { errors }
  const byWax = basis === "waxBasis"
  // Split each total directly. Multiplying a rounded per-candle weight skews large batches.
  const divisor = byWax ? rate.plus(100) : 100
  const split = (total: Decimal) => {
    const oil = total.mul(rate).div(divisor)
    return { total, oil, wax: total.minus(oil) }
  }
  const equivalent = rate
    .mul(100)
    .div(byWax ? rate.plus(100) : new D(100).minus(rate))
  return {
    errors,
    result: { each: split(fill), all: split(fill.mul(count)), equivalent },
  }
}
