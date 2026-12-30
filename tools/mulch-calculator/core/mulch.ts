/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

export type Unit = "m" | "ft"
export type Mode = "area" | "rectangle"
export function initial(unit: Unit, example = false) {
  const metric = unit === "m"
  return {
    area: example ? (metric ? "20" : "108") : "",
    length: example ? (metric ? "5" : "12") : "",
    width: example ? (metric ? "4" : "9") : "",
    depth: metric ? "5" : "3",
    existing: example && metric ? "2" : "",
    bag: metric ? "50" : "2",
    perBag: example ? "6" : "",
    perBulk: example ? "90" : "",
  }
}
type Plan = ReturnType<typeof initial>
export type Field = keyof Plan
const D = Decimal.clone({ precision: 96 })
export function estimate(plan: Plan, unit: Unit, mode: Mode, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "positive" | "negative">> = {}
  function read(k: Field) {
    const raw = plan[k].trim()
    if (!raw) return k === "existing" ? new D(0) : undefined
    const parsed =
      raw.length <= 48 &&
      raw.replace(/[^\p{Nd}]/gu, "").length <= 12 &&
      readCell(raw, lang)
    if (!parsed) {
      errors[k] = "invalid"
      return
    }
    const n = new D(parsed)
    const optional = k === "existing" || k === "perBag" || k === "perBulk"
    if (optional ? n.lt(0) : n.lte(0)) {
      errors[k] = optional ? "negative" : "positive"
      return
    }
    return n.abs()
  }
  function rectangle() {
    const length = read("length"),
      width = read("width")
    return length && width && length.mul(width)
  }
  const area = mode === "area" ? read("area") : rectangle()
  const depth = read("depth"),
    existing = read("existing"),
    bag = read("bag")
  const perBag = read("perBag"),
    perBulk = read("perBulk")
  if (!area || !depth || !existing || !bag) return { errors }
  const metric = unit === "m"
  const topup = D.max(0, depth.minus(existing))
  // Keep the ft² × inches numerator intact until the final division.
  const amount = area.mul(topup).mul(metric ? 10 : 1)
  const divisor = metric ? 1 : 12
  const volume = amount.div(divisor)
  const bulkDivisor = metric ? 1000 : 324
  const bags = amount.div(bag.mul(divisor)).ceil()
  const left = bags.mul(bag).mul(divisor).minus(amount).div(divisor)
  const formatNumber = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 10,
  })
  const tiny = new Intl.NumberFormat(lang, { maximumSignificantDigits: 10 })
  function format(n: Decimal) {
    return (n.lt("1e-6") ? tiny : formatNumber).format(
      n.toFixed() as `${number}`
    )
  }
  return {
    errors,
    result: {
      enough: topup.isZero(),
      topup: format(topup),
      volume: format(volume),
      bulk: format(amount.div(bulkDivisor)),
      bags: format(bags),
      left: format(left),
      bagCost: perBag && format(bags.mul(perBag)),
      bulkCost: perBulk && format(amount.mul(perBulk).div(bulkDivisor)),
    },
  }
}
