import { expect, test } from "vitest"
import { calculateDiscount, readPrice, readRate } from "./discount"

function calculate(price: string, rate: string, extra: string, places = 2) {
  const { pay, save, percent } = calculateDiscount(
    readPrice(price, "en")!,
    readRate(rate, "en")!,
    readRate(extra, "en")!,
    places
  )
  return [pay.toFixed(places), save.toFixed(places), percent.toString()]
}

test("applies the next percentage to the reduced price", () => {
  expect(calculate("19.99", "12.5", "7.5")).toEqual([
    "16.18",
    "3.81",
    "19.0625",
  ])
  expect(calculate("100000", "50", "20", 0)).toEqual(["40000", "60000", "60"])
  expect(calculate("12", "10", "3", 3)).toEqual(["10.476", "1.524", "12.7"])
})

test("rounds the original and final prices half up without rounding between discounts", () => {
  expect(calculate("0.05", "10", "10")).toEqual(["0.04", "0.01", "19"])
  expect(calculate("10.005", "50", "0")).toEqual(["5.01", "5.00", "50"])
  expect(calculate("1000000000000000.07", "0", "0")).toEqual([
    "1000000000000000.07",
    "0.00",
    "0",
  ])
})

test("handles free items and a second discount of 100 percent", () => {
  expect(calculate("0", "20", "0")).toEqual(["0.00", "0.00", "20"])
  expect(calculate("12.34", "15", "100")).toEqual(["0.00", "12.34", "100"])
})

test("handles local separators, percent signs and non-ASCII digits", () => {
  expect(readPrice("1.299,95", "de")?.toString()).toBe("1299.95")
  expect(readRate(" ２５％ ", "ja")?.toString()).toBe("25")
  expect(readRate("١٢٫٥٪\u061c", "ar")?.toString()).toBe("12.5")
  expect(readRate("%12,5", "tr")?.toString()).toBe("12.5")
  expect(readPrice("10%", "en")).toBeNull()
  for (const text of ["", "10%%", "-5", "100.01", "n/a"]) {
    expect(readRate(text, "en")).toBeNull()
  }
})
