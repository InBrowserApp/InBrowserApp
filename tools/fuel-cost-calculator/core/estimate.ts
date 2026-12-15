import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const Amount = Decimal.clone({ precision: 64 })
const kilometers = { km: 1, mi: 1.609344 }
const liters = { L: 1, "US gal": 3.785411784, "Imp gal": 4.54609 }

export const units = {
  distance: Object.keys(kilometers),
  economy: ["L/100 km", "km/L", "mpg (US)", "mpg (UK)"],
  price: Object.keys(liters),
} as const

export type Trip = {
  distance: string
  distanceUnit: keyof typeof kilometers
  economy: string
  economyUnit: (typeof units.economy)[number]
  price: string
  priceUnit: keyof typeof liters
  roundTrip: boolean
}

function readAmount(text: string, lang: string, allowZero = false) {
  const parsed = parseDecimalText(
    text.replace(/[０-９．，]/g, (ch) => ch.normalize("NFKC")),
    lang
  )
  if (parsed.kind !== "valid") return null
  const amount = new Amount(parsed.value)
  return amount.gt(0) || (allowZero && amount.isZero()) ? amount : null
}

// Express consumption as liters over kilometers. Keep the ratio intact
// until the final division so a repeating rate can't move a half-cent tie.
function consumption(economy: Decimal, unit: Trip["economyUnit"]) {
  switch (unit) {
    case "L/100 km":
      return { volume: economy, distance: new Amount(100) }
    case "km/L":
      return { volume: new Amount(1), distance: economy }
    case "mpg (US)":
    case "mpg (UK)":
      return {
        volume: new Amount(
          unit === "mpg (US)" ? liters["US gal"] : liters["Imp gal"]
        ),
        distance: economy.times(kilometers.mi),
      }
  }
}

export function estimate(trip: Trip, lang: string) {
  const distance = readAmount(trip.distance, lang)
  const economy = readAmount(trip.economy, lang)
  const price = readAmount(trip.price, lang, true)
  const values = { distance, economy, price }
  if (!distance || !economy || !price) return { values, result: null }

  const rate = consumption(economy, trip.economyUnit)
  const totalDistance = distance.times(trip.roundTrip ? 2 : 1)
  const volume = rate.volume.times(kilometers[trip.distanceUnit])
  const denominator = rate.distance.times(liters[trip.priceUnit])
  const fuel = volume.times(totalDistance)
  return {
    values,
    result: {
      totalDistance,
      fuel: fuel.div(denominator),
      cost: fuel.times(price).div(denominator),
      costPerUnit: volume.times(price).div(denominator),
    },
  }
}

export function formatAmount(value: Decimal, lang: string, min = 0, max = 4) {
  if (value.e < -6 || value.e > 15) return value.toExponential(5)
  const format = new Intl.NumberFormat(
    lang,
    !value.isZero() && value.toDecimalPlaces(max).isZero()
      ? { maximumSignificantDigits: 3 }
      : { minimumFractionDigits: min, maximumFractionDigits: max }
  )
  // Intl accepts a decimal string without losing precision to binary floats.
  return (format.format as (amount: string | number) => string)(
    value.toString()
  )
}
