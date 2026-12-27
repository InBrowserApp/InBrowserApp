/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 56 })
export const periods = { annual: 1, semiannual: 2, quarterly: 4, monthly: 12 }
export const fields = [
  "shares",
  "price",
  "dividend",
  "frequency",
  "priceGrowth",
  "dividendGrowth",
  "years",
] as const
type Field = Exclude<(typeof fields)[number], "frequency">
export type Entries = Record<Field, string> & {
  frequency: keyof typeof periods
}
type ErrorKey = "positive" | "nonnegative" | "rate" | "duration"

function issue(key: Field, n: Decimal | null): ErrorKey | undefined {
  if (key === "years")
    return n?.isInteger() && n.gte(1) && n.lte(100) ? undefined : "duration"
  if (key === "priceGrowth" || key === "dividendGrowth")
    return n && n.gt(-100) && n.lte(100) ? undefined : "rate"
  if (key === "dividend") return n && n.gte(0) ? undefined : "nonnegative"
  return n?.gt(0) ? undefined : "positive"
}

export function calculate(input: Entries, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  const values: Partial<Record<Field, Decimal>> = {}
  for (const k of fields) {
    if (k === "frequency") continue
    const raw = input[k].trim().replace("−", "-")
    if (!raw) {
      if (k === "priceGrowth" || k === "dividendGrowth") values[k] = new D(0)
      continue
    }
    const parsed =
      raw.length > 24
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    const n =
      parsed?.kind === "valid" &&
      /^[+-]?\d{1,12}(?:\.\d{0,6})?$/.test(parsed.value)
        ? new D(parsed.value)
        : null
    const error = issue(k, n)
    if (error) errors[k] = error
    else values[k] = n!
  }
  const { shares, price, dividend, years, priceGrowth, dividendGrowth } = values
  if (
    !shares ||
    !price ||
    !dividend ||
    !years ||
    !priceGrowth ||
    !dividendGrowth
  )
    return { errors }
  const count = periods[input.frequency]
  const priceFactor = priceGrowth.div(100).plus(1)
  const step = priceFactor.pow(new D(1).div(count))
  const dividendFactor = dividendGrowth.div(100).plus(1)
  let units = shares,
    quote = price,
    annual = dividend,
    paid = new D(0)
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const quantity = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
  const small = new Intl.NumberFormat(lang, {
    notation: "scientific",
    maximumFractionDigits: 3,
  })
  // Discard guard digits from fractional purchases before rounding half cents.
  function format(value: Decimal) {
    const x = value.toSignificantDigits(44)
    if (x.e < -300) return x.toExponential(3)
    const valueText = x.toFixed() as `${number}`
    if (x.isZero() || x.abs().gte("0.005")) return money.format(valueText)
    return (x.abs().lt("0.000001") ? small : quantity).format(valueText)
  }
  const schedule = []
  for (let year = 1; year <= years.toNumber(); year++) {
    const closing = quote.times(priceFactor)
    let income = new D(0)
    for (let i = 1; i <= count; i++) {
      // Close each year at the exact annual price, avoiding drift from roots.
      quote = i === count ? closing : quote.times(step)
      const payment = units.times(annual).div(count)
      income = income.plus(payment)
      units = units.plus(payment.div(quote))
    }
    paid = paid.plus(shares.times(annual))
    const reinvest = units.times(quote)
    const cash = shares.times(quote).plus(paid)
    if (D.max(units, reinvest, cash, income).gte("1e30"))
      return { errors, large: true }
    schedule.push({
      year: year.toLocaleString(lang),
      units: quantity.format(
        units.toSignificantDigits(44).toFixed() as `${number}`
      ),
      payments: format(income),
      reinvest: format(reinvest),
      cash: format(cash),
    })
    annual = annual.times(dividendFactor)
  }
  const last = schedule.at(-1)!
  const difference = units.minus(shares).times(quote).minus(paid)
  return {
    errors,
    schedule,
    result: {
      reinvest: last.reinvest,
      cash: last.cash,
      difference: format(difference.toDecimalPlaces(20)),
      initial: format(shares.times(price)),
      endShares: last.units,
      paid: format(paid),
      income: last.payments,
    },
  }
}
