import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { example, calculate } from "./core/tire"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("compares nominal tire geometry before rounding", () => {
  const estimate = calculate(example, "en").result!
  expect(estimate.rows.map((row) => row.values)).toEqual([
    ["205 mm", "225 mm"],
    ["112.75 mm", "101.25 mm"],
    ["406.4 mm", "431.8 mm"],
    ["631.9 mm", "634.3 mm"],
    ["1,985.17 mm", "1,992.71 mm"],
    ["503.73", "501.83"],
  ])
  expect(estimate).toMatchObject({
    actual: "100.38 km/h",
    clearance: "+1.2 mm",
    change: "+2.4 mm (+0.38%)",
  })
  const us = calculate(
    { ...example, unit: "in", speedUnit: "mph", speed: "60" },
    "en"
  ).result!
  expect(us.actual).toBe("60.23 mph")
  expect(us.clearance).toBe("+0.05 in")
  expect(us.rows.at(-1)).toEqual({
    key: "perMile",
    values: ["810.68", "807.61"],
  })
})
test("recognizes common prefixes, ratings, spaces and localized speeds", () => {
  const data = {
    ...example,
    original: "p205 / 55 zr16 91V",
    replacement: "LT205/55R16 101/99S",
    speed: "32,5",
  }
  expect(calculate(data, "de").result).toMatchObject({
    actual: "32,5 km/h",
    clearance: "0 mm",
    change: "0 mm (0%)",
  })
  for (const speed of ["-1", "1000", "1e2", "bad"])
    expect(calculate({ ...data, speed }, "en").errors.speed).toBe(true)
  for (const replacement of [
    "225/45",
    "35x12.50R17",
    "205/0R16",
    "225/45R17.5",
    "225/45R17 junk",
  ])
    expect(calculate({ ...data, replacement }, "en").errors.replacement).toBe(
      true
    )
})
test("swaps, changes units and copies labeled comparisons", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click(m.swap)
  expect(screen.getByText("99.62 km/h")).toBeTruthy()
  change(m.speedUnit, "mph")
  change(m.units, "in")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("-0.05 in"))
  change(m.speed, "1000")
  expect(screen.getByRole("alert").textContent).toBe(m.invalidSpeed)
  change(m.speed, "")
  change(m.original, "205")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("+1.2 mm")).toBeTruthy()
})
test("isolates clipboard units for right-to-left paragraphs", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066205/55 R16\u2069")
  )
})
test("keeps geometry independent of service markings and local digits", () => {
  for (const replacement of [
    "225/45R17 94W XL",
    "225/45 ZR17 (94Y)",
    "225/45R17C 109/107T",
    "٢٢٥/٤٥ R١٧",
    "２２５／４５Ｒ１７",
    "२२५/४५ R१७",
    "๒๒๕/๔๕ R๑๗",
  ]) {
    expect(calculate({ ...example, replacement }, "en").result?.change).toBe(
      "+2.4 mm (+0.38%)"
    )
  }
})
test("omits a blank speed but copies a stopped vehicle reading", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  for (const value of ["", " 0 "]) {
    fireEvent.change(screen.getByLabelText(m.speed), { target: { value } })
    fireEvent.click(screen.getByRole("button", { name: m.copy }))
  }
  expect(writeText.mock.calls[0]![0]).not.toContain(m.actual)
  expect(writeText.mock.calls[1]![0]).toContain(
    "Speedometer reading: 0 km/h\nEstimated actual speed: 0 km/h"
  )
})
