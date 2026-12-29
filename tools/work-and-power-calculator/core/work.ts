import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const units = {
  force: { N: 1, kN: 1000, lbf: 4.4482216152605 },
  distance: { m: 1, cm: 0.01, mm: 0.001, km: 1000, ft: 0.3048, in: 0.0254 },
  time: { s: 1, ms: 0.001, min: 60, h: 3600 },
}
export type Selection = { [K in keyof typeof units]: keyof (typeof units)[K] }
export const initial: Selection = { force: "N", distance: "m", time: "s" }
export const example = { force: "100", distance: "5", angle: "60", time: "10" }
export type Field = keyof typeof example
export const fields = Object.keys(example) as Field[]

export function calculate(
  input: typeof example,
  unit: Selection,
  lang: string
) {
  const errors: Partial<
    Record<Field, "nonnegative" | "angleError" | "positive" | "limit">
  > = {}
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const raw = input[key]
    if (raw.length > 1024) {
      errors[key] = "limit"
      continue
    }
    const parsed = parseDecimalText(
      raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    if (parsed.kind === "empty") continue
    const n = parsed.kind === "valid" ? new Decimal(parsed.value) : undefined
    if (
      !n ||
      n.lt(0) ||
      (key === "angle" && n.gt(180)) ||
      (key === "time" && n.isZero())
    ) {
      errors[key] =
        key === "angle"
          ? "angleError"
          : key === "time"
            ? "positive"
            : "nonnegative"
      continue
    }
    if (key === "angle") values.angle = n
    else {
      const factors: Record<string, number> = units[key]
      values[key] = n.times(factors[unit[key]]!)
    }
  }
  const { force, distance, angle, time } = values
  if (!force || !distance || !angle || errors.time) return { errors }
  // A complementary angle preserves the sign near 90° and makes the perpendicular case exact.
  const radians = new Decimal(90).minus(angle).times(Decimal.acos(-1)).div(180)
  const component = force.times(radians.sin())
  const work = component.times(distance)
  const result = { work, power: time && work.div(time), component }
  return { errors, result }
}

export function format(value: Decimal, lang: string) {
  const scientific = !value.isZero() && (value.e < -5 || value.e >= 9)
  const [mantissa, exponent] = (
    scientific ? value.toExponential(8) : value.toFixed()
  ).split("e")
  return (
    Number(mantissa).toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 9,
    }) + (exponent ? "e" + exponent : "")
  )
}
