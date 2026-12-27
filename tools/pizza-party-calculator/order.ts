import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const initial = {
  adults: "",
  adultSlices: "3",
  kids: "",
  kidSlices: "2",
  cut: "8",
  price: "",
}
export const example = { ...initial, adults: "10", kids: "6", price: "16" }
export type Field = keyof typeof initial
type ErrorKey =
  | "count"
  | "whole"
  | "positive"
  | "nonnegative"
  | "number"
  | "tooLong"
  | "portions"
  | "missing"
const D = Decimal.clone({ precision: 60 })

export function calculate(input: typeof initial, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const text = input[key].trim()
    const count = key === "adults" || key === "kids"
    if (!text) return count ? new D(0) : undefined
    if (text.length > 12) {
      errors[key] = "tooLong"
      return undefined
    }
    const parsed = parseDecimalText(
      text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind !== "valid" || /e/i.test(parsed.value)) {
      errors[key] = "number"
      return undefined
    }
    const n = new D(parsed.value)
    if (count && (!n.isInteger() || n.lt(0))) errors[key] = "count"
    else if (key === "cut" && (!n.isInteger() || n.lte(0)))
      errors[key] = "whole"
    else if (key === "price" && n.lt(0)) errors[key] = "nonnegative"
    else if ((key === "adultSlices" || key === "kidSlices") && n.lte(0))
      errors[key] = "positive"
    else return n.abs()
    return undefined
  }
  const adults = read("adults"),
    kids = read("kids"),
    cut = read("cut"),
    price = read("price")
  function demand(
    count: Decimal | undefined,
    key: "adultSlices" | "kidSlices"
  ) {
    if (!count || count.isZero()) return count
    const average = read(key)
    if (!average) {
      errors[key] ??= "portions"
      return undefined
    }
    return count.times(average)
  }
  const a = demand(adults, "adultSlices"),
    b = demand(kids, "kidSlices")
  if (!adults || !kids) return { errors }
  const people = adults.plus(kids)
  if (people.isZero()) return { errors }
  if (!cut) errors.cut ??= "missing"
  if (!a || !b || !cut) return { errors }
  const needed = a.plus(b).ceil()
  const pizzas = needed.div(cut).ceil()
  const ordered = pizzas.times(cut)
  const total = price?.times(pizzas)
  return {
    errors,
    result: {
      people,
      pizzas,
      needed,
      ordered,
      spare: ordered.minus(needed),
      total,
      average: total?.div(people),
    },
  }
}
