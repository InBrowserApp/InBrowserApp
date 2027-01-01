import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 90 })
const kg = { kg: 1, g: "0.001", lb: "0.45359237", oz: "0.028349523125" }
export const units = ["kg", "g", "lb", "oz", "items"] as const
export const foods = ["a", "b"] as const
export const fields = ["price", "size", "energy"] as const
export type Food = Record<(typeof fields)[number], string> & {
  unit: (typeof units)[number]
  basis: "kg" | "100g"
}
const empty: Food = { price: "", size: "", energy: "", unit: "kg", basis: "kg" }
export const blank = { a: empty, b: empty, daily: "" }
export const example: typeof blank = {
  a: { ...empty, price: "36", size: "2", energy: "3600" },
  b: { ...empty, price: "12", size: "12", unit: "items", energy: "100" },
  daily: "200",
}

export function read(raw: string, lang: string, whole = false) {
  let text = raw
    .replace(/\p{Bidi_Control}/gu, "")
    .trim()
    .replace(/[０-９，．]/g, (c) => c.normalize("NFKC"))
  if (!text) return {}
  if (/[ \u00a0\u202f]/.test(text)) {
    const group = new Intl.NumberFormat(lang)
      .formatToParts(10000)
      .find((p) => p.type === "group")?.value
    if (group?.trim() === "") text = text.replace(/[ \u00a0\u202f]/g, group)
  }
  const parsed = text.length <= 20 ? parseDecimalText(text, lang) : null
  if (parsed?.kind === "valid" && /^\d+(?:\.\d{0,4})?$/.test(parsed.value)) {
    const value = new D(parsed.value)
    if (value.gt(0) && (!whole || value.isInteger())) return { value }
  }
  return { error: whole ? ("integer" as const) : ("positive" as const) }
}

export function calculate(food: Food, lang: string, daily?: Decimal) {
  const price = read(food.price, lang)
  const size = read(food.size, lang, food.unit === "items")
  const energy = read(food.energy, lang)
  const errors = { price: price.error, size: size.error, energy: energy.error }
  if (!price.value || !size.value || !energy.value) return { errors }
  const amount =
    food.unit === "items"
      ? size.value
      : size.value.times(kg[food.unit]).times(food.basis === "100g" ? 10 : 1)
  const total = amount.times(energy.value)
  const cost = (kcal: Decimal | number) => price.value!.times(kcal).div(total)
  const per = cost(1000)
  const monthly = daily?.times(30)
  // Round only the final purchase count, never the displayed days per pack.
  const packs = monthly?.div(total).ceil()
  return {
    errors,
    values: {
      per,
      total,
      day: daily && cost(daily),
      month: monthly && cost(monthly),
      days: daily && total.div(daily),
      packs,
      spend: packs?.times(price.value),
    },
  }
}
