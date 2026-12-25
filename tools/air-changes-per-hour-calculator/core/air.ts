import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const foot = new D("0.3048").pow(3)
export const factors = {
  "m³/h": new D(1),
  CFM: foot.mul(60),
  "L/s": new D("3.6"),
}
type FlowUnit = keyof typeof factors
const dimensions = ["length", "width", "height"] as const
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

export function visibleFields({ room, solve }: Settings) {
  const size: readonly Field[] = room === "volume" ? ["volume"] : dimensions
  const known: Field = solve === "ach" ? "flow" : "target"
  return { size, known }
}
export function calculate(input: Values, settings: Settings, lang: string) {
  const { solve, unit, flowUnit } = settings
  const { size, known } = visibleFields(settings)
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
  const format = (value: Decimal, digits = 9) => {
    const n = value.toSignificantDigits(digits)
    return n.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: digits,
      notation: n.e < -5 || n.e >= 12 ? "scientific" : "standard",
    })
  }
  // Scientific notation is display-only. Keep carried inputs editable.
  const carry = (value: Decimal) => {
    const n = value.toSignificantDigits(12)
    return n.e >= -5 && n.e < 12 ? format(n, 12) : ""
  }
  const nextVolume = complete ? carry(volume) : ""
  if (!complete || !rate) return { invalid, nextVolume, nextRate: "" }
  const cubicMeters = unit === "m" ? volume : volume.mul(foot)
  const hourly =
    solve === "ach" ? rate.mul(factors[flowUnit]) : rate.mul(cubicMeters)
  const ach = hourly.div(cubicMeters)
  return {
    invalid,
    nextVolume,
    nextRate: carry(solve === "ach" ? ach : hourly.div(factors[flowUnit])),
    result: {
      volume: format(volume) + " " + unit + "³",
      ach: format(ach),
      flow: format(hourly),
      cfm: format(hourly.div(factors.CFM)),
      liters: format(hourly.div(factors["L/s"])),
    },
  }
}
