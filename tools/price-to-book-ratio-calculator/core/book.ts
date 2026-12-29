/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

export const blank = { price: "", book: "", equity: "", shares: "" }
export const examples = {
  share: { ...blank, price: "30", book: "20" },
  total: { ...blank, price: "30", equity: "100", shares: "5" },
}
export type Mode = keyof typeof examples
export type Field = keyof typeof blank
// Allow three 48-character inputs to span opposite scales, plus guard digits for division.
const D = Decimal.clone({ precision: 192 })

export function calculate(input: typeof blank, mode: Mode, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "positive">> = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return
    const raw = text.length <= 48 && readCell(text, lang)
    const n = raw ? new D(raw) : undefined
    if (!n || n.sd() > 15) {
      errors[key] = "invalid"
      return
    }
    if ((key === "price" || key === "shares") && n.lte(0)) {
      errors[key] = "positive"
      return
    }
    return n
  }
  const price = read("price")
  const equity = read(mode === "share" ? "book" : "equity")
  const shares = mode === "share" ? new D(1) : read("shares")
  if (!price || !equity || !shares) return { errors }
  const book = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 15,
    useGrouping: false,
  }).format(equity.div(shares).toFixed() as `${number}`)
  if (equity.lte(0))
    return {
      errors,
      result: {
        book,
        note: equity.isZero() ? ("zero" as const) : ("negative" as const),
      },
    }
  // Compare totals before division so even a small premium survives BVPS rounding.
  const market = price.times(shares)
  const gap = market.minus(equity)
  const kind = gap.isZero()
    ? ("difference" as const)
    : gap.gt(0)
      ? ("premium" as const)
      : ("discount" as const)
  function format(value: Decimal, percent: boolean) {
    // Below 0.1× or 0.1%, two decimal places can double a small result.
    const small = value.lt(percent ? 0.001 : 0.1)
    const formatter = new Intl.NumberFormat(lang, {
      style: percent ? "percent" : "decimal",
      ...(small
        ? { maximumSignificantDigits: 2 }
        : { maximumFractionDigits: 2 }),
    })
    const text = formatter.format(value.toFixed() as `${number}`)
    const mark =
      !value.eq(1) && text === formatter.format(1)
        ? value.lt(1)
          ? "<"
          : ">"
        : ""
    return mark + text + (percent ? "" : "×")
  }
  return {
    errors,
    result: {
      book,
      kind,
      ratio: format(market.div(equity), false),
      difference: format(gap.abs().div(equity), true),
    },
  }
}
