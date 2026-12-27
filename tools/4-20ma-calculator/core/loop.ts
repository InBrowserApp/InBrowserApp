import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })
export const quantities = ["current", "value", "percent"] as const
export type Quantity = (typeof quantities)[number]
export const example = { start: "-50", end: "150", reading: "12", unit: "°C" }
type Field = "start" | "end" | "reading"

export function calculate(
  input: typeof example,
  source: Quantity,
  lang: string
) {
  const errors: Partial<Record<Field, "number" | "equal">> = {}
  function read(key: Field) {
    const text = input[key]
      .trim()
      .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
      .replace(/−/g, "-")
    if (!text) return
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed.kind !== "valid" || /e/i.test(text) || text.length > 32) {
      errors[key] = "number"
      return
    }
    return new D(parsed.value)
  }
  const start = read("start")
  const end = read("end")
  const reading = read("reading")
  if (start && end && start.eq(end)) errors.end = "equal"
  if (!start || !end || errors.end) return { errors }

  const span = end.minus(start)
  const point = (f: Decimal) => {
    return {
      current: f.times(16).plus(4),
      value: f.times(span).plus(start),
      percent: f.times(100),
    }
  }
  const table = [0, 1, 2, 3, 4].map((i) => point(new D(i).div(4)))
  if (!reading) return { errors, table }
  const fraction =
    source === "current"
      ? reading.minus(4).div(16)
      : source === "percent"
        ? reading.div(100)
        : reading.minus(start).div(span)
  const result = point(fraction)
  result[source] = reading
  return { errors, table, result, outside: fraction.lt(0) || fraction.gt(1) }
}
