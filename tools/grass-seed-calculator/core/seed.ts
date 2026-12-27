import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })
export type Method = "rate" | "coverage"
export type Units = "metric" | "us"
export const examples = {
  metric: {
    bag: "2",
    fresh: "100",
    over: "50",
    freshRate: "30",
    overRate: "15",
    freshCover: "60",
    overCover: "120",
  },
  us: {
    bag: "2.4",
    fresh: "160",
    over: "480",
    freshRate: "7.5",
    overRate: "2.5",
    freshCover: "320",
    overCover: "960",
  },
}
export type Inputs = typeof examples.metric

function read(raw: string, lang: string) {
  const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return undefined
  if (text.length > 24 || /e/i.test(text)) return null
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const value = new D(parsed.value)
  return value.gt(0) && value.lt(1e9) && value.dp() <= 6 ? value : null
}

export function calculate(input: Inputs, method: Method, lang: string) {
  const invalid: Partial<Record<keyof Inputs, boolean>> = {}
  function get(key: keyof Inputs) {
    const value = read(input[key], lang)
    invalid[key] = value === null
    return value
  }
  const bag = get("bag")
  const fresh = get("fresh")
  const over = get("over")
  const byRate = method === "rate"
  const first = fresh ? get(byRate ? "freshRate" : "freshCover") : new D(1)
  const second = over ? get(byRate ? "overRate" : "overCover") : new D(1)
  if (
    !bag ||
    !first ||
    !second ||
    fresh === null ||
    over === null ||
    (!fresh && !over)
  )
    return { invalid }

  // Keep a common denominator so fractional bags add exactly before rounding up.
  // Both g/m² to kg and lb per 1000 ft² to lb use the same factor of 1000.
  const denominator = byRate ? new D(1000) : first.mul(second)
  const a = byRate ? first : bag.mul(second)
  const b = byRate ? second : bag.mul(first)
  const newSeed = a.mul(fresh ?? 0)
  const extraSeed = b.mul(over ?? 0)
  const sum = newSeed.add(extraSeed)
  const bagUnits = bag.mul(denominator)
  const bags = sum.div(bagUnits).ceil()
  return {
    invalid,
    result: {
      fresh: newSeed.div(denominator),
      over: extraSeed.div(denominator),
      total: sum.div(denominator),
      bags,
      left: bags.mul(bagUnits).minus(sum).div(denominator),
    },
  }
}
