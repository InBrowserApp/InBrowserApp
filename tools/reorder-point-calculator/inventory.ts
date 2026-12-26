/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

// Multiplying two 13-digit values and adding an 18-digit reserve can carry a digit.
const D = Decimal.clone({ precision: 28 })
export type Inputs = Record<"daily" | "lead" | "buffer" | "position", string>
export function calculate(inputs: Inputs, lang: string) {
  const locale = lang === "th" ? "th-u-nu-thai" : lang
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 8 })
  const group = format
    .formatToParts(100000)
    .find((part) => part.type === "group")!.value
  const errors: Partial<
    Record<keyof Inputs, "positive" | "stockError" | "positionError">
  > = {}
  function read(key: keyof Inputs) {
    const rawInput = inputs[key].replace(/[−－]/g, "-")
    const parsed = parseDecimalText(
      group.trim() ? rawInput : rawInput.replace(/[ \u00a0\u202f]/g, group),
      locale
    )
    if (parsed.kind === "empty") return key === "buffer" ? new D(0) : undefined
    const positive = key === "daily" || key === "lead"
    if (parsed.kind === "valid") {
      const raw = parsed.value
      if (positive && /^\+?\d{1,9}(?:\.\d{0,4})?$/.test(raw) && Number(raw) > 0)
        return new D(raw)
      if (
        !positive &&
        /^[+-]?\d{1,18}$/.test(raw) &&
        (key === "position" || !raw.startsWith("-"))
      )
        return new D(raw)
    }
    errors[key] = positive
      ? "positive"
      : key === "buffer"
        ? "stockError"
        : "positionError"
    return undefined
  }
  const daily = read("daily"),
    lead = read("lead"),
    buffer = read("buffer"),
    position = read("position")
  if (!daily || !lead || !buffer) return { errors }
  const demand = daily.times(lead)
  const point = demand.plus(buffer).ceil()
  const display = (n: Decimal) => format.format(n.toFixed() as `${number}`)
  return {
    errors,
    result: {
      demand: display(demand),
      buffer: display(buffer),
      point: display(point),
      position: position && display(position),
      above: position?.gt(point) ? display(position.minus(point)) : undefined,
    },
  }
}
