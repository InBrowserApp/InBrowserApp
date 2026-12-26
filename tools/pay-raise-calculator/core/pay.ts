/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const periods = ["annual", "monthly", "hourly"] as const
export type Period = (typeof periods)[number]
export type Mode = "rate" | "offer"
export type Field = "current" | Mode | "hours" | "weeks"
type ErrorKey =
  | "positive"
  | "amountError"
  | "rateError"
  | "hoursError"
  | "weeksError"
  | "tooLong"
const Amount = Decimal.clone({ precision: 50 })

export function calculate(
  input: Record<Field, string>,
  period: Period,
  mode: Mode,
  lang: string
) {
  const errors = new Map<Field, ErrorKey>()
  function read(key: Field, error: ErrorKey, min: number, max?: number) {
    const raw = input[key]
      .replace(/\p{Bidi_Control}/gu, "")
      .trim()
      .replace(/[０-９．，％＋－]/g, (c) => c.normalize("NFKC"))
      .replace("−", "-")
    if (!raw) return
    const parsed = parseDecimalText(
      key === "rate" ? raw.replace(/^([+-]?)[%٪]\s*|[%٪]$/, "$1") : raw,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind === "valid" &&
      /^[+-]?\d+(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      if (/^[+-]?\d{16}/.test(parsed.value)) {
        errors.set(key, "tooLong")
        return
      }
      const n = new Amount(parsed.value)
      if (n.gte(min) && (max === undefined || n.lte(max)))
        return n.isZero() ? new Amount(0) : n
    }
    errors.set(key, error)
    return undefined
  }
  const current = read("current", "positive", 0.01)
  const value =
    mode === "offer"
      ? read("offer", "amountError", 0)
      : read("rate", "rateError", -100)
  const hours =
    period === "hourly" ? read("hours", "hoursError", 0.01, 168) : null
  const weeks =
    period === "hourly" ? read("weeks", "weeksError", 0.01, 52) : null
  if (!current || !value || (period === "hourly" && (!hours || !weeks)))
    return { errors }

  const change =
    mode === "offer" ? value.minus(current) : current.times(value).div(100)
  const after = current.plus(change)
  const rate = change.div(current)
  const factor =
    hours && weeks ? hours.times(weeks) : period === "monthly" ? 12 : 1
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const tiny = new Intl.NumberFormat(lang, { maximumSignificantDigits: 2 })
  function display(n: Decimal, rounded: Decimal, formatter: Intl.NumberFormat) {
    return (
      (n.eq(rounded) ? "" : "≈ ") +
      formatter.format(rounded.toFixed() as `${number}`)
    )
  }
  function show(n: Decimal) {
    return n.abs().lt(0.01) && !n.isZero()
      ? display(n, n.toSD(2), tiny)
      : display(n, n.toDP(2), money)
  }
  const row = (key: Period, scale: Decimal.Value, divisor = 1) => {
    const format = (amount: Decimal) => show(amount.times(scale).div(divisor))
    return {
      key,
      before: format(current),
      after: format(after),
      change: format(change),
    }
  }
  const rows = [row("annual", factor), row("monthly", factor, 12)]
  if (period === "hourly") rows.unshift(row("hourly", 1))
  if (period === "monthly") rows.reverse()
  const small = rate.abs().lt("0.001")
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    ...(small ? { maximumSignificantDigits: 2 } : { maximumFractionDigits: 2 }),
  })
  return {
    errors,
    result: {
      rate: display(rate, small ? rate.toSD(2) : rate.toDP(4), percent),
      rows,
    },
  }
}
