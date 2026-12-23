import { parseISODateInput } from "@workspace/calendar-date"
import { parseDecimalText } from "@workspace/localized-number"

export const modes = ["in", "out", "range"] as const
export type Mode = (typeof modes)[number]

export function readRent(raw: string, lang: string) {
  const text = raw.trim()
  if (!text) return null
  if (text.length > 32) return NaN
  const parsed = parseDecimalText(text, lang)
  if (
    parsed.kind !== "valid" ||
    !/^\+?\d{0,9}(?:\.\d{0,2})?$/.test(parsed.value)
  )
    return NaN
  const [units, fraction = ""] = parsed.value.split(".")
  const cents = Number(units) * 100 + Number(fraction.padEnd(2, "0"))
  return cents > 0 ? cents : NaN
}

export function period(mode: Mode, day: string, through: string) {
  const date = parseISODateInput(day)
  if (!date) return null
  const selected = date.getUTCDate()
  const start = mode === "out" ? 1 : selected
  const month = day.slice(0, 7)
  date.setUTCMonth(date.getUTCMonth() + 1, 0)
  const total = date.getUTCDate()
  let end = mode === "out" ? selected : total
  if (mode === "range") {
    const last = parseISODateInput(through)
    if (!last) return null
    end = last.getUTCDate()
    if (through.slice(0, 7) !== month || end < start) return "dates"
  }
  const iso = (d: number) => month + "-" + String(d).padStart(2, "0")
  return { first: iso(start), last: iso(end), total, days: end - start + 1 }
}

export function amounts(cents: number, days: number, total: number) {
  function method(
    key: "actual" | "fixed" | "annual",
    base: number,
    divisor: number
  ) {
    // With the input limit, even the annual numerator fits in a safe integer.
    // Round the exact ratio to cents once, after counting the days.
    const due =
      days === total ? cents : Math.floor((base * days + divisor / 2) / divisor)
    return { key, rate: base / (divisor * 100), amount: due / 100 }
  }
  return [
    method("actual", cents, total),
    method("fixed", cents, 30),
    method("annual", cents * 12, 365),
  ]
}
