import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })
const km = { km: 1, mi: 1.609344 }
const litres = { L: 1, "US gal": 3.785411784, "Imp gal": 4.54609 }
export const units = {
  distance: ["km", "mi"],
  electric: ["kWh/100 km", "km/kWh", "kWh/100 mi", "mi/kWh"],
  fuel: ["L/100 km", "km/L", "mpg (US)", "mpg (UK)"],
  price: ["L", "US gal", "Imp gal"],
} as const
export type Units = { [K in keyof typeof units]: (typeof units)[K][number] }
export const metric: Units = {
  distance: "km",
  electric: "kWh/100 km",
  fuel: "L/100 km",
  price: "L",
}
export const blank = {
  distance: "",
  electric: "",
  rate: "",
  fuel: "",
  price: "",
}
export type Inputs = typeof blank
export function example(lang: string) {
  const format = new Intl.NumberFormat(lang, { useGrouping: false }).format
  return {
    distance: "15000",
    electric: "18",
    rate: format(0.25),
    fuel: "7",
    price: format(1.6),
  }
}

// Keep each consumption rate as a ratio until the comparison, so equal costs
// stay equal even when the per-kilometre rate is a repeating decimal.
function electricity(value: Decimal, unit: Units["electric"]) {
  switch (unit) {
    case "kWh/100 km":
      return { amount: value, km: new D(100) }
    case "kWh/100 mi":
      return { amount: value, km: new D(100).times(km.mi) }
    case "km/kWh":
      return { amount: new D(1), km: value }
    case "mi/kWh":
      return { amount: new D(1), km: value.times(km.mi) }
  }
}
function gasoline(value: Decimal, unit: Units["fuel"]) {
  switch (unit) {
    case "L/100 km":
      return { amount: value, km: new D(100) }
    case "km/L":
      return { amount: new D(1), km: value }
    case "mpg (US)":
    case "mpg (UK)":
      return {
        amount: new D(
          unit === "mpg (US)" ? litres["US gal"] : litres["Imp gal"]
        ),
        km: value.times(km.mi),
      }
  }
}

export function calculate(input: Inputs, u: Units, lang: string) {
  const errors: Partial<Record<keyof Inputs, "positive" | "nonnegative">> = {}
  function read(key: keyof Inputs) {
    const p = parseDecimalText(
      input[key].replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: key === "distance" }
    )
    if (p.kind === "empty") return undefined
    const price = key === "price" || key === "rate"
    if (p.kind === "valid" && !/e/i.test(p.value)) {
      const n = new D(p.value)
      if (n.gt(0) || (price && n.isZero())) return n.abs()
    }
    errors[key] = price ? "nonnegative" : "positive"
    return undefined
  }
  const distance = read("distance"),
    electric = read("electric"),
    rate = read("rate"),
    fuel = read("fuel"),
    price = read("price")
  if (!distance || !electric || !rate || !fuel || !price) return { errors }
  const length = distance.times(km[u.distance])
  const ev = electricity(electric, u.electric)
  const gas = gasoline(fuel, u.fuel)
  const denominator = gas.km.times(litres[u.price])
  const charging = ev.amount.times(rate)
  const petrol = gas.amount.times(price)
  const difference = petrol
    .times(ev.km)
    .minus(charging.times(denominator))
    .times(length)
    .div(denominator.times(ev.km))
  return {
    errors,
    result: {
      charging: charging.times(length).div(ev.km),
      gas: petrol.times(length).div(denominator),
      difference,
      threshold: petrol.times(ev.km).div(denominator.times(ev.amount)),
    },
  }
}

export function display(n: Decimal, lang: string, digits = 2) {
  if (n.e > 15 || n.e < -6) return n.toExponential(5)
  const places = Math.max(digits, -n.e)
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: digits,
    maximumFractionDigits: places,
  }).format as (value: string | number) => string
  return format(n.toString())
}
