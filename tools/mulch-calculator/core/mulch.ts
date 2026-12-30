/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

export type Unit = "m" | "ft"
export type Mode = "area" | "rectangle"
export function initial(unit: Unit, mode: Mode = "area", example = false) {
  const metric = unit === "m"
  return {
    mode,
    area: example && mode === "area" ? (metric ? "20" : "108") : "",
    length: example && mode === "rectangle" ? (metric ? "5" : "12") : "",
    width: example && mode === "rectangle" ? (metric ? "4" : "9") : "",
    depth: metric ? "5" : "3",
    existing: example && metric ? "2" : "",
    bag: metric ? "50" : "2",
    perBag: example ? "6" : "",
    perBulk: example ? "90" : "",
  }
}
type Plan = ReturnType<typeof initial>
export type Field = Exclude<keyof Plan, "mode">
const D = Decimal.clone({ precision: 96 })
export function estimate(plan: Plan, unit: Unit, lang: string) {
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
  const area = plan.mode === "area" ? read("area") : rectangle()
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
  const bulkDivisor = divisor * (metric ? 1000 : 27)
  const bags = amount.div(bag.mul(divisor)).ceil()
  const left = bags.mul(bag).mul(divisor).minus(amount).div(divisor)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 20 })
  const tiny = new Intl.NumberFormat(lang, { maximumSignificantDigits: 4 })
  function format(n: Decimal, places = 4) {
    const small = n.lt(places === 2 ? "0.01" : "0.0001")
    const rounded = small ? n.toSignificantDigits(4) : n.toDecimalPlaces(places)
    const value = (small ? tiny : number).format(
      rounded.toFixed() as `${number}`
    )
    return rounded.eq(n) ? value : "≈ " + value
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
      bagCost: perBag && format(bags.mul(perBag), 2),
      bulkCost: perBulk && format(amount.mul(perBulk).div(bulkDivisor), 2),
    },
  }
}
