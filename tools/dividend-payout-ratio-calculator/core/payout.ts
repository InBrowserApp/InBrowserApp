/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

export const blank = { dividend: "", earnings: "" }
export type Field = keyof typeof blank
export type Mode = "share" | "total"
export function example(mode: Mode, lang: string) {
  return mode === "share"
    ? { dividend: new Intl.NumberFormat(lang).format(1.5), earnings: "5" }
    : { dividend: "150000", earnings: "500000" }
}
const D = Decimal.clone({ precision: 64 })
export function calculate(input: typeof blank, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "negative">> = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return
    const raw =
      text.length <= 48 &&
      text.replace(/\P{Nd}/gu, "").length <= 15 &&
      readCell(text, lang)
    if (!raw) {
      errors[key] = "invalid"
      return
    }
    const value = new D(raw)
    if (key === "dividend" && value.lt(0)) {
      errors[key] = "negative"
      return
    }
    return value.isZero() ? new D(0) : value
  }
  const dividend = read("dividend"),
    earnings = read("earnings")
  if (!dividend || !earnings) return { errors }
  const balance = earnings.minus(dividend)
  const amount = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 15,
  }).format(balance.toFixed() as `${number}`)
  if (earnings.lte(0))
    return { errors, result: { amount, note: "loss" as const } }
  // Keep ratios on the right side of 0%, 100% and 1× after rounding.
  function ratio(n: Decimal, percent = true) {
    const rounded = n.toDecimalPlaces(percent ? 4 : 2)
    const value =
      rounded.isZero() && !n.isZero() ? n.toSignificantDigits(2) : rounded
    const mark = rounded.eq(1) && !n.eq(1) ? (n.lt(1) ? "<" : ">") : ""
    const format = new Intl.NumberFormat(lang, {
      style: percent ? "percent" : "decimal",
      ...(rounded.isZero()
        ? { maximumSignificantDigits: 2 }
        : { maximumFractionDigits: 2 }),
    })
    return (
      mark +
      format.format(value.toFixed() as `${number}`) +
      (percent ? "" : "×")
    )
  }
  const note = dividend.isZero()
    ? ("none" as const)
    : balance.lt(0)
      ? ("above" as const)
      : undefined
  return {
    errors,
    result: {
      amount,
      note,
      payout: ratio(dividend.div(earnings)),
      retention: ratio(balance.div(earnings)),
      cover: dividend.isZero()
        ? undefined
        : ratio(earnings.div(dividend), false),
    },
  }
}
