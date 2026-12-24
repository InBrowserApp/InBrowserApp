import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const piOverFour = D.acos(-1).div(4)
export const fields = ["flow", "diameter", "velocity"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const defaults = { flow: "L/min", diameter: "mm", velocity: "m/s" }
export const units: Record<Field, Record<string, Decimal.Value>> = {
  flow: {
    "L/min": new D(1).div(60000),
    "L/s": 0.001,
    "m³/h": new D(1).div(3600),
    "m³/s": 1,
    "US GPM": 0.0000630901964,
    "ft³/s": 0.028316846592,
    "ft³/min": 0.0004719474432,
  },
  diameter: { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048 },
  velocity: {
    "m/s": 1,
    "ft/s": 0.3048,
    "cm/s": 0.01,
    "m/min": new D(1).div(60),
    "ft/min": 0.00508,
  },
}
export const formula = {
  flow: "Q = πd²v / 4",
  diameter: "d = √(4Q / (πv))",
  velocity: "v = 4Q / (πd²)",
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
  target: Field,
  input: Values,
  selected: Values,
  lang: string
) {
  const invalid: Field[] = []
  const known: Partial<Record<Field, Decimal>> = {}
  const factor = (k: Field) => units[k][selected[k]]!
  for (const k of fields) {
    if (k === target || !input[k].trim()) continue
    const n = read(input[k], lang)
    if (!n || n.lt(0) || (k === "diameter" && n.isZero())) invalid.push(k)
    else known[k] = n.abs().mul(factor(k))
  }
  if (invalid.length) return { invalid, error: "invalid" } as const
  if (target === "diameter") {
    for (const k of ["flow", "velocity"] as const)
      if (known[k]?.isZero()) invalid.push(k)
    if (invalid.length) return { invalid, error: "positive" } as const
  }
  if (Object.keys(known).length !== 2) return { invalid }
  const area =
    target === "diameter"
      ? known.flow!.div(known.velocity!)
      : piOverFour.mul(known.diameter!.pow(2))
  const flow = known.flow ?? area.mul(known.velocity!)
  const value =
    target === "flow"
      ? flow
      : target === "diameter"
        ? area.div(piOverFour).sqrt()
        : flow.div(area)
  const format = (v: Decimal) => {
    const n = v.toSignificantDigits(9)
    return n.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 9,
      notation: n.e < -5 || n.e >= 12 ? "scientific" : "standard",
    })
  }
  const rates = ["L/min", "m³/h", "US GPM"]
    .filter((u) => u !== selected.flow)
    .map((u) => format(flow.div(units.flow[u]!)) + " " + u)
  return {
    invalid,
    result: format(value.div(factor(target))),
    rates,
    area:
      format(area.div(new D(factor("diameter")).pow(2))) +
      " " +
      selected.diameter +
      "²",
  }
}
