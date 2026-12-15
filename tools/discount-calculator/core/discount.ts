import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const Amount = Decimal.clone({ precision: 1000 })
const hundred = new Amount(100)

export function readPrice(text: string, lang: string) {
  const parsed = parseDecimalText(
    text.replace(/[０-９．，]/g, (ch) => ch.normalize("NFKC")),
    lang
  )
  if (parsed.kind !== "valid") return null
  const value = new Amount(parsed.value)
  return value.gte(0) ? value : null
}

export function readRate(text: string, lang: string) {
  // Percent signs can precede the number (e.g. Turkish) or follow it.
  const number = text
    .replace(/[\u061c\u200e\u200f]/g, "")
    .trim()
    .replace(/^[%％٪]|[%％٪]$/u, "")
  const value = readPrice(number, lang)
  return value?.lte(100) ? value : null
}

export function calculateDiscount(
  price: Decimal,
  discount: Decimal,
  extra: Decimal,
  places: number
) {
  const original = price.toDecimalPlaces(places)
  const remaining = hundred.minus(discount)
  const percent = discount.plus(remaining.times(extra).div(100))
  const pay = original
    .times(hundred.minus(percent))
    .div(100)
    .toDecimalPlaces(places)
  return { pay, save: original.minus(pay), percent }
}
