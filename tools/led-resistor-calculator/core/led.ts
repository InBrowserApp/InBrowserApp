import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
const D = Decimal.clone({ precision: 50 })
const e24 = [
  10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56,
  62, 68, 75, 82, 91, 100,
]
export const fields = ["supply", "forward", "current", "count"] as const
type Field = (typeof fields)[number]
export type Values = Record<Field, string>
function read(raw: string, lang: string) {
  const text = raw
    .trim()
    .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
  if (text.length > 20 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? new D(parsed.value) : null
}

export function calculate(values: Values, lang: string) {
  const invalid: Field[] = []
  const input: Partial<Record<Field, Decimal>> = {}
  for (const k of fields) {
    if (!values[k].trim()) continue
    const n = read(values[k], lang)
    if (
      !n ||
      n.lte(0) ||
      (k === "supply" && n.gt(24)) ||
      (k === "current" && n.gt(30)) ||
      (k === "count" && !n.isInteger())
    )
      invalid.push(k)
    else input[k] = n
  }
  if (invalid.length) return { invalid, error: "invalid" } as const
  const { supply, forward, current, count } = input
  if (!supply || !forward || !current || !count) return { invalid }
  const drop = supply.minus(forward.mul(count))
  if (drop.lte(0))
    return {
      invalid: ["supply", "forward", "count"] as Field[],
      error: "low",
    } as const
  const millivolts = drop.mul(1000)
  const ideal = millivolts.div(current)
  // Include 100 to round the gap after 91 up to the next decade.
  const scale = new D(10).pow(ideal.e - 1)
  const standard = scale.mul(e24.find((n) => scale.mul(n).gte(ideal))!)
  // A value just above an E24 boundary can round back to it on screen.
  const rounded = ideal.toSignificantDigits(6)
  const above = ideal.gt(rounded) && e24.includes(rounded.div(scale).toNumber())
  const actual = millivolts.div(standard)
  const power = drop.mul(actual)
  function format(n: Decimal, unit: string) {
    return (
      n.toNumber().toLocaleString(lang, {
        useGrouping: false,
        maximumSignificantDigits: 6,
        notation: n.e < -4 || n.e >= 9 ? "scientific" : "standard",
      }) +
      " " +
      unit
    )
  }
  const ohms = (n: Decimal) =>
    n.gte(1e6)
      ? format(n.div(1e6), "MΩ")
      : n.gte(1000)
        ? format(n.div(1000), "kΩ")
        : format(n, "Ω")
  return {
    invalid,
    result: {
      standard: ohms(standard),
      ideal: (above ? "> " : "") + ohms(rounded),
      drop: format(drop, "V"),
      actual: format(actual, "mA"),
      power: format(power, "mW"),
    },
  }
}
