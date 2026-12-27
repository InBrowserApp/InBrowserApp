import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 80 })
export const fluids = ["water", "air", "kinematic", "dynamic"] as const
export type Fluid = (typeof fluids)[number]
export const example = {
  speed: "1",
  length: "25",
  kinematic: "1",
  dynamic: "1",
  density: "1000",
}
export type Values = typeof example
export type Field = keyof Values
export const defaults: Values = {
  speed: "m/s",
  length: "mm",
  kinematic: "cSt",
  dynamic: "mPa·s",
  density: "kg/m³",
}
export const units: Record<Field, Record<string, number>> = {
  speed: { "m/s": 1, "cm/s": 0.01, "ft/s": 0.3048, "ft/min": 0.00508 },
  length: { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048 },
  kinematic: { cSt: 1e-6, "mm²/s": 1e-6, "m²/s": 1, "ft²/s": 0.09290304 },
  dynamic: { mPa·s: 0.001, Pa·s: 1, cP: 0.001 },
  density: { "kg/m³": 1, "g/cm³": 1000, "kg/L": 1000 },
}
export function activeFields(fluid: Fluid): Field[] {
  if (fluid === "dynamic") return ["speed", "length", "dynamic", "density"]
  if (fluid === "kinematic") return ["speed", "length", "kinematic"]
  return ["speed", "length"]
}
function regime(re: Decimal): "still" | "laminar" | "transition" | "turbulent" {
  if (re.isZero()) return "still"
  if (re.lt(2300)) return "laminar"
  return re.lte(4000) ? "transition" : "turbulent"
}
function format(value: Decimal, lang: string) {
  // Scale before converting to a JS number, even if the ratio exceeds its range.
  const scientific = value.e < -4 || value.e >= 10
  const mantissa = scientific ? value.div(new D(10).pow(value.e)) : value
  return (
    mantissa.toNumber().toLocaleString(lang, { maximumSignificantDigits: 8 }) +
    (scientific ? "E" + value.e : "")
  )
}
export function calculate(
  input: Values,
  selected: Values,
  fluid: Fluid,
  lang: string
) {
  const invalid: Field[] = []
  const values: Partial<Record<Field, Decimal>> = {}
  const fields = activeFields(fluid)
  for (const key of fields) {
    const raw = input[key].trim()
    if (!raw) continue
    const parsed =
      raw.length <= 20
        ? parseDecimalText(
            raw
              .replaceAll("−", "-")
              .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
        : null
    const n = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (!n || n.lt(0) || (key !== "speed" && n.isZero())) invalid.push(key)
    else values[key] = n.abs().times(units[key][selected[key]]!)
  }
  if (Object.keys(values).length !== fields.length) return { invalid }
  const product = values.speed!.times(values.length!)
  const nu =
    fluid === "dynamic"
      ? values.dynamic!.div(values.density!)
      : fluid === "kinematic"
        ? values.kinematic!
        : new D(fluid === "air" ? 15.1e-6 : 1.004e-6)
  // Avoid rounding μ/ρ before checking a regime boundary.
  const re =
    fluid === "dynamic"
      ? product.times(values.density!).div(values.dynamic!)
      : product.div(nu)
  const rounded = re.toSignificantDigits(8)
  const prefix =
    rounded.eq(2300) && re.lt(2300)
      ? "<"
      : rounded.eq(4000) && re.gt(4000)
        ? ">"
        : ""
  return {
    invalid,
    result: {
      re: format(rounded, lang),
      pipePrefix: prefix,
      regime: regime(re),
      nu: format(nu.times(1e6).toSignificantDigits(8), lang) + " cSt",
    },
  }
}
