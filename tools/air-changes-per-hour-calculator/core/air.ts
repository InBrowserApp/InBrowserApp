import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const foot = new D("0.3048").pow(3)
export const factors = {
  "m³/h": new D(1),
  CFM: foot.mul(60),
  "L/s": new D("3.6"),
}
export type FlowUnit = keyof typeof factors
export const dimensions = ["length", "width", "height"] as const
export type Field = (typeof dimensions)[number] | "volume" | "flow" | "target"
export type Values = Record<Field, string>
export type Settings = {
  solve: "ach" | "flow"
  room: "dimensions" | "volume"
  unit: "m" | "ft"
  flowUnit: FlowUnit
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
  input: Values,
  { solve, room, unit, flowUnit }: Settings,
  lang: string
) {
  const size: Field[] = room === "volume" ? ["volume"] : [...dimensions]
  const known = solve === "ach" ? "flow" : "target"
  const invalid: Field[] = []
  function number(k: Field) {
    if (!input[k].trim()) return
    const n = read(input[k], lang)
    if (!n || (k === known ? n.lt(0) : n.lte(0))) {
      invalid.push(k)
      return
    }
    return n.abs()
  }
  let volume = new D(1)
  let complete = true
  for (const k of size) {
    const value = number(k)
    if (value) volume = volume.mul(value)
    else complete = false
  }
  const rate = number(known)
  if (!complete || !rate) return { invalid }
  const cubicMeters = unit === "m" ? volume : volume.mul(foot)
  const hourly =
    solve === "ach" ? rate.mul(factors[flowUnit]) : rate.mul(cubicMeters)
  const format = (value: Decimal) => {
    const n = value.toSignificantDigits(9)
    return n.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 9,
      notation: n.e < -5 || n.e >= 12 ? "scientific" : "standard",
    })
  }
  return {
    invalid,
    result: {
      volume: format(volume) + " " + unit + "³",
      ach: format(hourly.div(cubicMeters)),
      flow: format(hourly),
      cfm: format(hourly.div(factors.CFM)),
      liters: format(hourly.div(factors["L/s"])),
    },
  }
}
