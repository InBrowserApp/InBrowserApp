import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
import type english from "./messages/en.json"

export type Messages = typeof english
const grams = { g: 1, kg: 1000, oz: "28.349523125", lb: "453.59237" }
export const units = Object.keys(grams) as (keyof typeof grams)[]
export const categories = ["gear", "supplies", "worn"] as const
export interface Item {
  id: number
  name: string
  quantity: string
  weight: string
  unit: keyof typeof grams
  type: (typeof categories)[number]
}

export function blank(id: number): Item {
  return { id, name: "", quantity: "1", weight: "", unit: "g", type: "gear" }
}

export function isBlank(items: Item[]) {
  const first = items[0]!
  return (
    items.length === 1 &&
    !first.name &&
    !first.weight &&
    first.quantity === "1" &&
    first.type === "gear" &&
    first.unit === "g"
  )
}

export function example(m: Messages, lang: string): Item[] {
  const format = new Intl.NumberFormat(lang).format
  return [
    { ...blank(0), name: m.pack, weight: "900" },
    { ...blank(1), name: m.tent, weight: format(1.2), unit: "kg" },
    {
      ...blank(2),
      name: m.food,
      quantity: "2",
      weight: "500",
      type: "supplies",
    },
    {
      ...blank(3),
      name: m.water,
      weight: format(1.5),
      unit: "kg",
      type: "supplies",
    },
    { ...blank(4), name: m.jacket, weight: "300", type: "worn" },
  ]
}

export function readList(raw: string | null): Item[] | undefined {
  if (!raw) return
  const list = JSON.parse(raw)
  if (
    Array.isArray(list) &&
    list.length &&
    list.every(
      (row) =>
        row &&
        typeof row.name === "string" &&
        typeof row.weight === "string" &&
        typeof row.quantity === "string" &&
        units.includes(row.unit) &&
        categories.includes(row.type)
    )
  )
    return list.map((row, id) => ({ ...row, id }))
  return undefined
}

function amount(raw: string, lang: string) {
  const parsed = parseDecimalText(
    raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind === "valid" && /^\+?\d+(?:\.\d*)?$/.test(parsed.value))
    return new Decimal(parsed.value)
  return undefined
}

export function calculate(items: Item[], lang: string) {
  const sums = {
    gear: new Decimal(0),
    supplies: new Decimal(0),
    worn: new Decimal(0),
  }
  const lines = items.map((item) => {
    const quantity = amount(item.quantity, lang)
    if (!quantity?.isInteger() || !Number.isSafeInteger(quantity.toNumber()))
      return { error: "quantityError" } as const
    if (!item.name.trim() && !item.weight.trim() && quantity.eq(1)) return {}
    if (quantity.isZero()) return { excluded: true }
    const weight = amount(item.weight, lang)
    if (!weight?.gt(0) || weight.gt(Number.MAX_SAFE_INTEGER))
      return { error: "weightError" } as const
    const total = weight.times(quantity)
    sums[item.type] = sums[item.type].plus(total.times(grams[item.unit]))
    return { total }
  })
  const invalid = lines.some((line) => line.error)
  const totals =
    invalid || !lines.some((line) => line.total || line.excluded)
      ? undefined
      : {
          loaded: sums.gear.plus(sums.supplies),
          base: sums.gear,
          supplies: sums.supplies,
          onBody: sums.worn,
        }
  return { lines, totals, invalid }
}

export function formatWeight(lang: string) {
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
    .format
  return (g: Decimal, unit: "kg" | "lb") => {
    const value = g.div(grams[unit])
    return (
      (value.gt(0) && value.lt("0.001")
        ? "< " + format(0.001)
        : format(value.toNumber())) +
      " " +
      unit
    )
  }
}
