import { expect, it } from "vitest"
import { calculate, type Entries } from "./projection"

const base: Entries = {
  shares: "100",
  price: "50",
  dividend: "2",
  frequency: "quarterly",
  priceGrowth: "",
  dividendGrowth: "",
  years: "1",
}
const run = (patch: Partial<Entries> = {}, lang = "en") =>
  calculate({ ...base, ...patch }, lang)

it("includes fractional shares from the next payment without counting distributions twice", () => {
  expect(run().result).toEqual({
    reinvest: "5,203.02",
    cash: "5,200.00",
    difference: "3.02",
    initial: "5,000.00",
    endShares: "104.060401",
    paid: "200.00",
    income: "203.02",
  })
  expect(run({ frequency: "monthly" }).result?.reinvest).toBe("5,203.71")
})

it("applies the price change before buying shares and the dividend increase after year one", () => {
  const { schedule, result } = run({
    frequency: "annual",
    priceGrowth: "-50",
    dividendGrowth: "10",
    years: "2",
  })
  expect(schedule?.[0]).toMatchObject({
    units: "108",
    payments: "200.00",
    reinvest: "2,700.00",
    cash: "2,700.00",
  })
  expect(result).toMatchObject({
    reinvest: "1,587.60",
    cash: "1,670.00",
    difference: "-82.40",
    income: "237.60",
  })
})

it("uses the effective annual price change and leaves zero dividends in cash and shares equal", () => {
  const { result } = run({
    priceGrowth: "21",
    dividend: "0",
    frequency: "semiannual",
    years: "2",
  })
  expect(result).toMatchObject({
    cash: "7,320.50",
    reinvest: "7,320.50",
    difference: "0.00",
    endShares: "100",
  })
})

it("rounds half cents consistently after buying recurring fractional shares", () => {
  const { result } = run(
    { price: "6", shares: "1", dividend: "0,005", frequency: "annual" },
    "de"
  )
  expect(result).toMatchObject({
    cash: "6,01",
    reinvest: "6,01",
    difference: "0,00",
  })
})

it("reports invalid values without carrying forward old results", () => {
  expect(
    run({
      price: "0",
      shares: "-1",
      dividend: "x",
      priceGrowth: "−100",
      dividendGrowth: "100.1",
      years: "1.5",
    }).errors
  ).toEqual({
    price: "positive",
    shares: "positive",
    dividend: "nonnegative",
    priceGrowth: "rate",
    dividendGrowth: "rate",
    years: "duration",
  })
  expect(run({ price: "", dividend: "1".repeat(25) }).errors).toEqual({
    dividend: "nonnegative",
  })
  expect(
    run({ years: "101", price: "1,000", shares: "1.1234567" }).errors
  ).toEqual({ years: "duration", price: "positive", shares: "positive" })
  expect(run({ years: "" })).toEqual({ errors: {} })
  expect(run({ years: "100", priceGrowth: "100" }).large).toBe(true)
})

it("keeps tiny balances visible even at extreme rates", () => {
  expect(
    run({ priceGrowth: "-99.9999", years: "100", dividend: "0" }).result?.cash
  ).toBe("5.000e-597")
  expect(run({ dividend: "0.000001" }).result?.paid).toBe("0.0001")
  expect(run({ dividend: "0.000001", shares: "0.1" }).result?.paid).toBe("1E-7")
  expect(
    run({ shares: "1", price: "100", dividend: "1" }, "fr").result?.difference
  ).toBe("0,003756")
})
