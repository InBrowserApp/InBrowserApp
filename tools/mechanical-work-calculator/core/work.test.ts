import { expect, it } from "vitest"
import { calculate } from "./work"

const values = { force: "100", distance: "5", angle: "60", time: "10" }
const si = { force: "N", distance: "m", time: "s", work: "J" }
it("projects a force and preserves the sign of work and power", () => {
  for (const [angle, work, component, power] of [
    ["0", "500", "100 N", "50 W"],
    ["60", "250", "50 N", "25 W"],
    ["90", "0", "0 N", "0 W"],
    ["120", "-250", "-50 N", "-25 W"],
    ["180", "-500", "-100 N", "-50 W"],
  ] as const)
    expect(calculate({ ...values, angle }, si, "en").result).toMatchObject({
      work,
      component,
      power,
    })
})
it("converts both inputs and outputs before rounding", () => {
  expect(
    calculate(
      { ...values, time: "1" },
      { ...si, force: "lbf", distance: "ft", work: "ft·lbf", time: "min" },
      "en"
    ).result
  ).toMatchObject({ work: "250", power: "5.649241451 W" })
  expect(
    calculate(
      { ...values, angle: "0", distance: "360", time: "" },
      { ...si, force: "kN", distance: "cm", work: "Wh" },
      "en"
    ).result
  ).toMatchObject({ work: "100", power: null })
})
it("handles zero and near-perpendicular forces without negative zero or cancellation", () => {
  for (const k of ["distance", "force"])
    expect(
      calculate({ ...values, [k]: "0", angle: "180" }, si, "en").result
    ).toMatchObject({ work: "0", angle: null, power: "0 W" })
  expect(
    calculate({ ...values, angle: "90.0000000000000001" }, si, "en").result
      ?.work
  ).toBe("-8.72664626E-16")
})
it("reads localized numbers and rejects ambiguous groups, invalid ranges and incomplete fields", () => {
  for (const distance of ["1,5", "1.5"])
    expect(calculate({ ...values, distance }, si, "de").result?.work).toBe("75")
  for (const force of ["1.234", "abc", "2e5", "123456789012345678901", "−1"])
    expect(calculate({ ...values, force }, si, "de").invalid).toEqual(["force"])
  expect(
    calculate({ ...values, angle: "181", time: "0", distance: "-1" }, si, "en")
      .invalid
  ).toEqual(["distance", "angle", "time"])
  for (const k of ["force", "distance", "angle"])
    expect(calculate({ ...values, [k]: " " }, si, "en")).toEqual({
      invalid: [],
    })
})
