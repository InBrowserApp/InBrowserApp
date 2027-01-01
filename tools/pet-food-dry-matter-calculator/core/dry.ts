import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export const foods = ["a", "b"] as const
export const nutrients = [
  "protein",
  "fat",
  "fiber",
  "ash",
  "calcium",
  "phosphorus",
] as const
export const fields = ["moisture", ...nutrients] as const
export type Field = (typeof fields)[number]
type Food = Partial<Record<Field, string>>
type Issue = "missing" | "waterError" | "invalid" | "exceeds"
export const example: Record<(typeof foods)[number], Food> = {
  a: { moisture: "80", protein: "10", fat: "4", fiber: "1" },
  b: { moisture: "10", protein: "27", fat: "15", fiber: "3" },
}

export function calculate(input: Food, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  const values: Partial<Record<(typeof nutrients)[number] | "dry", number>> = {}
  function read(key: Field) {
    const raw = input[key]?.trim()
    if (!raw) return
    const parsed =
      raw.length <= 20
        ? parseDecimalText(
            raw
              .replace(/[０-９，．]/g, (c) => c.normalize("NFKC"))
              .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50)),
            lang,
            { allowGrouping: false }
          )
        : null
    if (parsed?.kind === "valid" && /^\d+(?:\.\d{0,4})?$/.test(parsed.value)) {
      const value = new Decimal(parsed.value)
      if (key === "moisture" ? value.lt(100) : value.lte(100)) return value
    }
    errors[key] = key === "moisture" ? "waterError" : "invalid"
    return undefined
  }
  const water = read("moisture")
  const dry = water && new Decimal(100).minus(water)
  if (dry) values.dry = dry.toNumber()
  else if (!errors.moisture && nutrients.some((k) => input[k]?.trim()))
    errors.moisture = "missing"
  let sum = new Decimal(0)
  for (const key of nutrients) {
    const value = read(key)
    if (!value || !dry) continue
    if (value.gt(dry)) {
      errors[key] = "exceeds"
      continue
    }
    values[key] = value.times(100).div(dry).toDecimalPlaces(4).toNumber()
    // The minerals are already part of ash.
    if (key !== "calcium" && key !== "phosphorus") sum = sum.plus(value)
  }
  return { errors, values, warning: !!dry && sum.gt(dry) }
}
