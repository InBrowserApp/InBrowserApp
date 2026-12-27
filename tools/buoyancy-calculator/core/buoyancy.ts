import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 50 })
const gravity = 9.80665
export const units = {
  volume: {
    L: 0.001,
    "m³": 1,
    "cm³": 0.000001,
    "ft³": 0.028316846592,
    "in³": 0.000016387064,
  },
  mass: { kg: 1, g: 0.001, lb: 0.45359237 },
}
export const initial: { [K in keyof typeof units]: keyof (typeof units)[K] } = {
  volume: "L",
  mass: "kg",
}
export const example = { volume: "5", density: "1000", mass: "3" }
export type Field = keyof typeof example

export function calculate(
  input: typeof example,
  unit: typeof initial,
  lang: string
) {
  const values: Partial<Record<Field, Decimal>> = {}
  const errors: Field[] = []
  for (const key of ["volume", "density", "mass"] as const) {
    const raw = input[key].trim()
    if (!raw) continue
    const parsed =
      raw.length <= 48 &&
      parseDecimalText(
        raw.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
        lang,
        { allowGrouping: false }
      )
    if (
      !parsed ||
      parsed.kind !== "valid" ||
      /e/i.test(raw) ||
      raw.replace(/\P{Nd}/gu, "").length > 15 ||
      Number(parsed.value) <= 0
    ) {
      errors.push(key)
      continue
    }
    values[key] = new D(parsed.value)
  }
  const { volume, density, mass } = values
  if (!volume || !density || errors.length) return { errors }
  const displaced = volume.times(units.volume[unit.volume]).times(density)
  const force = displaced.times(gravity)
  const kg = mass?.times(units.mass[unit.mass])
  const state: "optional" | "neutral" | "sinks" | "floats" = !kg
    ? "optional"
    : kg.eq(displaced)
      ? "neutral"
      : kg.gt(displaced)
        ? "sinks"
        : "floats"
  const floating =
    kg && state === "floats"
      ? { fraction: kg.times(100).div(displaced), balance: kg.times(gravity) }
      : undefined
  return { errors, result: { displaced, force, state, floating } as const }
}
