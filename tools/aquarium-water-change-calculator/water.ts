import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
export const example = {
  volume: "100",
  percent: "50",
  count: "2",
  tank: "40",
  source: "4",
}
export type Field = keyof typeof example
type ErrorKey =
  | "number"
  | "tooLong"
  | "whole"
  | "positive"
  | "range"
  | "nonnegative"
const D = Decimal.clone({ precision: 48 })

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return undefined
    if (text.length > 12) {
      errors[key] = "tooLong"
      return undefined
    }
    const parsed = parseDecimalText(
      text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind !== "valid" || /e/i.test(parsed.value)) {
      errors[key] = "number"
      return undefined
    }
    const n = new D(parsed.value)
    if (key === "count") {
      if (n.isInteger() && n.gte(1) && n.lte(1000)) return n
      errors[key] = "whole"
    } else if (key === "percent") {
      if (n.gt(0) && n.lte(100)) return n
      errors[key] = "range"
    } else if (key === "volume") {
      if (n.gt(0)) return n
      errors[key] = "positive"
    } else {
      if (n.gte(0)) return n.abs()
      errors[key] = "nonnegative"
    }
    return undefined
  }
  const volume = read("volume"),
    percent = read("percent"),
    count = read("count"),
    tank = read("tank"),
    source = read("source")
  if (!volume || !percent || !count) return { errors }
  const fraction = percent.div(100)
  const each = volume.times(fraction)
  const retained = new D(1).minus(fraction)
  const left = retained.pow(count)
  // Weight both concentrations directly to preserve tiny residuals.
  function mix(share: Decimal) {
    return tank && source
      ? tank.times(share).plus(source.times(new D(1).minus(share)))
      : undefined
  }
  return {
    errors,
    result: {
      each,
      total: each.times(count),
      remaining: left.times(100),
      replaced: new D(1).minus(left).times(100),
      first: mix(retained),
      final: count.gt(1) ? mix(left) : undefined,
    },
  }
}
