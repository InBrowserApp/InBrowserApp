import { render, screen, fireEvent } from "@testing-library/react"
import { test, expect } from "vitest"
import Client from "./client"
import { calculate, example, switchUnit } from "./core/injector"
import m from "./messages/en.json"
const input = example("en")
const defaults = { power: 0, flow: 0, bsfc: 0 }
test("sizes static ratings independently of actual fuel demand", () => {
  const r = calculate(input, defaults, "size", "en").result!
  expect(r.lb).toBe(31.25)
  expect(r.cc).toBeCloseTo(314.99470139, 8)
  expect(r.total).toBe(100)
  expect(r.liters).toBeCloseTo(60.478982667, 8)
  const denser = calculate(
    { ...input, density: "1" },
    defaults,
    "size",
    "en"
  ).result!
  expect(denser.cc).toBeCloseTo(0.75 * r.cc, 10)
  expect(denser.lb).toBe(r.lb)
})
test("reverses a flow rating in either unit", () => {
  const r = calculate(input, defaults, "capacity", "en").result!
  expect(r.hp).toBeCloseTo(317.46565755, 7)
  expect(r.total).toBeCloseTo(158.73282877, 7)
  const rated = calculate(
    { ...input, flow: "31.25" },
    { ...defaults, flow: 1 },
    "capacity",
    "en"
  ).result!
  expect(rated.kw).toBeCloseTo(149.13997432, 8)
  expect(rated.hp).toBe(200)
})
test("converts metric measurements and localized decimal values", () => {
  const de = {
    ...example("de"),
    power: "１４９，１３９９７４３２",
    bsfc: "304,13869392",
  }
  const r = calculate(
    de,
    { ...defaults, power: 1, bsfc: 1 },
    "size",
    "de"
  ).result!
  expect(r.lb).toBeCloseTo(31.25, 7)
  expect(switchUnit(de, "power", 0, "de")).toBe("200")
  expect(switchUnit(input, "flow", 1, "en")).toBe("49.604009")
  expect(switchUnit(example("de"), "bsfc", 1, "de")).toBe("304,138694")
  expect(
    calculate({ ...input, duty: "๘๐" }, defaults, "size", "th").result?.total
  ).toBe(100)
})
test("ignores inactive quantities and rejects invalid data", () => {
  expect(
    calculate({ ...input, flow: "" }, defaults, "size", "en").result?.hp
  ).toBe(200)
  expect(calculate({ ...input, power: " " }, defaults, "size", "en")).toEqual({
    invalid: {},
  })
  expect(
    calculate(
      {
        ...input,
        power: "NaN",
        duty: "101",
        density: "0",
        count: "1.2",
        bsfc: "-2",
      },
      defaults,
      "size",
      "en"
    ).invalid
  ).toEqual({
    power: "positive",
    duty: "dutyError",
    count: "countError",
    density: "densityError",
    bsfc: "positive",
  })
  for (const density of ["", "-1", "0.01", "2.01"])
    expect(switchUnit({ ...input, density }, "flow", 1, "en")).toBe("")
  for (const power of ["", "0", "1e7", "2".repeat(33)])
    expect(switchUnit({ ...input, power }, "power", 1, "en")).toBe(power)
})
test("keeps the estimate on unit change and clears stale results", () => {
  render(<Client lang="en" messages={m} />)
  screen.getByText("31.25 lb/h")
  fireEvent.change(screen.getAllByRole("combobox")[0]!, {
    target: { value: "1" },
  })
  screen.getByText("31.25 lb/h")
  fireEvent.click(screen.getByText(m.capacity))
  screen.getByText("317.466 hp")
  fireEvent.change(screen.getByLabelText(m.count), { target: { value: "0" } })
  expect(screen.queryByText("317.466 hp")).toBeNull()
  screen.getByText(m.countError)
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("31.25 lb/h")
})
