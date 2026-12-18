import { parseDecimalText } from "@workspace/localized-number"
export const keys = ["coffee", "water"] as const
export type Known = (typeof keys)[number]
const limits = {
  coffee: [1, 1000],
  water: [30, 10000],
  ratio: [4, 30],
} as const
export function read(raw: string, field: Known | "ratio", lang: string) {
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const ratio = field === "ratio"
  if (!(ratio ? /^\d+(?:\.\d{0,2})?$/ : /^\d+(?:\.\d?)?$/).test(parsed.value))
    return null
  const n = Number(parsed.value)
  const [min, max] = limits[field]
  return n >= min && n <= max ? Math.round(n * (ratio ? 100 : 10)) : null
}

// Weights use tenths of a gram and the ratio uses hundredths.
export function brew(
  known: Known,
  amount: number,
  ratio: number,
  pours: number
) {
  const coffee =
    known === "coffee" ? amount : Math.round((amount * 100) / ratio)
  const water = known === "water" ? amount : Math.round((amount * ratio) / 100)
  const bloom = 2 * coffee
  const stages = [{ add: bloom, total: bloom }]
  for (let i = 1; i <= pours; i++) {
    const total = bloom + Math.round(((water - bloom) * i) / pours)
    stages.push({ add: total - stages[i - 1]!.total, total })
  }
  return { coffee, water, stages, ratio }
}
