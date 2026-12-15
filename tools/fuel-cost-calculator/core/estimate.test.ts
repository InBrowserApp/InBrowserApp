import { expect, it } from "vitest"
import { estimate, formatAmount, type Trip } from "./estimate"

const trip: Trip = {
  distance: "300",
  distanceUnit: "km",
  economy: "7.5",
  economyUnit: "L/100 km",
  price: "1.60",
  priceUnit: "L",
  roundTrip: false,
}

const drive = (changes: Partial<Trip>, lang = "en") =>
  estimate({ ...trip, ...changes }, lang).result!

it("doubles distance and fuel for a return trip with an unchanged cost per km", () => {
  const result = drive({ roundTrip: true })
  expect(result.totalDistance.toString()).toBe("600")
  expect(result.fuel.toString()).toBe("45")
  expect(result.cost.toString()).toBe("72")
  expect(result.costPerUnit.toString()).toBe("0.12")
})

it.each([
  ["mpg (US)", "US gal", "8", "3.50", "28"],
  ["mpg (UK)", "Imp gal", "8", "5.25", "42"],
  ["mpg (US)", "L", "30.283294272", "1.50", "45.424941408"],
  ["mpg (UK)", "L", "36.36872", "1.50", "54.55308"],
] as const)(
  "uses %s for mileage and prices in %s",
  (economyUnit, priceUnit, fuel, price, cost) => {
    const result = drive({
      distance: "240",
      distanceUnit: "mi",
      economy: "30",
      economyUnit,
      price,
      priceUnit,
    })
    expect(result.fuel.toString()).toBe(fuel)
    expect(result.cost.toString()).toBe(cost)
  }
)

it("converts miles to km when the vehicle uses km/L", () => {
  const result = drive({
    distance: "50",
    distanceUnit: "mi",
    economy: "10",
    economyUnit: "km/L",
  })
  expect(result.fuel.toString()).toBe("8.04672")
  expect(result.costPerUnit.toString()).toBe("0.25749504")
})

it("preserves half-cent ties even for a repeating consumption ratio", () => {
  const result = drive({
    distance: "1",
    economy: "3",
    economyUnit: "km/L",
    price: "3.015",
  })
  expect(result.cost.toString()).toBe("1.005")
  expect(formatAmount(result.cost, "en", 2, 2)).toBe("1.01")
})

it.each([
  ["de", "1.200,5", "7,5", "1,60"],
  ["ar", "١٬٢٠٠٫٥", "٧٫٥", "١٫٦٠"],
  ["ja", "１，２００．５", "７．５", "１．６"],
  ["hi", "१,२००.५", "७.५", "१.६"],
])("parses localized inputs for %s", (lang, distance, economy, price) => {
  expect(drive({ distance, economy, price }, lang).cost.toString()).toBe(
    "144.06"
  )
})

it.each([
  { distance: "0" },
  { economy: "-1" },
  { price: "-0.01" },
  { price: "invalid" },
  { distance: "1e309" },
])("rejects invalid input %o", (changes) => {
  expect(drive(changes)).toBeNull()
})

it("distinguishes free fuel from a small positive cost and handles large results", () => {
  const cost = (price: string) =>
    formatAmount(drive({ price }).cost, "en", 2, 2)
  expect(cost("0")).toBe("0.00")
  expect(cost("0.0001")).toBe("0.00225")
  expect(cost("1e308")).toBe("2.25000e+309")
})
