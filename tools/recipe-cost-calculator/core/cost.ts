import {
  addFractions,
  divideFractions,
  multiplyFractions,
  fraction,
  parseRecipeQuantity,
  parseUnsignedQuantity,
  recipeQuantityLimit,
  type Fraction,
} from "@workspace/fraction-math"

const mass = ["g", "kg", "oz", "lb"] as const
const volume = ["mL", "L", "cup", "tbsp", "tsp", "floz"] as const
const count = ["piece"] as const
export const units = [...mass, ...volume, ...count]
export type Unit = (typeof units)[number]
export type Ingredient = {
  id: number
  name: string
  price: string
  size: string
  sizeUnit: Unit
  used: string
  usedUnit: Unit
}

export function compatible(unit: Unit): readonly Unit[] {
  if (unit === "piece") return count
  return mass.some((u) => u === unit) ? mass : volume
}

// Grams, milliliters and pieces. Use exact US customary measures.
const factor = (amount: string) => parseRecipeQuantity(amount, "en")!
const factors = {
  g: factor("1"),
  kg: factor("1000"),
  oz: factor("28.349523125"),
  lb: factor("453.59237"),
  mL: factor("1"),
  L: factor("1000"),
  cup: factor("236.5882365"),
  tbsp: factor("14.78676478125"),
  tsp: factor("4.92892159375"),
  floz: factor("29.5735295625"),
  piece: factor("1"),
}

function amount(text: string, unit: Unit, lang: string) {
  const value = parseRecipeQuantity(text, lang)
  return value && multiplyFractions(value, factors[unit])
}

function priceOf(row: Ingredient, lang: string) {
  const priced =
    row.price.length <= recipeQuantityLimit &&
    parseUnsignedQuantity(row.price, lang)
  const price = priced && priced.kind === "valid" ? priced.value : null
  const size = amount(row.size, row.sizeUnit, lang)
  const used = amount(row.used, row.usedUnit, lang)
  const cost =
    price && size && used
      ? multiplyFractions(price, divideFractions(used, size))
      : null
  return {
    cost,
    errors: {
      price: !!row.price.trim() && !price,
      size: !!row.size.trim() && !size,
      used: !!row.used.trim() && !used,
    },
  }
}

export function calculate(rows: Ingredient[], servings: string, lang: string) {
  const portions = parseRecipeQuantity(servings, lang)
  const valid = portions && portions.numerator % portions.denominator === 0n
  const lines = rows.map((row) => priceOf(row, lang))
  const total = lines.reduce<Fraction | null>(
    (sum, { cost }) => (sum && cost ? addFractions(sum, cost) : null),
    fraction(0n, 1n)
  )
  return {
    lines,
    total,
    servingsError: !valid,
    perServing: total && valid ? divideFractions(total, portions) : null,
  }
}

export function moneyFormatter(lang: string) {
  const separator = new Intl.NumberFormat(lang, {
    numberingSystem: "latn",
  }).format(1.1)[1]!
  return (value: Fraction | null) => {
    if (!value) return "—"
    const { numerator: n, denominator: d } = value
    const cents = (200n * n + d) / (2n * d)
    if (cents === 0n && n > 0n) return "<0" + separator + "01"
    return (
      String(cents / 100n) + separator + String(cents % 100n).padStart(2, "0")
    )
  }
}
