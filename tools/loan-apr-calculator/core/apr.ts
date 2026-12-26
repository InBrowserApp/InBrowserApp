/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
export const fields = ["amount", "rate", "months", "fee"] as const
type Field = (typeof fields)[number]
export type Quote = Record<Field, string>
const D = Decimal.clone({ precision: 48 })
// Keep the payment fraction exact through exponentiation. Inverting a rounded
// annuity factor can move exact half-cent payments below the rounding boundary.
function installments(amount: Decimal, rate: Decimal, months: number) {
  if (rate.isZero()) return { payment: amount.div(months), interest: new D(0) }
  const principal = BigInt(amount.mul(100).toFixed())
  const p = BigInt(rate.mul(10000).toFixed())
  const q = 12000000n // monthly rate p/q, from annual percent with four decimals
  const n = BigInt(months)
  const growth = (q + p) ** n
  const numerator = principal * p * growth
  const denominator = q * (growth - q ** n)
  const money = (value: bigint) =>
    new D(value.toString()).div((denominator * 100n).toString())
  return {
    payment: money(numerator),
    interest: money(numerator * n - principal * denominator),
  }
}
// A perpetuity at payment/net is worth net. A finite stream is worth less.
function solve(payment: Decimal, net: Decimal, months: number) {
  let lo = new D(0),
    hi = payment.div(net)
  for (let i = 0; i < 72; i++) {
    const r = lo.plus(hi).div(2)
    const present = payment.mul(new D(1).minus(r.plus(1).pow(-months))).div(r)
    if (present.gt(net)) lo = r
    else hi = r
  }
  return lo.plus(hi).div(2)
}
export function calculate(input: Quote, lang: string) {
  const errors: Partial<
    Record<
      Field,
      "amountError" | "rateError" | "termError" | "feeError" | "netError"
    >
  > = {}
  function read(key: Field) {
    const text = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return key === "fee" ? new D(0) : undefined
    const parsed =
      text.length <= 32 && !/e/i.test(text)
        ? parseDecimalText(
            lang === "ar" ? text.replace(".", "٫") : text,
            lang === "th" ? "th-u-nu-thai" : lang,
            { allowGrouping: false }
          )
        : null
    const raw = parsed?.kind === "valid" ? parsed.value : ""
    const n = raw ? new D(raw) : null
    if (key === "months") {
      if (!n || raw.includes(".") || n.lt(1) || n.gt(600))
        errors[key] = "termError"
    } else if (key === "rate") {
      if (!n || n.lt(0) || n.gt(100) || /\.\d{5}/.test(raw))
        errors[key] = "rateError"
    } else if (!n || n.lt(0) || /\.\d{3}/.test(raw))
      errors[key] = key === "amount" ? "amountError" : "feeError"
    else if (key === "amount" && (n.isZero() || n.gt(1e12)))
      errors.amount = "amountError"
    return errors[key] ? undefined : n?.abs()
  }
  const amount = read("amount"),
    fee = read("fee"),
    term = read("months"),
    rate = read("rate")
  if (amount && fee && fee.gte(amount)) errors.fee = "netError"
  if (!amount || !fee || !term || !rate || errors.fee) return { errors }
  const net = amount.minus(fee)
  const months = term.toNumber()
  const { payment, interest } = installments(amount, rate, months)
  const monthly = fee.isZero() ? rate.div(1200) : solve(payment, net, months)
  return {
    errors,
    result: {
      apr: monthly.mul(12),
      effective: monthly.plus(1).pow(12).minus(1),
      payment,
      net,
      interest,
      cost: interest.plus(fee),
    },
  }
}
export function formatResults(
  result: NonNullable<ReturnType<typeof calculate>["result"]>,
  lang: string
) {
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const cash = (x: Decimal) => money.format(x.toFixed(2) as `${number}`)
  const percent = (x: Decimal) =>
    new Intl.NumberFormat(lang, {
      style: "percent",
      ...(x.gte(1e5)
        ? { notation: "scientific", maximumSignificantDigits: 6 }
        : x.gt(0) && x.lt("0.000001")
          ? { maximumSignificantDigits: 4 }
          : { maximumFractionDigits: 4 }),
    }).format(x.toNumber())
  return {
    apr: percent(result.apr),
    effective: percent(result.effective),
    net: cash(result.net),
    payment: cash(result.payment),
    interest: cash(result.interest),
    cost: cash(result.cost),
  }
}
