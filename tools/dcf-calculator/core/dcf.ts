/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

export const fields = [
  "cash",
  "growth",
  "rate",
  "terminal",
  "debt",
  "shares",
] as const
export type Field = (typeof fields)[number]
export type Inputs = Record<Field, string>
export const blank: Inputs = {
  cash: "",
  growth: "",
  rate: "",
  terminal: "",
  debt: "",
  shares: "",
}
export const example: Inputs = {
  cash: "100",
  growth: "0",
  rate: "10",
  terminal: "0",
  debt: "200",
  shares: "40",
}

// Allow for ten compounded years of 15-digit inputs before rounding for display.
const D = Decimal.clone({ precision: 400 })
export function calculate(input: Inputs, years: number, lang: string) {
  const errors: Partial<
    Record<Field, "positive" | "minimum" | "invalid" | "spread">
  > = {}
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const text = input[key].trim()
    if (!text) continue
    const parsed =
      text.length <= 48 &&
      text.replace(/\P{Nd}/gu, "").length <= 15 &&
      readCell(text, lang)
    if (!parsed) {
      errors[key] = "invalid"
      continue
    }
    const n = new D(parsed)
    if ((key === "cash" || key === "shares" || key === "rate") && n.lte(0))
      errors[key] = "positive"
    if ((key === "growth" || key === "terminal") && n.lte(-100))
      errors[key] = "minimum"
    if (!errors[key]) values[key] = n
  }
  const { cash, growth, rate, terminal, debt, shares } = values
  if (rate && terminal && rate.lte(terminal)) errors.terminal = "spread"
  if (!cash || !growth || !rate || !terminal || Object.keys(errors).length)
    return { errors }

  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const small = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 5,
    notation: "scientific",
  })
  const format = (n: Decimal) =>
    (!n.isZero() && n.abs().lt(0.01) ? small : money).format(
      n.toFixed() as `${number}`
    )
  const discount = rate.div(100).plus(1)
  const increase = growth.div(100).plus(1)
  let flow = cash,
    factor = new D(1),
    accumulated = new D(0)
  const rows = Array.from({ length: years }, () => {
    flow = flow.mul(increase)
    factor = factor.mul(discount)
    // Carry past flows to the same date so intermediate divisions cannot
    // turn exactly zero equity into a small positive or negative amount.
    accumulated = accumulated.mul(discount).plus(flow)
    return [format(flow), format(flow.div(factor))]
  })
  const spread = rate.minus(terminal)
  const denominator = factor.mul(spread)
  const tail = flow.mul(terminal.plus(100))
  const total = accumulated.mul(spread).plus(tail)
  const residual = total.minus(denominator.mul(debt ?? 0))
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  // Both stages are strictly positive, even if the rounded share hits an endpoint.
  const share = percent.format(tail.div(total).toFixed() as `${number}`)
  const weight =
    share === percent.format(0)
      ? "<" + percent.format(0.0001)
      : share === percent.format(1)
        ? ">" + percent.format(0.9999)
        : share
  return {
    errors,
    result: {
      enterprise: format(total.div(denominator)),
      equity: format(residual.div(denominator)),
      perShare: shares ? format(residual.div(denominator.mul(shares))) : "",
      negative: residual.lt(0),
      forecast: format(accumulated.div(factor)),
      continuing: format(tail.div(denominator)),
      weight,
      rows,
    },
  }
}
