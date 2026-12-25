/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const required = ["budget", "down", "rate", "years"] as const
export const optional = ["tax", "fees"] as const
export type Field = (typeof required)[number] | (typeof optional)[number]
type Issue = "invalid" | "amountError" | "noRoom" | "rateError" | "termError"
const D = Decimal.clone({ precision: 48 })
// Four decimal places in an annual percentage, converted to a monthly fraction.
const scale = 12_000_000n
function fixed(value: Decimal, digits: number) {
  return BigInt(value.toFixed(digits).replace(".", ""))
}
function roundCents(n: bigint, d: bigint) {
  return (2n * n + d) / (2n * d)
}

export function calculate(input: Record<Field, string>, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replaceAll("−", "-")
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
    if (!raw) return
    const parsed =
      raw.length > 32 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key === "years") {
      if (!n.isInteger() || n.lt(1) || n.gt(50)) errors[key] = "termError"
    } else if (key === "rate" || key === "tax") {
      if (n.lt(0) || n.gt(100) || n.dp() > 4) errors[key] = "rateError"
    } else if (n.lt(0) || n.gt(1e12) || n.dp() > 2) errors[key] = "amountError"
    if (errors[key]) return
    return n
  }
  const limit = read("budget")
  const deposit = read("down")
  const interest = read("rate")
  const years = read("years")
  const property = read("tax")
  const monthlyFees = read("fees")
  if (!limit || !deposit || !interest || !years || Object.keys(errors).length)
    return { errors, result: null }
  const budget = fixed(limit, 2)
  const down = fixed(deposit, 2)
  const fees = monthlyFees ? fixed(monthlyFees, 2) : 0n
  const tax = property ? fixed(property, 4) : 0n
  const months = BigInt(years.toNumber() * 12)
  const remaining = (budget - fees) * scale - down * tax
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (cents: bigint) =>
    currency.format(new D(cents.toString()).div(100).toFixed(2) as `${number}`)
  const scalePower = scale ** months
  function estimate(rate: bigint) {
    // Keep the annuity factor rational so rounding down never loses a cent at an exact limit.
    const growth = (scale + rate) ** months
    const numerator = rate === 0n ? scale : rate * growth
    const denominator = rate === 0n ? months : growth - scalePower
    const loan = (remaining * denominator) / (numerator + tax * denominator)
    function breakdown(amount: bigint) {
      const price = amount + down
      return {
        loan: amount,
        price,
        payment: roundCents(amount * numerator, denominator * scale),
        monthlyTax: roundCents(price * tax, scale),
      }
    }
    const costs = breakdown(loan)
    // Two exact half-cent items can round up together and exceed the visible budget.
    return costs.payment + costs.monthlyTax + fees > budget
      ? breakdown(loan - 1n)
      : costs
  }
  const rate = fixed(interest, 4)
  const base = estimate(rate)
  if (base.loan <= 0n) {
    errors.budget = "noRoom"
    return { errors, result: null }
  }
  const comparison = [rate - 10000n, rate + 10000n]
    .filter((r) => r >= 0n && r <= 1000000n)
    .map((r) => ({ r, scenario: estimate(r) }))
    .filter(({ scenario }) => scenario.loan > 0n)
    .map(({ r, scenario }) => ({
      rate: (Number(r) / 1e6).toLocaleString(lang, {
        style: "percent",
        maximumFractionDigits: 4,
      }),
      price: money(scenario.price),
    }))
  return {
    errors,
    result: {
      price: money(base.price),
      loan: money(base.loan),
      down: money(down),
      payment: money(base.payment),
      monthlyTax: money(base.monthlyTax),
      fees: money(fees),
    },
    comparison,
  }
}
