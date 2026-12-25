import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 50 })
export const fields = ["voltage", "current", "length", "size"] as const
type Field = (typeof fields)[number]
export type Values = Record<Field, string> & {
  lengthUnit: "m" | "ft"
  sizeUnit: "mm²" | "AWG"
  gauge: string
  material: "copper" | "aluminum"
}
export const gauges = Array.from({ length: 44 }, (_, index) =>
  index < 4 ? `${4 - index}/0` : String(index - 3)
)

function gaugeArea(gauge: string) {
  const n = gauges.indexOf(gauge) - 3
  const diameter = 0.127 * 92 ** ((36 - n) / 39)
  return new D((Math.PI * diameter ** 2) / 4)
}

export function calculate(values: Values, lang: string) {
  const invalid: Field[] = []
  const numbers: Partial<Record<Field, Decimal>> = {}
  for (const k of fields) {
    if (k === "size" && values.sizeUnit === "AWG") {
      numbers.size = gaugeArea(values.gauge)
      continue
    }
    const text = values[k].trim()
    if (!text) continue
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed.kind !== "valid" || text.length > 20 || /e/i.test(text)) {
      invalid.push(k)
      continue
    }
    const n = new D(parsed.value)
    if (n.lt(0) || (k !== "current" && n.isZero())) invalid.push(k)
    else numbers[k] = n.abs() // Normalize signed zero.
  }
  const { voltage, current, length, size } = numbers
  if (!voltage || !current || !length || !size) return { invalid }
  const meters = values.lengthUnit === "ft" ? length.mul("0.3048") : length
  const rho = values.material === "copper" ? "0.01724" : "0.02826"
  const loop = meters.mul(2).mul(rho)
  const drop = loop.mul(current).div(size)
  if (drop.gte(voltage)) return { invalid, excess: true }
  function format(n: Decimal, unit: string) {
    return (
      n.toNumber().toLocaleString(lang, {
        maximumSignificantDigits: 6,
        useGrouping: false,
        notation: n.e < -5 || n.e >= 9 ? "scientific" : "standard",
      }) +
      " " +
      unit
    )
  }
  const percent = drop.div(voltage).mul(100).toSignificantDigits(6)
  const share = (percent.eq(100) ? "< " : "") + format(percent, "%")
  return {
    invalid,
    result: {
      drop: `${format(drop, "V")} (${share})`,
      load: format(voltage.minus(drop), "V"),
      loss: format(current.mul(drop), "W"),
      resistance: format(loop.div(size), "Ω"),
      area: format(size, "mm²"),
    },
  }
}
