/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const periods = { monthly: 12, weekly: 52, annual: 1 }
export type Period = keyof typeof periods
export const blank = {
  price: "",
  rent: "",
  fees: "",
  vacancy: "",
  expenses: "",
}
export const example = {
  price: "240000",
  rent: "1500",
  fees: "10000",
  vacancy: "5",
  expenses: "3600",
}
export type Field = keyof typeof blank
const D = Decimal.clone({ precision: 44 })

export function calculate(input: typeof blank, period: Period, lang: string) {
  const errors = new Set<Field>()
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return null
    const parsed =
      text.length > 32 || /e/i.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: false })
    if (
      parsed?.kind === "valid" &&
      /^[+-]?\d{0,12}(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      const n = new D(parsed.value)
      if (
        n.gte(0) &&
        (key !== "price" || !n.isZero()) &&
        (key !== "vacancy" || n.lte(100))
      )
        return n.abs()
    }
    errors.add(key)
    return null
  }
  const price = read("price"),
    rent = read("rent")
  const fees = read("fees") ?? 0,
    vacancy = read("vacancy") ?? 0,
    expenses = read("expenses") ?? new D(0)
  if (errors.size || !price || !rent) return { errors, result: null }
  const scheduled = rent.mul(periods[period])
  const loss = scheduled.mul(vacancy).div(100).toDecimalPlaces(2)
  const collected = scheduled.minus(loss)
  const income = collected.minus(expenses)
  const cost = price.plus(fees)
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const amount = (value: Decimal) =>
    money.format(value.toFixed(2) as `${number}`)
  function percent(value: Decimal) {
    // Preserve the sign of small losses that would otherwise display as zero.
    const tiny = !value.isZero() && value.abs().lt("0.00005")
    return new Intl.NumberFormat(lang, {
      style: "percent",
      ...(tiny
        ? { maximumSignificantDigits: 2 }
        : { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    }).format(
      (tiny
        ? value.toSignificantDigits(2).toFixed()
        : value.toFixed(4)) as `${number}`
    )
  }
  return {
    errors,
    result: {
      gross: percent(scheduled.div(price)),
      net: percent(income.div(cost)),
      scheduled: amount(scheduled),
      loss: amount(loss),
      collected: amount(collected),
      expenses: amount(expenses),
      income: amount(income),
      cost: amount(cost),
    },
  }
}
