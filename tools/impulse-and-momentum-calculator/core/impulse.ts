import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 50 })
// Express velocities in km/h first so mixed units cancel before division.
const velocity = { "m/s": 3.6, "km/h": 1, mph: 1.609344, "ft/s": 1.09728 }
export const units = {
  mass: { kg: 1, g: 0.001, lb: 0.45359237 },
  before: velocity,
  after: velocity,
  time: { s: 1, ms: 0.001, min: 60 },
  force: { N: 1, kN: 1000, lbf: 4.4482216152605 },
}
export const fields = {
  motion: ["mass", "before", "after", "time"],
  push: ["force", "time"],
} as const
export type Method = keyof typeof fields
export type Field = keyof typeof units
export type Selection = { [K in Field]: keyof (typeof units)[K] }
export const initial: Selection = {
  mass: "g",
  before: "m/s",
  after: "m/s",
  time: "ms",
  force: "N",
}
export const example = {
  mass: "200",
  before: "10",
  after: "-5",
  time: "30",
  force: "-100",
}

export function calculate(
  input: typeof example,
  unit: Selection,
  method: Method,
  lang: string
): {
  errors: Partial<Record<Field, "invalid" | "positive">>
  result?: {
    impulse: Decimal
    start?: Decimal
    end?: Decimal
    average?: Decimal
    change?: Decimal
  }
} {
  const errors: Partial<Record<Field, "invalid" | "positive">> = {}
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of fields[method]) {
    const raw = input[key].trim()
    if (!raw) continue
    const parsed =
      raw.length <= 48 &&
      parseDecimalText(
        raw
          .replaceAll("−", "-")
          .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
        lang,
        { allowGrouping: false }
      )
    if (
      !parsed ||
      parsed.kind !== "valid" ||
      /e/i.test(raw) ||
      raw.replace(/\P{Nd}/gu, "").length > 15
    ) {
      errors[key] = "invalid"
      continue
    }
    const n = new D(parsed.value)
    if ((key === "mass" || key === "time") && n.lte(0)) {
      errors[key] = "positive"
      continue
    }
    const factors: Record<string, number> = units[key]
    values[key] = n.times(factors[unit[key]]!)
  }
  const { mass, before, after, force, time } = values
  if (method === "push") {
    const impulse = force && time && force.times(time)
    return { errors, result: impulse && { impulse, change: impulse } }
  }
  if (!mass || !before || !after || errors.time) return { errors }
  const momentum = (v: Decimal) => mass.times(v).div(3.6)
  const impulse = momentum(after.minus(before))
  return {
    errors,
    result: {
      impulse,
      start: momentum(before),
      end: momentum(after),
      average: time && impulse.div(time),
    },
  }
}
