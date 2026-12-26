import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const example = {
  width: "10",
  height: "10",
  weight: "5",
  wide: "90",
  long: "120",
  extra: "10",
  ball: "100",
  length: "200",
}
export type Field = keyof typeof example
type ErrorKey = "positive" | "nonnegative" | "number" | "tooLong" | "missing"
// Keep the area products exact until the final division, including near whole skeins.
const D = Decimal.clone({ precision: 110 })
export function calculate(input: typeof example, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return key === "extra" ? new D(0) : undefined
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
    if (n.gt(0) || (key === "extra" && n.isZero())) return n.abs()
    errors[key] = key === "extra" ? "nonnegative" : "positive"
    return undefined
  }
  const width = read("width"),
    height = read("height"),
    weight = read("weight"),
    wide = read("wide"),
    long = read("long"),
    extra = read("extra"),
    ball = read("ball"),
    length = read("length")
  if (length && !input.ball.trim()) errors.ball = "missing"
  if (!width || !height || !weight || !wide || !long || !extra)
    return { errors }
  const area = width.times(height)
  const scaled = weight.times(wide).times(long)
  const needed = scaled.times(extra.plus(100)).div(100)
  const planned = needed.div(area)
  const base = extra.gt(0) ? scaled.div(area) : undefined
  if (!ball) return { errors, result: { base, planned } }
  const divisor = area.times(ball)
  const skeins = needed.div(divisor).ceil()
  const left = skeins.times(divisor).minus(needed).div(area)
  const distance = length?.times(needed).div(divisor)
  return { errors, result: { base, planned, skeins, left, distance } }
}
