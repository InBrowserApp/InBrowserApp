/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 100 })
export type Unit = "ft" | "m"
export type Plan = {
  spacing: string
  extra: string
  waste: string
  price: string
  walls: { id: number; length: string }[]
}
export function example(unit: Unit, lang: string): Plan {
  const metric = unit === "m"
  return {
    spacing: metric ? "400" : "16",
    extra: "",
    waste: "10",
    price: "",
    walls: (metric ? [4.8, 3.1] : [12, 13]).map((n, id) => ({
      id,
      length: n.toLocaleString(lang),
    })),
  }
}

export function estimate(plan: Plan, unit: Unit, lang: string) {
  const errors: Record<string, "positive" | "negative" | "integer"> = {}
  function read(key: string, text: string) {
    const required = key === "spacing" || key.startsWith("wall")
    const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return required ? undefined : new D(0)
    const parsed =
      raw.length <= 20 && !/e/i.test(raw)
        ? parseDecimalText(
            lang === "ar" ? raw.replace(".", "٫") : raw,
            lang === "th" ? "th-u-nu-thai" : lang,
            { allowGrouping: false }
          )
        : null
    if (parsed?.kind === "valid") {
      const n = new D(parsed.value)
      if (required ? n.gt(0) : n.gte(0) && (key !== "extra" || n.isInteger()))
        return n
    }
    errors[key] = required
      ? "positive"
      : key === "extra"
        ? "integer"
        : "negative"
    return undefined
  }
  const spacing = read("spacing", plan.spacing)
  const extra = read("extra", plan.extra)
  const waste = read("waste", plan.waste)
  const price = read("price", plan.price)
  const lengths = plan.walls.map((w) => read("wall" + w.id, w.length))
  if (
    !spacing ||
    !extra ||
    !waste ||
    !price ||
    !lengths.every((n) => n !== undefined)
  )
    return { errors }
  const endAdjustment = extra.mul(2).plus(1)
  const counts = lengths.map((n) =>
    n
      .mul(unit === "m" ? 1000 : 12)
      .div(spacing)
      .ceil()
      .plus(endAdjustment)
  )
  const subtotal = counts.reduce((sum, n) => sum.plus(n), new D(0))
  const spares = subtotal.mul(waste).div(100).ceil()
  const buy = subtotal.plus(spares)
  const cost = plan.price.trim() ? buy.mul(price) : undefined
  return { errors, result: { counts, subtotal, spares, buy, cost } }
}
