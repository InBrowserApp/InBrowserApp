import { describe, expect, test } from "vitest"

import {
  buildCurve,
  curveCsv,
  defaultPK,
  equivalenceStep,
  equivalenceVolume,
  finalStep,
  phAt,
  type Mode,
  type Setup,
} from "./titration"

function setup(mode: Mode): Setup {
  return {
    mode,
    sampleVolume: 25,
    sampleConcentration: 0.1,
    titrantConcentration: 0.1,
    pK: defaultPK[mode],
  }
}

describe("aqueous acid–base titration", () => {
  test("agrees with the strong-acid textbook checkpoints", () => {
    const settings = setup("strongAcid")
    expect(phAt(settings, 0)).toBeCloseTo(1, 10)
    expect(phAt(settings, 12.5)).toBeCloseTo(1.477121, 6)
    expect(phAt(settings, 25)).toBeCloseTo(7, 10)
    expect(phAt(settings, 50)).toBeCloseTo(12.522879, 6)
  })

  test("includes water and the conjugate species for weak acid and weak base", () => {
    const acid = setup("weakAcid")
    const base = setup("weakBase")
    expect(phAt(acid, 0)).toBeCloseTo(2.88, 2)
    expect(phAt(acid, 12.5)).toBeCloseTo(4.75, 2)
    expect(phAt(acid, 25)).toBeCloseTo(8.72, 2)
    expect(phAt(base, 0)).toBeCloseTo(11.12, 2)
    expect(phAt(base, 12.5)).toBeCloseTo(9.25, 2)
    expect(phAt(base, 25)).toBeCloseTo(5.28, 2)
  })

  test("uses one-to-one stoichiometry for the volume and samples equivalence exactly", () => {
    const settings = {
      ...setup("strongAcid"),
      sampleVolume: 10,
      sampleConcentration: 0.25,
      titrantConcentration: 0.4,
    }
    expect(equivalenceVolume(settings)).toBe(6.25)
    const points = buildCurve(settings)
    expect(points).toHaveLength(finalStep + 1)
    expect(points[0]?.volume).toBe(0)
    expect(points[equivalenceStep / 2]?.volume).toBe(3.125)
    expect(points[equivalenceStep]).toEqual({
      volume: 6.25,
      ph: expect.closeTo(7, 10),
    })
    expect(points[finalStep]?.volume).toBe(12.5)
  })

  test("keeps dilute and extreme pK curves finite and monotonic", () => {
    for (const mode of ["strongAcid", "weakAcid", "weakBase"] as const) {
      for (const pK of [0, 14]) {
        const points = buildCurve({
          ...setup(mode),
          sampleVolume: 1,
          sampleConcentration: 0.001,
          titrantConcentration: 1,
          pK,
        })
        expect(
          points.every(({ ph }) => Number.isFinite(ph) && ph >= 0 && ph <= 14)
        ).toBe(true)
        expect(
          points
            .slice(1)
            .every(({ ph }, index) =>
              mode === "weakBase"
                ? ph <= points[index]!.ph
                : ph >= points[index]!.ph
            )
        ).toBe(true)
      }
    }
  })
})

test("exports a decimal-dot CSV with the plotted volumes and pH", () => {
  const points = buildCurve(setup("weakAcid"))
  const rows = curveCsv(points).split("\r\n")
  expect(rows[0]).toBe("titrant_mL,pH")
  expect(rows[1]).toMatch(/^0,2\.877\d{3}$/)
  expect(rows[equivalenceStep + 1]).toMatch(/^25,8\.724\d{3}$/)
  expect(rows.at(-1)).toBe("")
})
