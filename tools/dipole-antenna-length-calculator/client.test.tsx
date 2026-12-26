import { afterEach, expect, test } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { calculate, dimensions } from "./core/dip"
import DipoleCalculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const example = { target: "7.2", current: "10", measured: "7.1" }
test("uses a single 468 ft rule for both units and ignores inactive measurements", () => {
  const { leg } = calculate({ ...example, measured: "bad" }, "m", false, "en")
  expect(leg).toBeCloseTo(9.906, 12)
  expect(dimensions(leg! * 2, "en")).toEqual(["19.812\u00a0m", "65\u00a0ft"])
  expect(dimensions(0.0254, "de")).toEqual(["2,54\u00a0cm", "1\u00a0in"])
})
test("corrects one leg from measured fundamental resonance in either direction", () => {
  for (const [unit, current] of [
    ["m", "0.3048"],
    ["ft", "1"],
    ["cm", "30.48"],
    ["in", "12"],
  ] as const) {
    for (const measured of ["6", "7.2", "8"]) {
      const x = calculate({ ...example, current, measured }, unit, true, "en")
      expect(x.leg).toBeCloseTo((0.3048 * Number(measured)) / 7.2, 14)
      if (measured === "7.2")
        expect(dimensions(x.leg!, "en")[1]).toBe("1\u00a0ft")
      expect(x.change).toBeCloseTo(x.leg! - 0.3048, 14)
    }
  }
})
test("parses local decimals and rejects grouping, zero, out-of-range and missing inputs", () => {
  expect(
    calculate({ ...example, target: "७.२" }, "m", false, "hi").leg
  ).toBeCloseTo(9.906)
  expect(
    calculate({ ...example, target: "7,2" }, "m", false, "de").leg
  ).toBeCloseTo(9.906)
  expect(
    calculate(
      { target: "7.200", measured: "0", current: "1e7" },
      "m",
      true,
      "de"
    ).errors
  ).toEqual({ target: "invalid", measured: "invalid", current: "range" })
  expect(
    calculate({ ...example, target: "1e-7" }, "m", false, "en").errors.target
  ).toBe("range")
  expect(calculate({ ...example, current: "" }, "m", true, "en")).toEqual({
    errors: {},
  })
})
test("updates dimensions, adjustment and copy state and recovers from errors", () => {
  render(<DipoleCalculator lang="en" messages={m} />)
  const copy = () =>
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy })
  expect(copy().disabled).toBe(true)
  screen.getByText(m.prompt)
  fireEvent.click(screen.getByText(m.example))
  expect(copy().disabled).toBe(false)
  screen.getByText("32.5 ft")
  fireEvent.click(screen.getByLabelText(m.retune))
  screen.getByText(m.incomplete)
  expect(copy().disabled).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  screen.getByText(m.trim)
  screen.getByText("13.889 cm")
  const change = (key: keyof typeof m, value: string) =>
    fireEvent.change(screen.getByLabelText(m[key]), { target: { value } })
  change("unit", "ft")
  change("measured", "7.2")
  screen.getByText(m.same)
  change("measured", "7.3")
  screen.getByText(m.add)
  change("target", "-1")
  screen.getByRole("alert")
  expect(screen.queryByText(m.incomplete)).toBeNull()
  expect(copy().disabled).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.incomplete)
  expect(screen.getByLabelText(m.target)).toBe(document.activeElement)
})

test("accepts full-width frequencies without interpreting grouping as a decimal", () => {
  expect(
    calculate({ ...example, target: "７．２" }, "m", false, "ja").leg
  ).toBeCloseTo(9.906)
  expect(
    calculate({ ...example, target: "１４５" }, "m", false, "zh-CN").leg
  ).toBeCloseTo((234 * 0.3048) / 145)
  expect(
    calculate({ ...example, target: "７，２００" }, "m", false, "en").errors
      .target
  ).toBe("invalid")
})
