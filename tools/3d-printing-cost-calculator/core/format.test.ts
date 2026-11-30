import { describe, expect, it } from "vitest"
import { calculatePrintCost } from "./cost"
import { formatCost } from "./format"

describe("cost display", () => {
  const usd = new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
  })

  it("rounds an exact half cent despite binary floating-point noise", () => {
    const cost = calculatePrintCost({
      filamentUsed: 105,
      spoolWeight: 1000,
      spoolPrice: 19,
      printHours: 0,
      parts: 1,
    })!
    expect(formatCost(cost.total, usd)).toBe("$2.00")
  })

  it("distinguishes amounts below the displayed precision from zero", () => {
    expect(formatCost(0, usd)).toBe("$0.00")
    expect(formatCost(0.004, usd)).toBe("< $0.01")
  })

  it("uses the formatter's native currency precision", () => {
    const yen = new Intl.NumberFormat("ja", {
      style: "currency",
      currency: "JPY",
    })
    expect(formatCost(0.1, yen)).toBe(`< ${yen.format(1)}`)
  })
})
