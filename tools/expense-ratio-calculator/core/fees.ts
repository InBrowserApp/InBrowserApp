/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 60 })
export const funds = ["a", "b"] as const
export const investment = ["initial", "monthly", "rate", "years"] as const
export type Field = (typeof investment)[number] | (typeof funds)[number]
export type InputValues = Record<Field, string>
type Issue =
  | "invalid"
  | "zero"
  | "amountError"
  | "rateError"
  | "feeError"
  | "yearsError"

export function calculate(input: InputValues, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const text = input[key]
      .trim()
      .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
      .replaceAll("−", "-")
      .replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 15))
      .replace(/[०-९๐-๙]/g, (d) =>
        String("०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙".indexOf(d) % 10)
      )
    if (!text) return
    const parsed =
      text.length <= 32 && !/e/i.test(text)
        ? parseDecimalText(text, lang, { allowGrouping: false })
        : null
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key === "years") {
      if (!n.isInteger() || n.lt(1) || n.gt(60)) errors[key] = "yearsError"
    } else if (key === "initial" || key === "monthly") {
      if (n.lt(0) || n.gt(1e12) || n.dp() > 2) errors[key] = "amountError"
    } else if (key === "rate") {
      if (n.lte(-100) || n.gt(100) || n.dp() > 4) errors[key] = "rateError"
    } else if (n.lt(0) || n.gt(10) || n.dp() > 4) errors[key] = "feeError"
    return errors[key] ? undefined : n
  }
  const initial = read("initial"),
    monthly = read("monthly"),
    rate = read("rate"),
    years = read("years"),
    a = read("a"),
    b = read("b")
  if (initial?.isZero() && monthly?.isZero()) errors.initial = "zero"
  if (!initial || !monthly || !rate || !years || !a || !b || errors.initial)
    return { errors, result: null }
  const months = years.toNumber() * 12
  const growth = rate.div(100).plus(1).pow(new D(1).div(12))
  // Discard tiny root approximation errors before rounding half-cent ties.
  const cents = (amount: Decimal) =>
    amount.toSignificantDigits(45).toDecimalPlaces(2)
  const project = (expense: Decimal) => {
    const feeRate = expense.div(1200)
    let balance = initial,
      paid = new D(0)
    for (let i = 0; i < months; i++) {
      const gross = balance.mul(growth)
      const charge = gross.mul(feeRate)
      paid = paid.plus(charge)
      balance = gross.minus(charge).plus(monthly)
    }
    return { ending: cents(balance), paid: cents(paid) }
  }
  const baseline = project(new D(0)).ending
  const formatter = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: Decimal) => formatter.format(n.toFixed(2) as `${number}`)
  function summarize(fund: ReturnType<typeof project>, fee: Decimal) {
    return {
      ratio: (fee.div(100).toNumber() || 0).toLocaleString(lang, {
        style: "percent",
        maximumFractionDigits: 4,
      }),
      ending: money(fund.ending),
      paid: money(fund.paid),
      impact: money(baseline.minus(fund.ending)),
    }
  }
  const first = project(a),
    second = project(b)
  const difference = first.ending.minus(second.ending)
  const higher = difference.isZero()
    ? null
    : difference.gt(0)
      ? ("a" as const)
      : ("b" as const)
  return {
    errors,
    result: {
      higher,
      gap: money(difference.abs()),
      contributed: money(initial.plus(monthly.mul(months))),
      baseline: money(baseline),
      a: summarize(first, a),
      b: summarize(second, b),
    },
  }
}
