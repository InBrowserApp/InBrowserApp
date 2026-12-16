/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const examples = {
  metric: {
    length: "4",
    width: "3",
    height: "2.5",
    openings: "3",
    net: "32",
    coats: "2",
    coverage: "10",
    size: "5",
  },
  us: {
    length: "15",
    width: "12",
    height: "8",
    openings: "32",
    net: "700",
    coats: "2",
    coverage: "350",
    size: "1",
  },
}
export type Field = keyof typeof examples.metric
type ErrorKey = "invalid" | "positive" | "integer" | "deduction"
// Keep wall products and the can threshold precise before rounding.
const D = Decimal.clone({ precision: 96 })
export function estimate(
  input: Record<Field, string>,
  room: boolean,
  lang: string
) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return key === "openings" ? new D(0) : undefined
    const parsed =
      text.length > 12 || /[eE]/.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const value = new D(parsed.value)
    if (key === "coats") {
      if (!value.isInteger() || value.lte(0)) errors[key] = "integer"
    } else if (key === "openings") {
      if (value.lt(0)) errors[key] = "deduction"
    } else if (value.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : value
  }
  let net
  if (room) {
    const length = read("length"),
      width = read("width"),
      height = read("height"),
      openings = read("openings")
    if (length && width && height && openings) {
      const walls = length.plus(width).times(2).times(height)
      if (openings.gte(walls)) errors.openings = "deduction"
      else net = walls.minus(openings)
    }
  } else net = read("net")
  const coats = read("coats"),
    coverage = read("coverage"),
    size = read("size")
  const total = net && coats ? net.times(coats) : undefined
  const paint = total && coverage ? total.div(coverage) : undefined
  const cans =
    total && coverage && size
      ? total.div(coverage.times(size)).ceil()
      : undefined
  const normal = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 })
  function format(n: Decimal | undefined) {
    if (!n) return
    return (n.lt(0.01) ? small : normal).format(n.toFixed() as `${number}`)
  }
  return {
    errors,
    paint: format(paint),
    net: format(net),
    total: format(total),
    cans: format(cans),
  }
}
