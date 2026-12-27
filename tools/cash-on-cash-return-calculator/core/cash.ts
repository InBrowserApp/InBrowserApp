/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
const D = Decimal.clone({ precision: 100 })
export const blank = {
  cash: "",
  fees: "",
  rent: "",
  vacancy: "",
  expenses: "",
  payment: "",
  target: "",
}
export const example = {
  cash: "50000",
  fees: "10000",
  rent: "2000",
  vacancy: "5",
  expenses: "400",
  payment: "1100",
  target: "10",
}
export type Field = keyof typeof blank
export function calculate(values: typeof blank, lang: string) {
  const errors: Partial<Record<Field, "range" | "invalid" | "zero">> = {}
  function read(key: Field) {
    const raw = values[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return new D(0)
    const parsed =
      raw.length <= 32 && !/e/i.test(raw)
        ? parseDecimalText(
            lang === "ar" ? raw.replace(".", "٫") : raw,
            lang === "th" ? "th-u-nu-thai" : lang,
            { allowGrouping: false }
          )
        : null
    if (
      parsed?.kind === "valid" &&
      /^[+-]?\d+(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      const n = new D(parsed.value)
      if (n.gte(0) && (key !== "vacancy" || n.lte(100))) return n.abs()
    }
    errors[key] = key === "vacancy" ? "range" : "invalid"
    return new D(0)
  }
  const invested = read("cash").plus(read("fees"))
  const rent = read("rent")
  const occupancy = new D(100).minus(read("vacancy"))
  const costs = read("expenses").plus(read("payment"))
  const target = read("target")
  const hasCash = values.cash.trim() || values.fees.trim()
  if (hasCash && !errors.cash && !errors.fees && invested.isZero())
    errors.cash = "zero"
  if (Object.keys(errors).length || !hasCash || !values.rent.trim())
    return { errors }
  const monthly = rent.mul(occupancy).div(100).minus(costs)
  const annual = monthly.mul(12)
  // Divide once, then round up so the quoted rent reaches the target.
  const needed = costs.mul(1200).plus(target.mul(invested))
  const required = needed.isZero()
    ? needed
    : occupancy.isZero()
      ? null
      : needed.div(occupancy.mul(12)).toDecimalPlaces(2, Decimal.ROUND_CEIL)
  return {
    errors,
    result: {
      invested,
      monthly,
      annual,
      rate: annual.div(invested),
      required,
      target,
    },
  }
}
export function display(n: Decimal, lang: string, percent = false) {
  const tiny = !n.isZero() && n.abs().lt(percent ? "0.00005" : "0.005")
  return new Intl.NumberFormat(lang, {
    style: percent ? "percent" : "decimal",
    ...(tiny
      ? { maximumSignificantDigits: 3 }
      : { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  }).format(n.toFixed() as `${number}`)
}
