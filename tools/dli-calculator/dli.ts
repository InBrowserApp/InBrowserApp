import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const example = { ppfd: "250", hours: "16", sun: "", target: "18" }
export type Field = keyof typeof example
const D = Decimal.clone({ precision: 100 })
export function calculate(input: typeof example, lang: string) {
  const errors: Partial<
    Record<Field, "tooLong" | "positive" | "nonnegative" | "number" | "range">
  > = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return key === "sun" ? new D(0) : undefined
    if (raw.length > 24) {
      errors[key] = "tooLong"
      return undefined
    }
    const parsed = parseDecimalText(
      raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind !== "valid" || /e/i.test(parsed.value)) {
      errors[key] = "number"
      return undefined
    }
    const n = new D(parsed.value)
    if (key === "sun" && n.lt(0)) errors[key] = "nonnegative"
    else if (key === "hours" && (n.lte(0) || n.gt(24))) errors[key] = "range"
    else if (key !== "sun" && n.lte(0)) errors[key] = "positive"
    else return n.abs()
    return undefined
  }
  const ppfd = read("ppfd"),
    hours = read("hours"),
    sun = read("sun"),
    target = read("target")
  if (!ppfd || !hours || !sun) return { errors }
  const perHour = ppfd.times(0.0036)
  const lamp = perHour.times(hours)
  const total = lamp.plus(sun)
  const needed = target?.minus(sun)
  function plan(duration: Decimal) {
    if (!needed) return undefined
    if (needed.lte(0)) return { status: "enough" as const }
    if (needed.eq(lamp)) return { status: "matched" as const }
    const intensity = needed
      .div(duration.times(0.0036))
      .toDecimalPlaces(2, D.ROUND_CEIL)
    if (needed.gt(perHour.times(24)))
      return { status: "limit" as const, intensity }
    const minutes = needed.times(60).div(perHour).ceil().toNumber()
    return { status: "either" as const, intensity, minutes }
  }
  return { errors, result: { lamp, sun, total, target, plan: plan(hours) } }
}
