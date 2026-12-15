/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["goal", "start", "years", "months", "rate"] as const
export type Field = (typeof fields)[number]
type ErrorKey =
  | "goalError"
  | "amountError"
  | "rateError"
  | "timeError"
  | "invalid"

export function calculate(input: Record<Field, string>, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field, places: number, maximum: number, error: ErrorKey) {
    const text = input[key].trim().replaceAll("−", "-")
    if (!text) return 0n
    const parsed = /[eE]/.test(text)
      ? null
      : parseDecimalText(text, lang, { allowGrouping: key !== "rate" })
    if (parsed?.kind !== "valid") {
      errors[key] = key === "rate" ? "rateError" : "invalid"
      return 0n
    }
    const [whole, fraction = ""] = parsed.value.split(".")
    if (
      Number(parsed.value) < 0 ||
      Number(parsed.value) > maximum ||
      fraction.length > places
    ) {
      errors[key] = error
      return 0n
    }
    return BigInt(whole + fraction.padEnd(places, "0"))
  }
  const goal = read("goal", 2, 999_999_999_999.99, "amountError")
  const start = read("start", 2, 999_999_999_999.99, "amountError")
  const rate = read("rate", 4, 100, "rateError")
  const n =
    read("years", 0, 100, "timeError") * 12n +
    read("months", 0, 1200, "timeError")
  if (input.goal.trim() && !goal && !errors.goal) errors.goal = "goalError"
  if (
    n > 1200n ||
    (!n &&
      (input.years.trim() || input.months.trim()) &&
      !errors.years &&
      !errors.months)
  ) {
    errors[input.months.trim() ? "months" : "years"] = "timeError"
  }
  if (!goal || !n || Object.keys(errors).length) return { errors, result: null }

  // Keep both growth factors over a shared denominator. Exact cents avoid
  // rounding a deposit up by another cent at an exact annuity boundary.
  const scale = 1200n * 10000n // annual percent with four fractional digits
  const denominator = rate ? scale ** n : 1n
  const growth = rate ? (scale + rate) ** n : 1n
  const annuity = rate ? ((growth - denominator) * scale) / rate : n
  const gap = goal * denominator - start * growth
  const monthly = gap > 0n ? (gap + annuity - 1n) / annuity : 0n
  const deposits = monthly * n
  const balance =
    (start * growth + monthly * annuity + denominator / 2n) / denominator
  const formatter = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  function money(cents: bigint) {
    return formatter.format(`${cents}e-2` as `${number}`)
  }
  return {
    errors,
    result: {
      monthly: money(monthly),
      deposits: money(deposits),
      interest: money(balance - start - deposits),
      balance: money(balance),
      covered: monthly === 0n,
    },
  }
}
