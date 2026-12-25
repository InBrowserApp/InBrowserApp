/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export type System = "metric" | "us"
export function example(system: System, lang: string) {
  const local = (n: number) => n.toLocaleString(lang)
  return system === "metric"
    ? {
        length: "6",
        height: "2",
        openings: local(1.2),
        width: "215",
        rise: "65",
        joint: "10",
        waste: "5",
      }
    : {
        length: "20",
        height: "8",
        openings: "16",
        width: local(7.625),
        rise: local(2.25),
        joint: local(0.375),
        waste: "5",
      }
}
type Plan = ReturnType<typeof example>
export type Field = keyof Plan
type Errors = Partial<
  Record<Field, "positive" | "negative" | "invalid" | "deduct">
>

// Leave enough precision for products of 12-character inputs at whole-brick boundaries.
const D = Decimal.clone({ precision: 96 })
export function estimate(plan: Plan, system: System, lang: string) {
  const errors: Errors = {}
  function read(key: Field) {
    const text = plan[key].trim()
    const optional = key === "openings" || key === "waste"
    if (!text) return optional ? new D(0) : undefined
    const parsed =
      text.length > 12 || /[eE]/.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const value = new D(parsed.value)
    if (optional || key === "joint") {
      if (value.lt(0)) errors[key] = "negative"
    } else if (value.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : value
  }
  const length = read("length"),
    height = read("height"),
    openings = read("openings")
  const width = read("width"),
    rise = read("rise"),
    joint = read("joint"),
    waste = read("waste")
  const net =
    length && height && openings
      ? length.times(height).minus(openings)
      : undefined
  if (net?.lte(0)) errors.openings = "deduct"
  if (!net || errors.openings || !width || !rise || !joint || !waste)
    return { errors }
  const moduleArea = width.plus(joint).times(rise.plus(joint))
  const square = system === "metric" ? 1000000 : 144
  const area = net.times(square)
  const normal = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 })
  function format(value: Decimal) {
    return (value.lt(0.01) ? small : normal).format(
      value.toFixed() as `${number}`
    )
  }
  return {
    errors,
    result: {
      order: format(
        area.times(waste.plus(100)).div(moduleArea.times(100)).ceil()
      ),
      bare: format(area.div(moduleArea).ceil()),
      net: format(net),
      density: format(new D(square).div(moduleArea)),
    },
  }
}
