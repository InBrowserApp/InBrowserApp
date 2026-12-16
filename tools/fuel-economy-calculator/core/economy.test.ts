import { expect, test } from "vitest"
import { calculate, example, type Trip } from "./economy"
const drive = (values: Partial<Trip> = {}, lang = "en") =>
  calculate({ ...example, ...values }, lang)

test("matches a full tank and keeps imperial and US gallons distinct", () => {
  expect(drive().result).toEqual({
    consumption: "8",
    efficiency: "12.5",
    us: "29.4",
    uk: "35.31",
    distance: "500 km",
  })
  expect(
    drive({ distanceUnit: "mi", trip: "300", fuel: "10", fuelUnit: "US gal" })
      .result
  ).toEqual({
    consumption: "7.84",
    efficiency: "12.75",
    us: "30",
    uk: "36.03",
    distance: "300 mi",
  })
  expect(
    drive({ distanceUnit: "mi", trip: "300", fuel: "45.4609" }).result?.uk
  ).toBe("30")
  expect(
    drive({ distanceUnit: "mi", trip: "300", fuel: "10", fuelUnit: "Imp gal" })
      .result?.uk
  ).toBe("30")
})
test("subtracts odometer readings exactly, ignoring hidden trip input", () => {
  expect(
    drive(
      { mode: "odometer", trip: "bad", start: "12.345,6", end: "12.845,6" },
      "de"
    ).result?.efficiency
  ).toBe("12,5")
  expect(
    drive({ mode: "odometer", start: "0", end: "５００", fuel: "４０" }).result
  ).toEqual(drive().result)
  expect(
    drive({
      mode: "odometer",
      start: "999999.99",
      end: "1000000",
      fuel: "0.01",
    }).result?.distance
  ).toBe("0.01 km")
})
test("rejects nonpositive quantities, incomplete and reversed readings", () => {
  expect(drive({ trip: "0", fuel: "-1" }).errors).toEqual({
    trip: "positive",
    fuel: "positive",
  })
  expect(drive({ mode: "odometer", start: "−2", end: "" }).errors).toEqual({
    start: "nonnegative",
  })
  expect(drive({ mode: "odometer", start: "-1" }).errors.start).toBe(
    "nonnegative"
  )
  expect(drive({ mode: "odometer", end: "12000" }).errors.end).toBe("order")
  expect(drive({ mode: "odometer", end: "11000" }).result).toBeNull()
  expect(drive({ trip: "", fuel: "0" }).result).toBeNull()
  expect(drive({ fuel: "1e100" }).result).toBeNull()
  expect(drive({ trip: "1".repeat(33) }).result).toBeNull()
})
test("does not round a positive consumption to zero", () => {
  expect(drive({ trip: "1000000000000", fuel: "1" }).result?.consumption).toBe(
    "1.0000e-10"
  )
})

test("never treats a three-place pump decimal as a grouped integer", () => {
  expect(drive({ fuel: "34.567" }, "de").errors.fuel).toBe("fuelFormat")
  expect(drive({ fuel: "34,567" }, "en").errors.fuel).toBe("fuelFormat")
  expect(drive({ fuel: "34,567" }, "de").result?.consumption).toBe("6,91")
  expect(drive({ fuel: "34.567" }, "en").result?.consumption).toBe("6.91")
})
