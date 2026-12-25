import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 80 })
const meters = {
  cm: 0.01,
  in: 0.0254,
  m: 1,
  ft: 0.3048,
  km: 1000,
  mi: 1609.344,
}
export const choices = {
  distance: ["km", "mi"],
  length: ["cm", "in"],
  walk: ["m", "ft"],
} as const
type Units = { [K in keyof typeof choices]: (typeof choices)[K][number] }
type Field = keyof Units | "steps" | "count"
export type Inputs = Partial<
  Record<Field, { text: string; unit?: keyof typeof meters }>
>
export type Settings = Units & { known: "steps" | "distance"; measure: boolean }
export const defaults: Settings = {
  known: "steps",
  measure: false,
  length: "cm",
  walk: "m",
  distance: "km",
}
export const example: Inputs = {
  steps: { text: "10000" },
  length: { text: "75", unit: "cm" },
  distance: { text: "5", unit: "km" },
}
const errors = {
  steps: "whole",
  distance: "nonnegative",
  length: "invalid",
  walk: "invalid",
  count: "integer",
} as const

export function calculate(inputs: Inputs, settings: Settings, lang: string) {
  function converted(n: Decimal, units: readonly (keyof typeof meters)[]) {
    return units.map((unit) => {
      const amount = n.div(meters[unit])
      return (
        amount.toNumber().toLocaleString(lang, {
          maximumSignificantDigits: 6,
          notation: amount.e < -4 || amount.e >= 15 ? "scientific" : "standard",
        }) +
        " " +
        unit
      )
    })
  }
  const editable = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
  })
  function row(key: Field) {
    const source = inputs[key]
    const text = source?.text ?? ""
    const unit = key === "steps" || key === "count" ? undefined : settings[key]
    if (!text.trim()) return { key, unit, text }
    const parsed =
      text.trim().length > 24 || /e/i.test(text)
        ? null
        : parseDecimalText(text, lang)
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (
      !n ||
      n.lt(0) ||
      (!unit && !n.isInteger()) ||
      (n.isZero() && key !== "steps" && key !== "distance")
    )
      return { key, unit, text, error: errors[key] }
    const value = source?.unit ? n.times(meters[source.unit]) : n
    const display =
      unit && unit !== source?.unit
        ? editable.format(value.div(meters[unit]).toNumber())
        : text
    return { key, unit, text: display, value }
  }
  const { measure, known } = settings
  const amount = row(known)
  const size = row(measure ? "walk" : "length")
  const count = measure ? row("count") : undefined
  const rows = [amount, size, ...(count ? [count] : [])] as const
  if (!size.value || (count && !count.value)) return { rows }
  const steps = count?.value ?? new D(1)
  const length = size.value.div(steps)
  const stepSize = converted(length, choices.length).join(" · ")
  if (!amount.value) return { rows, stepSize }
  if (known === "distance") {
    // Divide last to round exact half steps correctly even for repeating step lengths.
    const total = amount.value.times(steps).div(size.value).round()
    return {
      rows,
      stepSize,
      result: [BigInt(total.toFixed(0)).toLocaleString(lang)],
    }
  }
  const distance = amount.value.times(length)
  return {
    rows,
    stepSize,
    result: converted(distance, choices.distance),
  }
}
