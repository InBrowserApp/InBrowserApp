import { describe, expect, it } from "vitest"

import { applianceEnergy, EnergyDecimal, estimateCost } from "./estimate"

const amount = (value: string) => new EnergyDecimal(value)

describe("electricity estimates", () => {
  it("converts watts and hours of use to daily and period energy", () => {
    const heater = applianceEnergy(
      amount("1500"),
      "W",
      amount("2"),
      amount("30")
    )
    expect(heater.daily.toString()).toBe("3")
    expect(heater.total.toString()).toBe("90")
    expect(
      estimateCost(heater.total, amount("0.25"), amount("0")).total.toFixed(2)
    ).toBe("22.50")
  })

  it("supports fractional hours and power already in kilowatts", () => {
    const appliance = applianceEnergy(
      amount("1.2"),
      "kW",
      amount("0.5"),
      amount("12")
    )
    expect(appliance.daily.toString()).toBe("0.6")
    expect(appliance.total.toString()).toBe("7.2")
  })

  it("adds the fixed charge after rounding each amount", () => {
    const estimate = estimateCost(amount("300"), amount("0.25"), amount("6"))
    expect(estimate.energyCharge.toFixed(2)).toBe("75.00")
    expect(estimate.fixedCharge.toFixed(2)).toBe("6.00")
    expect(estimate.total.toFixed(2)).toBe("81.00")

    const halfCents = estimateCost(
      amount("0.05"),
      amount("0.1"),
      amount("0.005")
    )
    expect(halfCents.total.toFixed(2)).toBe("0.02")
  })

  it("handles no usage or zero energy rate", () => {
    expect(
      applianceEnergy(
        amount("1000"),
        "W",
        amount("0"),
        amount("1")
      ).total.isZero()
    ).toBe(true)
    expect(
      estimateCost(amount("0"), amount("0.25"), amount("15")).total.toString()
    ).toBe("15")
    expect(
      estimateCost(amount("100"), amount("0"), amount("0")).total.isZero()
    ).toBe(true)
  })
})
