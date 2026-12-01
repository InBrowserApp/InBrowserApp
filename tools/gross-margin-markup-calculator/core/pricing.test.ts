import { describe, expect, it } from "vitest"

import { calculatePricing, decimal, isValidPricingValue } from "./pricing"
import type { PricingMode } from "./pricing"

function pricing(cost: string, mode: PricingMode, value: string) {
  return calculatePricing(decimal(cost), mode, decimal(value))
}

describe("gross margin and markup", () => {
  it("computes rates using their respective denominators", () => {
    const result = pricing("80", "sellingPrice", "100")
    expect(result.profit.toString()).toBe("20")
    expect(result.margin?.toString()).toBe("0.2")
    expect(result.markup?.toString()).toBe("0.25")
  })

  it("reports losses, break-even, and rates with zero denominators", () => {
    const loss = pricing("100", "sellingPrice", "80")
    expect(loss.profit.toString()).toBe("-20")
    expect(loss.margin?.toString()).toBe("-0.25")
    expect(loss.markup?.toString()).toBe("-0.2")
    const breakEven = pricing("80", "sellingPrice", "80")
    expect(breakEven.profit.isZero()).toBe(true)
    expect(breakEven.margin?.isZero()).toBe(true)
    expect(breakEven.markup?.isZero()).toBe(true)
    expect(pricing("4", "sellingPrice", "0").margin).toBeNull()
    expect(pricing("0", "sellingPrice", "4").markup).toBeNull()
  })

  it("rounds up to meet a margin goal and reports the resulting rates", () => {
    const result = pricing("10", "targetMargin", "30")
    expect(result.price.toString()).toBe("14.29")
    expect(result.profit.toString()).toBe("4.29")
    expect(result.margin?.gte("0.30")).toBe(true)
    expect(pricing("10", "sellingPrice", "14.28").margin?.lt("0.3")).toBe(true)
  })

  it("handles a markup goal and permits a negative target", () => {
    expect(pricing("10", "targetMarkup", "26.01").price.toString()).toBe(
      "12.61"
    )
    expect(pricing("80", "targetMarkup", "-25").price.toString()).toBe("60")
    expect(pricing("80", "targetMarkup", "-100").price.isZero()).toBe(true)
    expect(pricing("60", "targetMargin", "-20").price.toString()).toBe("50")
  })

  it("preserves exact cent boundaries and decimal cents in large amounts", () => {
    expect(pricing("0.336", "targetMargin", "20").price.toString()).toBe("0.42")
    expect(pricing("0.35", "targetMarkup", "20").price.toString()).toBe("0.42")
    expect(
      pricing("1000000000000000.07", "targetMarkup", "0").price.toString()
    ).toBe("1000000000000000.07")
  })

  it("validates each mode's supported values", () => {
    const valid = (mode: PricingMode, value: string) =>
      isValidPricingValue(decimal(value), mode)
    expect(valid("sellingPrice", "0")).toBe(true)
    expect(valid("sellingPrice", "-0.01")).toBe(false)
    expect(valid("targetMargin", "99.99")).toBe(true)
    expect(valid("targetMargin", "100")).toBe(false)
    expect(valid("targetMarkup", "-100")).toBe(true)
    expect(valid("targetMarkup", "-100.1")).toBe(false)
  })
})
