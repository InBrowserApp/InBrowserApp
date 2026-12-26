import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, type Inputs, type Unit } from "./core/filament"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
const sample = { gross: "500", tare: "200", density: "1.24", job: "325" }
function run(patch: Partial<Inputs> = {}, unit: Unit = "g") {
  return calculate({ ...sample, ...patch }, 1.75, unit, "en")
}

test("subtracts tare and compares the full-precision length before rounding", () => {
  expect(run().grams?.toString()).toBe("300")
  expect(run().meters?.toNumber()).toBeCloseTo(100.585085825, 8)
  expect(run().balance?.toString()).toBe("-25")
  expect(run({ job: "100.59" }, "m").balance?.toNumber()).toBeCloseTo(
    -0.004914175,
    8
  )
  expect(run({ gross: "0.3", tare: "0.1", job: "0.2" }).balance?.isZero()).toBe(
    true
  )
  expect(run({ gross: "200" }).meters?.isZero()).toBe(true)
})
test("handles a different diameter and decimal commas", () => {
  const r = calculate(
    { gross: "535,5", tare: "175,5", job: "100", density: "1,27" },
    2.85,
    "m",
    "de"
  )
  expect(r.grams?.toString()).toBe("360")
  expect(r.meters?.toNumber()).toBeCloseTo(
    (4 * 360) / (Math.PI * 2.85 ** 2 * 1.27),
    10
  )
})
test("rejects ambiguous density grouping without rejecting grouped weights or Thai digits", () => {
  const grouped = { ...sample, gross: "1.500", tare: "1.200", density: "1,240" }
  const localized = calculate(grouped, 1.75, "m", "de")
  expect(localized.meters?.eq(run().meters!)).toBe(true)
  const wrong = calculate({ ...grouped, density: "1.240" }, 1.75, "m", "de")
  expect(wrong.errors.density).toBe("positive")
  expect(wrong.grams?.toString()).toBe("300")
  expect(wrong.meters).toBeUndefined()
  expect(run({ density: "1,240" }).errors.density).toBe("positive")
  const thai = calculate(
    { ...sample, gross: "๕๐๐", density: "๑.๒๔" },
    1.75,
    "g",
    "th"
  )
  expect(thai.meters?.eq(run().meters!)).toBe(true)
})
test("keeps the measured mass when only length inputs are invalid", () => {
  expect(
    run({ gross: "-1", job: "0", tare: "x", density: "-3" }).errors
  ).toEqual({
    gross: "invalid",
    tare: "invalid",
    density: "positive",
    job: "positive",
  })
  expect(run({ tare: "501" }).errors.tare).toBe("lighter")
  expect(run({ density: "0" }).balance?.toString()).toBe("-25")
  expect(run({ density: "" }, "m").balance).toBeUndefined()
  expect(run({ job: "" }).balance).toBeUndefined()
  expect(run({ job: "1e300" }).errors.job).toBe("positive")
  expect(run({ job: "9".repeat(21) }).errors.job).toBe("positive")
})
test("loads a spool, checks a print in both units and clears the estimate", () => {
  render(<Calculator lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label, { exact: false }), {
      target: { value },
    })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("100.59 m")).toBeTruthy()
  expect(screen.getByText("25 g")).toBeTruthy()
  change(m.job, "300")
  expect(screen.getByText(m.exact)).toBeTruthy()
  change(m.unit, "m")
  change(m.job, "100")
  expect(screen.getByText("0.59 m")).toBeTruthy()
  change(m.diameter, "2.85")
  expect(screen.getByText(m.short)).toBeTruthy()
  change(m.material, "custom")
  expect(screen.queryByText(m.short)).toBeNull()
  change(m.density, "1,240")
  expect(screen.getByRole("alert").textContent).toBe(
    m.densityError.replace("{value}", "1.24")
  )
  change(m.density, "1.2")
  expect(screen.getByText(m.short)).toBeTruthy()
  change(m.tare, "502")
  expect(screen.getByRole("alert").textContent).toBe(m.lighter)
  click(m.clear)
  change(m.gross, "1")
  change(m.tare, "1")
  change(m.job, "0.001")
  expect(screen.getByText("0.001 g")).toBeTruthy()
  change(m.job, "0.0000001")
  expect(screen.getByText("1E-7 g")).toBeTruthy()
})
