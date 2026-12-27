import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const piOverFour = D.acos(-1).div(4)
const length = { mm: 0.001, in: 0.0254, cm: 0.01, m: 1, ft: 0.3048 }
export type Shape = "rect" | "round"
export type Target = "speed" | "flow" | "diameter" | "height"
export type Field = Target | "width"
export type Values = Record<Field, string>
export const defaults: Values = {
  flow: "m³/h",
  speed: "m/s",
  diameter: "mm",
  width: "mm",
  height: "mm",
}
export const units: Record<Field, Record<string, Decimal.Value>> = {
  flow: {
    "m³/h": new D(1).div(3600),
    CFM: 0.0004719474432,
    "L/s": 0.001,
    "m³/s": 1,
  },
  speed: { "m/s": 1, "ft/min": 0.00508 },
  diameter: length,
  width: length,
  height: length,
}
export const formulas = {
  speed: "v = Q / A",
  flow: "Q = A × v",
  height: "h = Q / (v × w)",
  diameter: "d = √(4Q / (πv))",
}
export function fields(shape: Shape, target: Target) {
  const keys: Field[] =
    shape === "round"
      ? ["flow", "speed", "diameter"]
      : ["flow", "speed", "width", "height"]
  return keys.filter((k) => k !== target)
}
function read(raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
  if (text.length > 20 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? new D(parsed.value) : null
}
export function calculate(
  shape: Shape,
  target: Target,
  input: Values,
  selected: Values,
  lang: string
) {
  const invalid: Field[] = []
  const values: Partial<Record<Field, Decimal>> = {}
  const known = fields(shape, target)
  for (const key of known) {
    if (!input[key].trim()) continue
    const n = read(input[key], lang)
    if (!n || n.lt(0) || (key !== "speed" && key !== "flow" && n.isZero()))
      invalid.push(key)
    else values[key] = n.abs().mul(units[key][selected[key]]!)
  }
  if (invalid.length) return { invalid, error: "invalid" } as const
  const sizing = target === "diameter" || target === "height"
  if (sizing) {
    for (const key of ["speed", "flow"] as const)
      if (values[key]?.isZero()) invalid.push(key)
    if (invalid.length) return { invalid, error: "positive" } as const
  }
  if (known.some((k) => !values[k])) return { invalid }
  const area = sizing
    ? values.flow!.div(values.speed!)
    : shape === "round"
      ? piOverFour.mul(values.diameter!.pow(2))
      : values.width!.mul(values.height!)
  const value =
    target === "flow"
      ? area.mul(values.speed!)
      : target === "speed"
        ? values.flow!.div(area)
        : target === "height"
          ? area.div(values.width!)
          : area.div(piOverFour).sqrt()
  const format = (v: Decimal) => {
    const n = v.toSignificantDigits(9)
    return n.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 9,
      notation: n.e < -5 || n.e >= 12 ? "scientific" : "standard",
    })
  }
  const results = Object.entries(units[target])
    .filter(([u]) => !sizing || u === "mm" || u === "in")
    .map(([u, f]) => format(value.div(f)) + " " + u)
  // CFM and ft/min inputs put the corresponding US reading first.
  if (
    target === "flow" ? selected.speed === "ft/min" : selected.flow === "CFM"
  ) {
    const [us] = results.splice(1, 1)
    results.unshift(us!)
  }
  return {
    invalid,
    results,
    area: [format(area) + " m²", format(area.div(0.09290304)) + " ft²"],
  }
}
