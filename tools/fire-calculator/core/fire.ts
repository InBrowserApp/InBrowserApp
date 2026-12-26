/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 56 })
export const fields = [
  "spending",
  "saved",
  "deposit",
  "rate",
  "withdrawal",
] as const
export type Inputs = Record<(typeof fields)[number], string>
type Field = keyof Inputs
type ErrorKey =
  | "amountError"
  | "spendingError"
  | "rateError"
  | "withdrawalError"

function issue(key: Field, n: Decimal | null): ErrorKey | undefined {
  if (key === "rate")
    return n && n.gte(-10) && n.lte(20) ? undefined : "rateError"
  if (key === "withdrawal")
    return n && n.gt(0) && n.lte(100) ? undefined : "withdrawalError"
  if (!n || n.lt(0) || n.gte(1e12) || (key === "spending" && n.isZero()))
    return key === "spending" ? "spendingError" : "amountError"
  return undefined
}

// Solve B(n+1) = B(n) * (1+r) + deposit for the first month at or above target.
function timeline(
  target: Decimal,
  saved: Decimal,
  deposit: Decimal,
  rate: Decimal
) {
  if (saved.gte(target)) return "reached"
  if (rate.isZero())
    return deposit.isZero()
      ? "never"
      : target.minus(saved).div(deposit).ceil().toNumber()
  const growth = rate.div(100).plus(1).pow(new D(1).div(12))
  const r = growth.minus(1)
  const start = saved.times(r).plus(deposit)
  const end = target.times(r).plus(deposit)
  // With losses, the portfolio can approach a ceiling without ever reaching it.
  if (start.lte(0) || end.lte(0)) return "never"
  // Discard residual digits from the monthly root at exact anniversaries.
  return end
    .div(start)
    .ln()
    .div(growth.ln())
    .toDecimalPlaces(30)
    .ceil()
    .toNumber()
}

export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const text = input[key].replace(/\p{Bidi_Control}/gu, "").trim()
    if (!text) continue
    const raw = text
      .replace(/[０-９．，％＋－]/g, (c) => c.normalize("NFKC"))
      .replace("−", "-")
    const isRate = key === "rate" || key === "withdrawal"
    const parsed =
      raw.length > 32
        ? null
        : parseDecimalText(
            isRate ? raw.replace(/^([+-]?)[%٪]\s*|[%٪]$/, "$1") : raw,
            lang === "th" ? "th-u-nu-thai" : lang,
            { allowGrouping: !isRate }
          )
    const n =
      parsed?.kind === "valid" && /^[+-]?\d+(?:\.\d{0,2})?$/.test(parsed.value)
        ? new D(parsed.value)
        : null
    const error = issue(key, n)
    if (error) errors[key] = error
    else values[key] = n!
  }
  const { spending, saved, deposit, rate, withdrawal } = values
  if (!spending || !saved || !deposit || !rate || !withdrawal) return { errors }
  const target = spending.times(1200).div(withdrawal)
  const months = timeline(target, saved, deposit, rate)
  const amount = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const show = (value: Decimal) =>
    amount.format(value.toFixed(2, D.ROUND_CEIL) as `${number}`)
  const fraction = saved.times(withdrawal).div(spending.times(1200))
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  const progress =
    fraction.gt(0) && fraction.lt(0.0001)
      ? "<" + percent.format(0.0001)
      : percent.format(fraction.toFixed(4, D.ROUND_DOWN) as `${number}`)
  return {
    errors,
    result: {
      months:
        typeof months === "number" && months > 1200
          ? ("long" as const)
          : months,
      target: show(target),
      gap: show(D.max(0, target.minus(saved))),
      progress,
    } as const,
  }
}
