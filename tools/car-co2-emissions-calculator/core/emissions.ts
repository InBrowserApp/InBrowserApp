import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 64 })
const mile = new D("1.609344")
const usGallon = new D("3.785411784")
const imperialGallon = new D("4.54609")
// US EPA, Greenhouse Gas Emissions from a Typical Passenger Vehicle, grams per US gallon.
export const factors = { gasoline: 8887, diesel: 10180 }
export const units = {
  distance: ["km", "mi"],
  economy: ["L/100 km", "km/L", "mpg (US)", "mpg (UK)"],
  rating: ["g/km", "g/mi"],
} as const
export type Field = keyof typeof units | "people"
type Trip = Record<Field, string> & {
  mode: "economy" | "rating"
  fuel: keyof typeof factors
  distanceUnit: "km" | "mi"
  economyUnit: (typeof units.economy)[number]
  ratingUnit: "g/km" | "g/mi"
}
export const example: Trip = {
  mode: "economy",
  fuel: "gasoline",
  distance: "300",
  distanceUnit: "km",
  economy: "7",
  economyUnit: "L/100 km",
  rating: "",
  ratingUnit: "g/km",
  people: "2",
}

export function format(value: Decimal, lang: string) {
  const rounded = value.toSignificantDigits(5)
  return rounded.e < -5 || rounded.e >= 9
    ? rounded.toExponential()
    : rounded.toNumber().toLocaleString(lang, {
        useGrouping: false,
        maximumSignificantDigits: 5,
      })
}

function fuelUsed(km: Decimal, economy: Decimal, unit: Trip["economyUnit"]) {
  switch (unit) {
    case "L/100 km":
      return { amount: km.times(economy).div(100), unit: "L", liters: new D(1) }
    case "km/L":
      return { amount: km.div(economy), unit: "L", liters: new D(1) }
    case "mpg (US)":
      return {
        amount: km.div(mile).div(economy),
        unit: "US gal",
        liters: usGallon,
      }
    case "mpg (UK)":
      return {
        amount: km.div(mile).div(economy),
        unit: "Imp gal",
        liters: imperialGallon,
      }
  }
}

export function calculate(input: Trip, lang: string) {
  const errors: Partial<Record<Field, "positive" | "nonnegative" | "whole">> =
    {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return
    const parsed = parseDecimalText(
      text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: key === "distance" }
    )
    if (parsed.kind === "valid") {
      const n = new D(parsed.value)
      if (
        key === "rating"
          ? n.gte(0)
          : n.gt(0) && (key !== "people" || n.isInteger())
      )
        return n.abs()
    }
    errors[key] =
      key === "people" ? "whole" : key === "rating" ? "nonnegative" : "positive"
    return undefined
  }
  const distance = read("distance"),
    rate = read(input.mode),
    people = read("people")
  if (!distance || !rate || !people) return { errors }
  const km = input.distanceUnit === "mi" ? distance.times(mile) : distance
  const fuel =
    input.mode === "economy" ? fuelUsed(km, rate, input.economyUnit) : null
  const grams = fuel
    ? fuel.amount.times(factors[input.fuel]).times(fuel.liters).div(usGallon)
    : rate.times(km).div(input.ratingUnit === "g/mi" ? mile : 1)
  const total = grams.div(1000)
  return {
    errors,
    result: {
      total,
      share: total.div(people),
      intensity: grams.div(distance),
      fuel,
    },
  }
}
