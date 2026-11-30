import { describe, expect, it } from "vitest"
import { calculatePrintCost } from "./cost"

const job = {
  filamentUsed: 120,
  spoolPrice: 25,
  spoolWeight: 1000,
  parts: 2,
  printHours: 4,
}

describe("3D print costs", () => {
  it("uses the fraction of the spool consumed and divides the total across the job's parts", () => {
    expect(calculatePrintCost(job)).toEqual({
      total: 3,
      perPart: 1.5,
      filamentCost: 3,
      electricityCost: undefined,
      machineCost: undefined,
      energyUsed: undefined,
    })
  })

  it("adds energy and machine costs for the full print time", () => {
    expect(
      calculatePrintCost({
        ...job,
        electricity: { power: 100, rate: 0.25 },
        machineRate: 0.5,
      })
    ).toEqual({
      total: 5.1,
      perPart: 2.55,
      filamentCost: 3,
      electricityCost: 0.1,
      machineCost: 2,
      energyUsed: 0.4,
    })
  })

  it("distinguishes included free electricity from a missing rate", () => {
    expect(
      calculatePrintCost({
        ...job,
        electricity: { power: 250, rate: 0 },
        machineRate: 0,
      })
    ).toMatchObject({
      electricityCost: 0,
      machineCost: 0,
      energyUsed: 1,
    })
  })

  it("returns no estimate when a calculation overflows", () => {
    expect(
      calculatePrintCost({
        ...job,
        spoolPrice: Number.MAX_VALUE,
        spoolWeight: 1,
      })
    ).toBeNull()
  })
})
