import {
  divideFractions,
  fraction,
  multiplyFractions,
  parseFraction,
  type Fraction,
} from "@workspace/fraction-math"

// Rounded grams per US cup from https://www.inchcalculator.com/convert/cup-to-gram/
// Water is based on volume instead, at 1 g/mL.
const grams = {
  flour: 125,
  bread: 130,
  sugar: 200,
  brown: 220,
  powdered: 125,
  butter: 227,
  water: null,
  milk: 244,
  cocoa: 86,
  oats: 81,
  oil: 218,
  honey: 339,
  rice: 194,
  chips: 168,
  starch: 128,
}
export type Ingredient = keyof typeof grams
export const ingredients = Object.keys(grams) as Ingredient[]
// Volumes in ten-millionths of a milliliter.
const volumes = { us: 2365882365n, metric: 2500000000n, small: 2000000000n }
export type Size = keyof typeof volumes
export type Unit = "grams" | "cups"

function display(value: Fraction, lang: string, unit: Unit) {
  const { numerator: n, denominator: d } = value
  if (unit === "cups" && [2n, 3n, 4n, 8n].includes(d)) {
    const whole = n / d
    return (whole ? whole + " " : "") + (n % d) + "/" + d
  }
  const number = Number(n) / Number(d)
  return number.toLocaleString(lang, {
    useGrouping: false,
    ...(number < 0.01
      ? { maximumSignificantDigits: 3 }
      : { maximumFractionDigits: unit === "cups" ? 4 : 2 }),
  })
}

export function convert(
  text: string,
  source: Unit,
  ingredient: Ingredient,
  size: Size,
  lang: string
) {
  const base = grams[ingredient]
  const perCup =
    base === null
      ? fraction(volumes[size], 10000000n)
      : fraction(BigInt(base) * volumes[size], volumes.us)
  const weight = display(perCup, lang, "grams")
  const raw = text.trim()
  const normalized = raw
    .replace(/[¼½¾⅐-⅞]$/u, (c) => " " + c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
  const parsed =
    raw.length <= 24 && !/[-−－]/.test(raw)
      ? parseFraction(normalized, lang)
      : null
  if (parsed?.kind !== "valid" || parsed.value.numerator <= 0n)
    return { weight, value: "", invalid: !!raw }
  const value =
    source === "cups"
      ? display(multiplyFractions(parsed.value, perCup), lang, "grams")
      : display(divideFractions(parsed.value, perCup), lang, "cups")
  return { weight, value, invalid: false }
}
