import { Decimal } from "decimal.js"

import { parseDecimalText } from "@workspace/localized-number"

const Amount = Decimal.clone({ precision: 1000 })
export const zero = new Amount(0)

export type ItemDraft = {
  id: number
  description: string
  quantity: string
  unitPrice: string
}

export type InvoiceLine = {
  id: number
  description: string
  quantity: Decimal
  unitPrice: Decimal
}

export function parseAmount(input: string, lang: string) {
  const value = parseDecimalText(input, lang)
  return value.kind === "valid" ? new Amount(value.value) : null
}

export function readLine(item: ItemDraft, lang: string) {
  const description = item.description.trim()
  const quantity = parseAmount(item.quantity, lang)
  const unitPrice = parseAmount(item.unitPrice, lang)
  const validQuantity = quantity?.gt(0)
  const validPrice = unitPrice?.gte(0)

  return {
    started: Boolean(
      description ||
      item.unitPrice.trim() ||
      (item.quantity.trim() && !quantity?.eq(1))
    ),
    invalidQuantity: Boolean(item.quantity.trim() && !validQuantity),
    invalidPrice: Boolean(item.unitPrice.trim() && !validPrice),
    line:
      description && quantity && unitPrice && validQuantity && validPrice
        ? { id: item.id, description, quantity, unitPrice }
        : null,
  }
}

export function totalLines(
  items: readonly InvoiceLine[],
  rate: Decimal,
  places: number
) {
  const round = (value: Decimal) =>
    value.toDecimalPlaces(places, Decimal.ROUND_HALF_UP)
  const lines = items.map((item) => ({
    ...item,
    amount: round(item.quantity.times(item.unitPrice)),
  }))
  const subtotal = lines.reduce((sum, line) => sum.plus(line.amount), zero)
  const tax = round(subtotal.times(rate).div(100))
  return { lines, subtotal, tax, total: subtotal.plus(tax) }
}
