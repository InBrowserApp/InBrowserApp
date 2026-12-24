import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const rpm = D.acos(-1).div(30)
export const fields = ["power", "torque", "speed"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const defaults = { power: "hp", torque: "N·m", speed: "rpm" }
const poundFoot = new D("1.3558179483314004")
export const units: Record<Field, Record<string, Decimal.Value>> = {
  power: { hp: poundFoot.mul(550), kW: 1000, PS: 735.49875, W: 1 },
  torque: {
    N·m: 1,
    lbf·ft: poundFoot,
    lbf·in: poundFoot.div(12),
    kgf·m: 9.80665,
  },
  speed: { rpm, "rad/s": 1, "rev/s": rpm.mul(60) },
}
export const formula = {
  power: "P = T × ω",
  torque: "T = P / ω",
  speed: "ω = P / T",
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
    if (!n || n.lt(0)) invalid.push(k)
    else known[k] = n.abs().mul(factor(k))
  }
  if (invalid.length) return { invalid, error: "invalid" } as const
  if (target !== "power") {
    const divisor = target === "torque" ? "speed" : "torque"
    if (known[divisor]?.isZero())
      return { invalid: [divisor] as Field[], error: "zero" } as const
  }
  if (Object.keys(known).length !== 2) return { invalid }
  const power = known.power ?? known.torque!.mul(known.speed!)
  const value =
    target === "power"
      ? power
      : power.div(target === "speed" ? known.torque! : known.speed!)
  const format = (v: Decimal, digits = 9) => {
    const n = v.toSignificantDigits(digits)
    return n.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: digits,
      notation: n.e < -5 || n.e >= 12 ? "scientific" : "standard",
    })
  }
  const output = value.div(factor(target))
  // Only carry a rounded plain decimal into the next pair of inputs.
  const carry = output.toSignificantDigits(12)
  const inUnit = (unit: string) =>
    format(power.div(units.power[unit]!)) + " " + unit
  return {
    invalid,
    result: format(output),
    nextInput: carry.e >= -5 && carry.e < 12 ? format(carry, 12) : "",
    mechanical: inUnit("hp"),
    metric: inUnit("PS"),
    kw: inUnit("kW"),
  }
}
