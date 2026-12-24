import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, defaults, type Values, type Field } from "./core/flow"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const values = { flow: "60", diameter: "25", velocity: "2" }
const solve = (target: Field, patch: Partial<Values> = {}, lang = "en") =>
  calculate(target, { ...values, ...patch }, defaults, lang)
test("computes flow, area and both inverses in consistent units", () => {
  expect(solve("flow")).toMatchObject({
    result: "58.9048623",
    area: "490.873852 mm²",
  })
  expect(solve("velocity").result).toBe("2.03718327")
  expect(solve("diameter").result).toBe("25.2313252")
  const us = calculate(
    "flow",
    { ...values, diameter: "1", velocity: "1" },
    { flow: "US GPM", diameter: "in", velocity: "ft/s" },
    "en"
  )
  expect(Number(us.result)).toBeCloseTo(((Math.PI / 4) * 12 * 60) / 231, 8)
  expect(us.rates).toHaveLength(2)
})
test("zero flow and velocity are possible, but cannot specify a bore", () => {
  expect(solve("flow", { velocity: "-0" }).result).toBe("0")
  expect(solve("velocity", { flow: "0" }).result).toBe("0")
  for (const [flow, velocity] of [
    ["0", "1"],
    ["1", "0"],
    ["0", "0"],
  ] as const)
    expect(solve("diameter", { flow, velocity }).error).toBe("positive")
})
test("checks ranges and syntax without guessing thousands groups", () => {
  for (const diameter of ["0", "-1", "1.000", "1e4", "x", "2".repeat(21)])
    expect(solve("flow", { diameter }, "de").invalid).toEqual(["diameter"])
  expect(solve("flow", { velocity: "" }).result).toBeUndefined()
  expect(solve("flow", { diameter: "0.00001" }).result).toContain("E-")
  expect(solve("flow", { diameter: "10000000" }).result).toContain("E")
})
test("reads localized values", () => {
  for (const [lang, velocity] of [
    ["fr", "2,5"],
    ["ar", "٢٫٥"],
    ["th", "๒.๕"],
    ["ja", "２．５"],
    ["hi", "२.५"],
  ] as const)
    expect(solve("flow", { velocity }, lang).result).toBe(
      (73.6310778).toLocaleString(lang, { maximumSignificantDigits: 9 })
    )
})
const fill = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("keeps unit choices with their inputs, clears and loads an example", () => {
  render(<Client lang="en" messages={m} />)
  fill("Unit for Flow rate", "L/s")
  screen.getByText("0.981747704")
  fill(m.solve, "velocity")
  screen.getByDisplayValue("L/min")
  fill("Unit for Flow rate", "L/s")
  fill(m.solve, "flow")
  screen.getByDisplayValue("L/s")
  fill("Inside diameter d", "0")
  screen.getByRole("alert")
  click(m.clear)
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(
    screen.getByLabelText("Inside diameter d")
  )
  click(m.example)
  screen.getByText("58.9048623")
})
test("isolates values in a copied RTL calculation", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206658.9048623 L/min\u2069")
  )
})

test("keeps the same example when switching targets in decimal-comma locales", () => {
  render(<Client lang="de" messages={m} />)
  fill(m.solve, "diameter")
  screen.getByDisplayValue("58,9048623")
  screen.getByText("25")
  fill(m.solve, "velocity")
  screen.getByText("2")
  fill(m.solve, "flow")
  screen.getByText("58,9048623")
})
