import { describe, expect, it } from "vitest"

import { convertTax, TaxDecimal } from "./tax"
import type { DecimalPlaces, TaxMode } from "./tax"

function calculate(
  price: string,
  rate: string,
  mode: TaxMode,
  places: DecimalPlaces = 2
) {
  const { beforeTax, taxAmount, includingTax } = convertTax(
    new TaxDecimal(price),
    new TaxDecimal(rate),
    mode,
    places
  )
  return [beforeTax, taxAmount, includingTax].map((value) =>
    value.toFixed(places)
  )
}

describe("sales tax conversion", () => {
  it("adds a fractional percentage to the base price", () => {
    expect(calculate("50", "8.875", "addTax")).toEqual([
      "50.00",
      "4.44",
      "54.44",
    ])
  })

  it("removes tax using the base implied by the total", () => {
    expect(calculate("110", "10", "removeTax")).toEqual([
      "100.00",
      "10.00",
      "110.00",
    ])
    expect(calculate("54.44", "8.875", "removeTax")).toEqual([
      "50.00",
      "4.44",
      "54.44",
    ])
  })

  it("rounds exact halfway amounts up and reconciles price and tax", () => {
    expect(calculate("0.05", "10", "addTax")).toEqual(["0.05", "0.01", "0.06"])
    expect(calculate("0.03", "20", "removeTax")).toEqual([
      "0.02",
      "0.01",
      "0.03",
    ])
  })

  it("applies the selected currency precision to the input and the tax", () => {
    expect(calculate("99.9", "8.5", "addTax", 0)).toEqual(["100", "9", "109"])
    expect(calculate("0.0249", "10", "addTax", 3)).toEqual([
      "0.025",
      "0.003",
      "0.028",
    ])
    expect(calculate("1000000000000000.07", "0", "addTax")).toEqual([
      "1000000000000000.07",
      "0.00",
      "1000000000000000.07",
    ])
  })

  it("supports zero prices and zero tax", () => {
    expect(calculate("99.01", "0", "removeTax")).toEqual([
      "99.01",
      "0.00",
      "99.01",
    ])
    expect(calculate("0", "20", "removeTax")).toEqual(["0.00", "0.00", "0.00"])
  })
})
