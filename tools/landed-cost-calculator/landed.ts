import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
export const example = {
  quantity: "250",
  price: "8",
  lost: "5",
  freight: "265",
  duty: "120",
  other: "65",
}
export type Field = keyof typeof example
type ErrorKey = "number" | "tooLong" | "nonnegative" | "whole" | "lossError"
const D = Decimal.clone({ precision: 90 })
export function calculate(input: typeof example, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text)
      return key === "quantity" || key === "price" ? undefined : new D(0)
    if (text.length > 18) {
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
    if (key === "quantity" && (!n.isInteger() || n.lte(0)))
      errors[key] = "whole"
    else if (key === "lost" && (!n.isInteger() || n.lt(0)))
      errors[key] = "lossError"
    else if (n.lt(0)) errors[key] = "nonnegative"
    else return n.abs()
    return undefined
  }
  const quantity = read("quantity"),
    price = read("price"),
    lost = read("lost"),
    freight = read("freight"),
    duty = read("duty"),
    other = read("other")
  if (quantity && lost?.gte(quantity)) errors.lost = "lossError"
  if (
    !quantity ||
    !price ||
    !lost ||
    !freight ||
    !duty ||
    !other ||
    errors.lost
  )
    return { errors }
  const available = quantity.minus(lost)
  const goods = quantity.times(price)
  const fees = freight.plus(duty).plus(other)
  const total = goods.plus(fees)
  // Compare with the quote before rounding either per-unit cost.
  const increase = price.isZero()
    ? undefined
    : fees.plus(price.times(lost)).div(price.times(available))
  return {
    errors,
    result: {
      available,
      goods,
      fees,
      total,
      unit: total.div(available),
      before: lost.gt(0) ? total.div(quantity) : undefined,
      increase,
    },
  }
}
