import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const purchase = ["price", "value", "tax", "fees"] as const
export const charges = ["disposition", "mileage", "wear"] as const
export const fields = [...purchase, ...charges] as const
export type Field = (typeof fields)[number]
export type Entries = Record<Field, string>
export function calculate(input: Entries, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "positive">> = {}
  function read(k: Field) {
    const raw = input[k].trim()
    if (!raw) return new Decimal(0)
    const parsed =
      raw.length > 32
        ? null
        : parseDecimalText(
            raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
    if (parsed?.kind !== "valid" || /[eE]/.test(parsed.value)) {
      errors[k] = "invalid"
      return new Decimal(0)
    }
    const amount = new Decimal(parsed.value)
    if (amount.lt(0) || amount.gt(1e12) || amount.dp() > 2)
      errors[k] = "invalid"
    else if (k === "price" && amount.isZero()) errors[k] = "positive"
    return amount.abs()
  }
  const price = read("price"),
    value = read("value"),
    tax = read("tax"),
    fees = read("fees")
  const disposition = read("disposition"),
    mileage = read("mileage"),
    wear = read("wear")
  if (!input.price.trim() || !input.value.trim() || Object.keys(errors).length)
    return { errors, result: null }
  const buyCash = price.plus(tax).plus(fees)
  const returnCash = disposition.plus(mileage).plus(wear)
  const equity = value.minus(buyCash)
  const threshold = buyCash.minus(returnCash)
  const difference = value.minus(threshold)
  const number = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: Decimal) => number.format(n.toNumber())
  const outcome = difference.isZero()
    ? "tie"
    : difference.gt(0)
      ? "ahead"
      : "behind"
  return {
    errors,
    result: {
      outcome,
      amount: money(difference.abs()),
      buyCash: money(buyCash),
      returnCash: money(returnCash),
      equity: money(equity),
      threshold: money(threshold),
      negative: threshold.lt(0),
    },
  } as const
}
