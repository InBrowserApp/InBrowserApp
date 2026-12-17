/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })
export const fields = ["shares", "price", "fee"] as const
export type Purchase = Record<(typeof fields)[number], string>
export type Sale = { sell: string; sellFee: string }
export const outputs = [
  "profit",
  "return",
  "net",
  "even",
  "average",
  "cost",
  "total",
] as const

function read(raw: string, lang: string) {
  const text = raw.trim()
  if (!text) return undefined
  if (text.length > 20 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const n = new D(parsed.value)
  return n.lt(0) || n.gte(1e12) || n.decimalPlaces() > 6 ? null : n
}

export function calculate(rows: Purchase[], sale: Sale, lang: string) {
  let total = new D(0),
    cost = new D(0)
  const invalid = new Set<string>()
  const missing = new Set<string>()
  for (const [index, row] of rows.entries()) {
    if (fields.every((key) => !row[key].trim())) continue
    const shares = read(row.shares, lang),
      price = read(row.price, lang),
      fee = read(row.fee, lang)
    for (const [key, n] of Object.entries({ shares, price, fee })) {
      if (n === undefined && key !== "fee") missing.add(key + index)
      if (n === null || (key !== "fee" && n?.isZero())) invalid.add(key + index)
    }
    if (shares && price) {
      total = total.add(shares)
      cost = cost.add(shares.mul(price)).add(fee ?? 0)
    }
  }
  const sell = read(sale.sell, lang),
    sellFee = read(sale.sellFee, lang)
  if (sell === null) invalid.add("sell")
  if (sellFee === null) invalid.add("sellFee")
  const result: Partial<Record<(typeof outputs)[number], string>> = {}
  if (!invalid.size && !missing.size && total.gt(0)) {
    function format(n: Decimal, options: Intl.NumberFormatOptions = {}) {
      return new Intl.NumberFormat(lang, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 12,
        ...options,
      }).format(n.toFixed() as `${number}`)
    }
    const quote = { useGrouping: false, maximumFractionDigits: 6 }
    result.total = format(total, { minimumFractionDigits: 0 })
    result.cost = format(cost)
    result.average = format(cost.div(total), quote)
    result.even = format(
      cost
        .add(sellFee ?? 0)
        .div(total)
        .toDecimalPlaces(6, D.ROUND_CEIL),
      quote
    )
    if (sell) {
      const net = total.mul(sell).minus(sellFee ?? 0)
      const profit = net.minus(cost)
      const rate = profit.div(cost)
      result.net = format(net)
      result.profit = format(profit)
      result.return = new Intl.NumberFormat(lang, {
        style: "percent",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        notation:
          !rate.isZero() && rate.abs().lt("0.00005")
            ? "scientific"
            : "standard",
      }).format(rate.toFixed() as `${number}`)
    }
  }
  return { invalid, missing, result }
}
