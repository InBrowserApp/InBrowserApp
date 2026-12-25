import { expect, test } from "vitest"
import { calculate, type Entries } from "./bond"

const example: Entries = {
  price: "950",
  face: "1000",
  rate: "5",
  frequency: "semiannual",
  years: "5",
}
const calc = (changes: Partial<Entries>, lang = "en") =>
  calculate({ ...example, ...changes }, lang)

test("discounts each coupon and returns the face value at maturity", () => {
  expect(calc({}).result).toEqual({
    yield: "6.1776%",
    current: "5.2632%",
    payment: "25.00",
    income: "50.00",
    count: "10",
    final: "1,025.00",
  })
  expect(calc({ price: "1000" }).result?.yield).toBe("5.00%")
  expect(calc({ price: "1250" }).result?.yield).toBe("0.00%")
})
test("prices zero-coupon bonds at positive, zero and negative yields", () => {
  const zero = { frequency: "annual", years: "1", rate: "0" } as const
  expect(calc({ ...zero, price: "800" }).result?.yield).toBe("25.00%")
  expect(calc({ ...zero, price: "1100" }).result?.yield).toBe("-9.0909%")
  expect(calc({ ...zero, price: "1000" }).result?.yield).toBe("0.00%")
})
test("rounds exact ties away from zero and distinguishes small nonzero yields", () => {
  const zero = {
    frequency: "annual",
    years: "1",
    rate: "0",
    price: "200",
  } as const
  expect(calc({ ...zero, face: "200.0001" }).result?.yield).toBe("0.0001%")
  expect(calc({ ...zero, face: "199.9999" }).result?.yield).toBe("-0.0001%")
  expect(calc({ ...zero, face: "200.0001", years: "2" }).result?.yield).toBe(
    "0.00% < YTM < 0.0001%"
  )
  expect(calc({ ...zero, face: "199.9999", years: "2" }).result?.yield).toBe(
    "-0.0001% < YTM < 0.00%"
  )
  expect(calc({ ...zero, face: "0.0001", price: "1000" }).result?.yield).toBe(
    "> -100.00%"
  )
  expect(calc({ price: "10000", rate: "0.0001" }).result?.current).toBe(
    "< 0.0001%"
  )
})
test("keeps fractional coupons and accepts complete quarters in localized input", () => {
  expect(
    calc(
      {
        price: "１００",
        face: "๑๐๐",
        rate: "4,125",
        years: "2,25",
        frequency: "quarterly",
      },
      "de"
    ).result
  ).toMatchObject({ payment: "1,03125", count: "9", final: "101,03125" })
  expect(
    calc({ face: "0.0001", rate: "0.0001", frequency: "quarterly" }).result
      ?.payment
  ).toBe("0.000000000025")
})
test("identifies invalid input without showing stale results", () => {
  expect(calc({ years: "2.25", price: "0", rate: "101", face: "1e6" })).toEqual(
    {
      result: null,
      errors: {
        years: "yearsError",
        price: "amountError",
        rate: "rateError",
        face: "amountError",
      },
    }
  )
  for (const years of ["0", "100.5", "2.12345", "-.5"])
    expect(calc({ years }).errors.years).toBe("yearsError")
  for (const field of ["price", "face", "rate", "years"])
    expect(calc({ [field]: "" })).toEqual({ errors: {}, result: null })
  expect(calc({ price: "1,000" }).errors.price).toBe("amountError")
})
