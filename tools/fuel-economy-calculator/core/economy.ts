/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const Amount = Decimal.clone({ precision: 80 })
const kilometers = { km: 1, mi: 1.609344 }
const liters = { L: 1, "US gal": 3.785411784, "Imp gal": 4.54609 }
export const units = {
  distanceUnit: Object.keys(kilometers),
  fuelUnit: Object.keys(liters),
}
export type Field = "trip" | "start" | "end" | "fuel"
export type Trip = Record<Field, string> & {
  mode: "trip" | "odometer"
  distanceUnit: keyof typeof kilometers
  fuelUnit: keyof typeof liters
}

export const example: Trip = {
  trip: "500",
  start: "12000",
  end: "12500",
  fuel: "40",
  distanceUnit: "km",
  fuelUnit: "L",
  mode: "trip",
}

export function calculate(input: Trip, lang: string) {
  const errors: Partial<
    Record<Field, "positive" | "nonnegative" | "order" | "fuelFormat">
  > = {}
  function read(k: Field) {
    const text = input[k]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return
    const parsed =
      text.length > 32 || /[eE]/.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: k !== "fuel" })
    const n = parsed?.kind === "valid" ? new Amount(parsed.value) : null
    if (!n || n.lt(0) || (k !== "start" && n.isZero())) {
      errors[k] =
        !n && k === "fuel"
          ? "fuelFormat"
          : k === "start"
            ? "nonnegative"
            : "positive"
      return
    }
    return n
  }
  let distance
  if (input.mode === "trip") distance = read("trip")
  else {
    const start = read("start")
    const end = read("end")
    if (start && end) {
      if (end.lte(start)) errors.end = "order"
      else distance = end.minus(start)
    }
  }
  const fuel = read("fuel")
  if (!fuel || !distance) return { errors, result: null }
  const km = distance.times(kilometers[input.distanceUnit])
  const volume = fuel.times(liters[input.fuelUnit])
  const formatter = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  function format(n: Decimal) {
    if (n.lt(0.005) || n.gte(1e12)) return n.toExponential(4)
    return formatter.format(n.toFixed() as `${number}`)
  }
  const mpg = (gallon: number) =>
    format(km.times(gallon).div(volume.times(kilometers.mi)))
  return {
    errors,
    result: {
      distance:
        new Intl.NumberFormat(lang, { maximumSignificantDigits: 15 }).format(
          distance.toFixed() as `${number}`
        ) +
        " " +
        input.distanceUnit,
      consumption: format(volume.times(100).div(km)),
      efficiency: format(km.div(volume)),
      us: mpg(liters["US gal"]),
      uk: mpg(liters["Imp gal"]),
    },
  }
}
