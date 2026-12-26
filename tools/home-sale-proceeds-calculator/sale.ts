import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
export const example = {
  price: "400000",
  payoff: "240000",
  rate: "4",
  costs: "6000",
  credits: "2000",
  target: "150000",
}
export type Field = keyof typeof example
type ErrorKey = "number" | "tooLong" | "nonnegative" | "positive" | "rateError"
const D = Decimal.clone({ precision: 90 })
export function calculate(input: typeof example, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return new D(0)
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
    if (key === "price" && n.lte(0)) errors[key] = "positive"
    else if (key === "rate" && (n.lt(0) || n.gte(100)))
      errors[key] = "rateError"
    else if (n.lt(0)) errors[key] = "nonnegative"
    else return n.abs()
    return undefined
  }
  const price = read("price"),
    payoff = read("payoff"),
    rate = read("rate"),
    costs = read("costs"),
    credits = read("credits"),
    target = read("target")
  if (!price || !payoff || !rate || !costs || !credits) return { errors }
  const fixed = payoff.plus(costs).plus(credits)
  const fraction = rate.div(100)
  const required = target?.plus(fixed)
  // Round upwards only after solving for the price so the quote covers the target.
  const minimum = required?.gt(0)
    ? required
        .div(new D(1).minus(fraction))
        .toDecimalPlaces(2, Decimal.ROUND_CEIL)
    : undefined
  const sale = price.gt(0) ? price : minimum
  if (!sale) return { errors }
  const fee = sale.times(fraction)
  const total = fee.plus(fixed)
  const net = price.gt(0) ? price.minus(total) : undefined
  return {
    errors,
    result: { net, minimum, fee, total, payoff, costs, credits, target },
  }
}
