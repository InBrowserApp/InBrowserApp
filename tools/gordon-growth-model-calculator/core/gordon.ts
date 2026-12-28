/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"
const D = Decimal.clone({ precision: 80 })
export const blank = { dividend: "", growth: "", rate: "", price: "" }
export const example = { dividend: "2", growth: "4", rate: "9", price: "40" }
export type Timing = "last" | "next"
export type Field = keyof typeof blank
export const fields = Object.keys(blank) as Field[]
export function calculate(input: typeof blank, timing: Timing, lang: string) {
  const errors: Partial<
    Record<Field, "invalid" | "positive" | "minimum" | "spread">
  > = {}
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const raw = input[key].trim()
    if (!raw) continue
    const parsed =
      raw.length <= 48 &&
      parseDecimalText(
        raw
          .replaceAll("−", "-")
          .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
        lang,
        { allowGrouping: false }
      )
    if (
      !parsed ||
      parsed.kind !== "valid" ||
      /e/i.test(raw) ||
      raw.replace(/\P{Nd}/gu, "").length > 15
    ) {
      errors[key] = "invalid"
      continue
    }
    const n = new D(parsed.value)
    if (key === "dividend" || key === "price") {
      if (n.lte(0)) errors[key] = "positive"
    } else if (n.lte(-100)) errors[key] = "minimum"
    if (!errors[key]) values[key] = n
  }
  const { dividend, growth, rate, price } = values
  if (rate && growth && rate.lte(growth)) errors.rate = "spread"
  if (!dividend || !growth || !rate || errors.rate) return { errors }
  const forward =
    timing === "last" ? dividend.times(growth.plus(100)).div(100) : dividend
  const spread = rate.minus(growth)
  const numerator = forward.times(100)
  function format(n: Decimal, percent = false) {
    const small = !n.isZero() && n.abs().lt(percent ? 0.000001 : 0.0001)
    return new Intl.NumberFormat(lang, {
      ...(small
        ? { maximumSignificantDigits: 6, notation: "scientific" }
        : { minimumFractionDigits: percent ? 0 : 2, maximumFractionDigits: 6 }),
      ...(percent ? { style: "percent", signDisplay: "exceptZero" } : {}),
    }).format(n.toFixed() as `${number}`)
  }
  // Compare before rounding the valuation, including when the price is exactly fair.
  const market = price?.times(spread)
  const value = format(numerator.div(spread))
  const roundedToPrice =
    price && market && !market.eq(numerator) && value === format(price)
  return {
    errors,
    result: {
      value: roundedToPrice ? "≈ " + value : value,
      forward: format(forward),
      difference: market
        ? format(numerator.minus(market).div(market), true)
        : undefined,
    },
  }
}
