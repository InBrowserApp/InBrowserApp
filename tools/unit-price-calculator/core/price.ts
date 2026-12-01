import { Decimal } from "decimal.js"

export const PriceDecimal = Decimal.clone({ precision: 1000 })

// Quantities are normalized to grams, milliliters, or items.
const factors = {
  g: "1",
  kg: "1000",
  oz: "28.349523125",
  lb: "453.59237",
  "100g": "100",
  mL: "1",
  L: "1000",
  flOzUs: "29.5735295625",
  galUs: "3785.411784",
  flOzUk: "28.4130625",
  galUk: "4546.09",
  "100mL": "100",
  item: "1",
} as const

export type Unit = keyof typeof factors

export const categories = ["weight", "volume", "count"] as const
export type Category = (typeof categories)[number]

export const categoryUnits = {
  weight: {
    input: ["g", "kg", "oz", "lb"],
    output: ["100g", "kg", "oz", "lb"],
  },
  volume: {
    input: ["mL", "L", "flOzUs", "galUs", "flOzUk", "galUk"],
    output: ["100mL", "L", "flOzUs", "galUs", "flOzUk", "galUk"],
  },
  count: { input: ["item"], output: ["item"] },
} as const satisfies Record<
  Category,
  { input: readonly Unit[]; output: readonly Unit[] }
>

export type OfferValues = {
  price: Decimal
  size: Decimal
  packs: Decimal
  unit: Unit
}

type PriceFraction = { price: Decimal; quantity: Decimal }

function compare(left: PriceFraction, right: PriceFraction) {
  return left.price.times(right.quantity).cmp(right.price.times(left.quantity))
}

export function compareOffers(
  offers: readonly (OfferValues | null)[],
  basis: Unit
) {
  const normalized = offers.map(
    (offer) =>
      offer && {
        price: offer.price,
        quantity: offer.size.times(offer.packs).times(factors[offer.unit]),
      }
  )
  const complete = normalized.filter((value) => value !== null)
  const lowest =
    complete.length > 1
      ? complete.reduce((best, offer) =>
          compare(offer, best) < 0 ? offer : best
        )
      : null

  return normalized.map(
    (offer) =>
      offer && {
        price: offer.price.times(factors[basis]).div(offer.quantity),
        lowest: lowest !== null && compare(offer, lowest) === 0,
      }
  )
}
