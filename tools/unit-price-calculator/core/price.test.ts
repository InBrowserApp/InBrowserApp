import { describe, expect, it } from "vitest"

import { compareOffers, PriceDecimal } from "./price"
import type { Unit } from "./price"

function offer(price: string, size: string, unit: Unit, packs = "1") {
  return {
    price: new PriceDecimal(price),
    size: new PriceDecimal(size),
    packs: new PriceDecimal(packs),
    unit,
  }
}

describe("unit prices", () => {
  it("compares unequal pack sizes using the same basis", () => {
    const results = compareOffers(
      [offer("3.60", "400", "g"), offer("5.40", "750", "g")],
      "100g"
    )
    expect(results.map((result) => result?.price.toString())).toEqual([
      "0.9",
      "0.72",
    ])
    expect(results.map((result) => result?.lowest)).toEqual([false, true])
  })

  it("uses the total size of all packs and converts mixed metric units", () => {
    const results = compareOffers(
      [offer("4.80", "500", "mL", "2"), offer("5.40", "1", "L")],
      "100mL"
    )
    expect(results.map((result) => result?.price.toString())).toEqual([
      "0.48",
      "0.54",
    ])
    expect(results.map((result) => result?.lowest)).toEqual([true, false])
  })

  it("ties exact mass equivalents and can price per pound", () => {
    const results = compareOffers(
      [
        offer("4.00", "16", "oz"),
        offer("4.00", "1", "lb"),
        offer("4.00", "0.45359237", "kg"),
      ],
      "lb"
    )
    expect(results.map((result) => result?.price.toString())).toEqual([
      "4",
      "4",
      "4",
    ])
    expect(results.every((result) => result?.lowest)).toBe(true)
  })

  it("distinguishes US and UK gallons and conversions to fluid ounces", () => {
    const results = compareOffers(
      [
        offer("4", "1", "galUs"),
        offer("4", "128", "flOzUs"),
        offer("4", "1", "galUk"),
        offer("4", "160", "flOzUk"),
      ],
      "galUk"
    )
    expect(results.map((result) => result?.lowest)).toEqual([
      false,
      false,
      true,
      true,
    ])
    expect(results[0]?.price.eq(results[1]!.price)).toBe(true)
    expect(results[2]?.price.toString()).toBe("4")
    expect(results[3]?.price.toString()).toBe("4")
  })

  it("distinguishes prices that would appear tied at display precision", () => {
    const results = compareOffers(
      [offer("10.000000001", "16", "item"), offer("10", "4", "item", "4")],
      "item"
    )
    expect(results.map((result) => result?.lowest)).toEqual([false, true])
  })

  it("supports zero price and ignores unfinished offers", () => {
    expect(compareOffers([null, null], "item")).toEqual([null, null])
    const single = compareOffers([offer("0", "1", "item"), null], "item")
    expect(single[0]?.price.isZero()).toBe(true)
    expect(single[0]?.lowest).toBe(false)
    const compared = compareOffers(
      [null, offer("0", "1", "item"), offer("1", "1", "item")],
      "item"
    )
    expect(compared.map((result) => result?.lowest)).toEqual([
      undefined,
      true,
      false,
    ])
  })
})
