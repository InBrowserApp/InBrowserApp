import { expect, it } from "vitest"
import { calculate, defaults, example, blank } from "./oscillation"

it("distinguishes radians per second, cycles per second and time per cycle", () => {
  const { rows } = calculate("motion", "frequency", example, defaults, "en")
  expect(rows?.map((r) => [r.value, r.unit])).toEqual([
    ["1.591549431", "Hz"],
    ["0.6283185307", "s"],
    ["10", "rad/s"],
  ])
})
it("uses the same stiffness with metric prefixes and localized numbers", () => {
  for (const [lang, rate] of [
    ["fr", "0,2"],
    ["ar", "٠٫٢"],
    ["ja", "０．２"],
  ] as const) {
    const { rows } = calculate(
      "motion",
      "frequency",
      { ...blank, mass: "2000", rate },
      { ...defaults, mass: "g", rate: "N/mm" },
      lang
    )
    expect(rows?.[2]?.value).toBe((10).toLocaleString(lang))
  }
})
it("uses standard gravity to distinguish pounds mass from pounds force", () => {
  const { rows } = calculate(
    "motion",
    "frequency",
    { ...blank, mass: "1", rate: "1" },
    { ...defaults, mass: "lb", rate: "lbf/in" },
    "en"
  )
  expect(Number(rows?.[2]?.value)).toBeCloseTo(Math.sqrt(9.80665 / 0.0254), 7)
})
it("finds stiffness from a period and mass from frequency in selected units", () => {
  const units = { mass: "g", rate: "N/mm", frequency: "kHz", period: "ms" }
  const rate = calculate(
    "rate",
    "period",
    { ...blank, period: "1000", mass: "2000" },
    units,
    "en"
  )
  expect(Number(rate.rows?.[0]?.value)).toBeCloseTo(
    (8 * Math.PI ** 2) / 1000,
    10
  )
  const mass = calculate(
    "mass",
    "frequency",
    { ...blank, rate: "0.2", frequency: "0.002" },
    units,
    "en"
  )
  expect(Number(mass.rows?.[0]?.value)).toBeCloseTo(
    200000 / (4 * Math.PI) ** 2,
    5
  )
})
it("suppresses partial decimals only while editing and reports every invalid input", () => {
  for (const mass of ["0", "."]) {
    const input = { ...example, mass }
    expect(
      calculate("motion", "frequency", input, defaults, "en", "mass").errors
    ).toEqual({})
    expect(
      calculate("motion", "frequency", input, defaults, "en").errors
    ).toEqual({ mass: "positive" })
  }
  for (const rate of ["1e3", "1,000", "1".repeat(49)]) {
    expect(
      calculate(
        "motion",
        "frequency",
        { ...example, mass: "-1", rate },
        defaults,
        "en",
        "mass"
      ).errors
    ).toEqual({
      mass: "positive",
      rate: rate.length > 48 ? "tooLong" : "positive",
    })
  }
  expect(
    calculate("motion", "frequency", blank, defaults, "en").rows
  ).toBeUndefined()
})

it("rounds the measured value directly at a display midpoint", () => {
  for (const [known, value, expected] of [
    ["frequency", "1.5930000005", "1.593000001"],
    ["frequency", "1.59300000049999999999999", "1.593"],
    ["period", "2.1450000005", "2.145000001"],
  ] as const) {
    const { rows } = calculate(
      "rate",
      known,
      { ...example, [known]: value },
      defaults,
      "en"
    )
    expect(rows?.find((row) => row.key === known)?.value).toBe(expected)
  }
})
