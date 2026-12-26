/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 80 })
const gramsPerPound = "453.59237"
const sqmPerSqft = new D("0.09290304")
const sqmPerThousand = sqmPerSqft.times(1000)
// Display conversions only. Keep exact area and rate factors for the purchase.
const metricPerUS = {
  area: sqmPerSqft,
  target: new D(gramsPerPound).div(sqmPerThousand),
  bag: new D(gramsPerPound).div(1000),
}
export const nutrients = ["N", "P₂O₅", "K₂O"] as const
export type Nutrient = (typeof nutrients)[number]
export const units = {
  area: ["m²", "ft²"],
  target: ["g/m²", "lb/1000 ft²"],
  bag: ["kg", "lb"],
} as const
export type Measure = keyof typeof units
export type Input = Record<Measure, { text: string; us: boolean }> & {
  basis: Nutrient
  grade: Record<Nutrient, string>
}
export const example: Input = {
  area: { text: "200", us: false },
  target: { text: "3", us: false },
  bag: { text: "2", us: false },
  basis: "N",
  grade: { N: "20", "P₂O₅": "5", "K₂O": "10" },
}

export function calculate(input: Input, lang: string) {
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 20,
  })
  const tiny = new Intl.NumberFormat(lang, {
    notation: "scientific",
    maximumSignificantDigits: 4,
  })
  const local = (n: Decimal) =>
    (n.gt(0) && n.lt("1e-12") ? tiny : fmt).format(n.toFixed() as `${number}`)
  const invalid: (Measure | Nutrient)[] = []
  function read(key: Measure | Nutrient, text: string) {
    if (!text.trim()) return
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    if (
      parsed.kind === "valid" &&
      /^\d{1,9}(?:\.\d{0,6})?$/.test(parsed.value)
    ) {
      const value = new D(parsed.value)
      if (key in input.grade ? value.lte(100) : value.gt(0)) return value
    }
    invalid.push(key)
    return
  }
  const area = read("area", input.area.text)
  const target = read("target", input.target.text)
  const bag = read("bag", input.bag.text)
  const grade = nutrients.map((key) => read(key, input.grade[key]))
  const selected = grade[nutrients.indexOf(input.basis)]
  const sum = grade
    .reduce<Decimal>((total, n) => total.plus(n ?? 0), new D(0))
    .gt(100)
  const missing = selected?.isZero() ?? false
  const readings = { area, target, bag }
  function measurement(key: Measure) {
    const { text, us } = input[key]
    const n = readings[key]
    const factor = metricPerUS[key]
    const other = n && (us ? n.times(factor) : n.div(factor))
    const display = other && rounded(other)
    return {
      approximate: !!(other && display && !other.eq(display)),
      values: units[key].map((unit, i) => ({
        unit,
        us: i === 1,
        text: us === (i === 1) ? text : display ? local(display) : "",
      })),
    }
  }
  const state = { invalid, missing, sum, measurement }
  if (
    !area ||
    !target ||
    !selected ||
    missing ||
    sum ||
    invalid.length ||
    grade.some((x) => x === undefined)
  )
    return { ...state, result: undefined }

  // Keep the rate denominator until after multiplying by area, so an exact
  // whole-bag result in US units never crosses a rounding boundary.
  const sqm = input.area.us ? area.times(sqmPerSqft) : area
  const numerator = target.times(input.target.us ? gramsPerPound : 1).times(100)
  const denominator = selected.times(input.target.us ? sqmPerThousand : 1)
  const total = numerator.times(sqm)
  const pack = bag
    ?.times(input.bag.us ? gramsPerPound : 1000)
    .times(denominator)
  const count = pack && total.div(pack).ceil()

  function rounded(n: Decimal) {
    return n.lt("0.01") ? n.toSignificantDigits(4) : n.toDecimalPlaces(6)
  }
  function display(n: Decimal, unit: string) {
    const value = rounded(n)
    return (value.eq(n) ? "" : "≈ ") + local(value) + " " + unit
  }
  function mass(g: Decimal, product = false) {
    return [
      product
        ? display(g.div(denominator.times(1000)), "kg")
        : display(g.div(denominator), "g"),
      display(g.div(denominator.times(gramsPerPound)), "lb"),
    ]
  }
  function rate(g: Decimal) {
    return [
      display(g.div(denominator), units.target[0]),
      display(
        g.times(sqmPerThousand).div(denominator.times(gramsPerPound)),
        units.target[1]
      ),
    ]
  }
  const result = {
    apply: mass(total, true),
    rate: rate(numerator),
    purchase:
      pack && count
        ? {
            bags: local(count),
            left: mass(pack.times(count).minus(total), true),
          }
        : undefined,
    rows: nutrients.map((nutrient, i) => {
      const part = grade[i]!.div(100)
      return {
        nutrient,
        total: mass(total.times(part)),
        rate: rate(numerator.times(part)),
      }
    }),
  }
  return { ...state, result }
}
