import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const gravity = new Decimal("9.80665")
// One pound-force per square inch in kPa.
const psi = gravity
  .times("0.45359237")
  .div(new Decimal("0.0254").pow(2))
  .div(1000)
export const scales = {
  depth: { m: 1, ft: 0.3048, cm: 0.01, in: 0.0254, mm: 0.001 },
  gauge: { kPa: 1, bar: 100, psi, Pa: 0.001, MPa: 1000, atm: 101.325 },
}
export type Mode = keyof typeof scales
export type Inputs = {
  depth: string
  gauge: string
  density: string
  air: string
}
export function defaults(lang: string) {
  return {
    depth: "10",
    gauge: (98.0665).toLocaleString(lang, { maximumFractionDigits: 4 }),
    density: "1000",
    air: (101.325).toLocaleString(lang),
  }
}

export function calculate(
  input: Inputs,
  mode: Mode,
  unit: string,
  lang: string
) {
  const errors: Partial<Record<keyof Inputs, "positive" | "nonnegative">> = {}
  function read(key: keyof Inputs) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      // Swedish Intl writes the exponent as ×10^ instead of E.
      .replace("×10^", "E")
    if (!raw) return
    const positive = key === "density" || key === "air"
    if (raw.length <= 16) {
      const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
      if (parsed.kind === "valid") {
        const n = new Decimal(parsed.value)
        // Keep products and ratios finite when formatting them as JS numbers.
        if (Math.abs(n.e) <= 100 && (positive ? n.gt(0) : n.gte(0)))
          return n.abs()
      }
    }
    errors[key] = positive ? "positive" : "nonnegative"
    return
  }
  const value = read(mode),
    density = read("density"),
    air = read("air")
  if (!value || !density || !air) return { errors }
  const units: Record<string, Decimal.Value> = scales[mode]
  const known = value.mul(units[unit]!)
  const gradient = density.mul(gravity).div(1000)
  const depth = mode === "depth" ? known : known.div(gradient)
  const gauge = mode === "gauge" ? known : known.mul(gradient)
  const absolute = gauge.add(air)
  return { errors, result: { depth, gauge, absolute, density, air } }
}
