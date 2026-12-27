import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
const D = Decimal.clone({ precision: 44 })
const piOverFour = D.acos(-1).div(4)
const poundForce = new D("0.45359237").times("9.80665")
const inchArea = new D("25.4").pow(2)
const diameter = { mm: 1, in: 25.4 }
export const units = {
  bore: diameter,
  rod: diameter,
  pressure: { bar: 0.1, MPa: 1, psi: poundForce.div(inchArea) },
}
export type Field = keyof typeof units
export type Inputs = {
  [K in Field]: { value: string; unit: keyof (typeof units)[K] }
}
export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<Field, "positive" | "nonnegative" | "order">> =
    {}
  function read(key: Field) {
    const raw = input[key].value
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const factor: Record<string, Decimal.Value> = units[key]
    if (raw.length <= 16 && !/e/i.test(raw)) {
      const parsed = parseDecimalText(
        lang === "ar" ? raw.replace(".", "٫") : raw,
        lang,
        { allowGrouping: false }
      )
      if (parsed.kind === "valid") {
        const n = new D(parsed.value)
        if (n.gt(0) || (key === "pressure" && n.isZero()))
          return n.abs().times(factor[input[key].unit]!)
      }
    }
    errors[key] = key === "pressure" ? "nonnegative" : "positive"
    return
  }
  const bore = read("bore")
  const rod = read("rod")
  const pressure = read("pressure")
  if (bore && rod && rod.gte(bore)) errors.rod = "order"
  if (!bore || !rod || !pressure || errors.rod) return { errors }
  // Pressure in MPa times area in mm² gives newtons.
  const direction = (area: Decimal) => {
    const force = area.times(pressure)
    return {
      area: input.bore.unit === "in" ? area.div(inchArea) : area,
      kn: force.div(1000),
      lbf: force.div(poundForce),
    }
  }
  return {
    errors,
    result: {
      push: direction(bore.pow(2).times(piOverFour)),
      pull: direction(bore.minus(rod).times(bore.plus(rod)).times(piOverFour)),
      ratio: rod.div(bore).toNumber(),
    },
  }
}
