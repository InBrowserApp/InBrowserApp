/// <reference lib="es2023.intl" />
import {
  divideFractions as divide,
  fraction,
  multiplyFractions as multiply,
  parseRecipeQuantity,
  formatRecipeQuantity,
  type Fraction,
} from "@workspace/fraction-math"

export const kinds = ["fresh", "active", "instant"] as const
export type Kind = (typeof kinds)[number]
export type Chart = "weight" | "brand"
const grams = {
  grams: fraction(1n, 1n),
  ounces: fraction(28349523125n, 1000000000n),
  tsp: fraction(28n, 9n),
  packets: fraction(7n, 1n),
}
export type Unit = keyof typeof grams
export function units(kind: Kind): Unit[] {
  return kind === "fresh"
    ? ["grams", "ounces"]
    : ["grams", "ounces", "tsp", "packets"]
}

// Equivalent masses for one 7 g packet of instant yeast. The Red Star
// chart divides a 2 oz fresh cake into three equal portions.
const equivalents = {
  weight: {
    fresh: fraction(21n, 1n),
    active: fraction(21n, 2n),
    instant: grams.packets,
  },
  brand: {
    fresh: multiply(grams.ounces, fraction(2n, 3n)),
    active: grams.packets,
    instant: grams.packets,
  },
}
export function convert(
  text: string,
  kind: Kind,
  unit: Unit,
  chart: Chart,
  lang: string
) {
  const amount = parseRecipeQuantity(text, lang)
  if (!amount) return
  const weights = equivalents[chart]
  const scale = divide(multiply(amount, grams[unit]), weights[kind])
  return (type: Kind, key: Unit) =>
    divide(multiply(scale, weights[type]), grams[key])
}

export function display(value: Fraction, unit: Unit, lang: string) {
  if (
    (unit === "tsp" || unit === "packets") &&
    [2n, 3n, 4n, 8n].includes(value.denominator)
  )
    return formatRecipeQuantity(value)
  // Keep one extra digit for Intl rounding without converting through binary floats.
  const { numerator, denominator } = value
  let scaled = numerator * 1000n
  let places = 3
  while (scaled > 0n && scaled < 1000n * denominator) {
    scaled *= 10n
    places++
  }
  return new Intl.NumberFormat(lang, {
    useGrouping: false,
    ...(places > 3
      ? { maximumSignificantDigits: 3 }
      : { maximumFractionDigits: 2 }),
  }).format(`${scaled / denominator}e-${places}` as `${number}`)
}
