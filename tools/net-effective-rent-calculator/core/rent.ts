/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const example = {
  amount: "2400",
  term: "12",
  free: "1",
  credit: "600",
  monthly: "",
  upfront: "",
}
export type Field = keyof typeof example
export type Known = "regular" | "average"
type Errors = Partial<
  Record<Field, "amountError" | "termError" | "freeError" | "creditError">
>

export function calculate(offer: typeof example, known: Known, lang: string) {
  const errors: Errors = {}
  function read(key: Field) {
    const raw = offer[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw)
      return key === "term" || key === "amount" ? undefined : new Decimal(0)
    const parsed = parseDecimalText(raw, lang, {
      allowGrouping: key !== "term" && key !== "free",
    })
    const text = parsed.kind === "valid" ? parsed.value : ""
    if (key === "term") {
      if (!/^\d+$/.test(text) || Number(text) < 1 || Number(text) > 600) {
        errors.term = "termError"
        return
      }
    } else if (!/^\d+(?:\.\d{0,2})?$/.test(text) || Number(text) > 1e9) {
      errors[key] = key === "free" ? "freeError" : "amountError"
      return
    }
    return new Decimal(text)
  }
  const amount = read("amount"),
    term = read("term"),
    free = read("free"),
    credit = read("credit"),
    monthly = read("monthly"),
    upfront = read("upfront")
  if (term && free?.gte(term)) errors.free = "freeError"
  if (
    !amount ||
    !term ||
    !free ||
    !credit ||
    !monthly ||
    !upfront ||
    errors.free
  )
    return { errors }
  const paid = term.minus(free)
  const rent =
    known === "regular" ? amount.times(paid).minus(credit) : amount.times(term)
  if (rent.lt(0)) {
    errors.credit = "creditError"
    return { errors }
  }
  const regular = known === "regular" ? amount : rent.plus(credit).div(paid)
  // Divide last so a repeating regular rate cannot shift a half-cent discount.
  const discount = amount.times(free).plus(credit)
  const savings =
    known === "regular" ? discount : discount.times(term).div(paid)
  const feeTotal = monthly.times(term).plus(upfront)
  const total = rent.plus(feeTotal)
  const fmt = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const format = (n: Decimal) => fmt.format(n.toFixed(2) as `${number}`)
  return {
    errors,
    result: {
      regular: format(regular),
      average: format(rent.div(term)),
      savings: format(savings),
      rent: format(rent),
      feeTotal: format(feeTotal),
      total: format(total),
      all: format(total.div(term)),
    },
  }
}
