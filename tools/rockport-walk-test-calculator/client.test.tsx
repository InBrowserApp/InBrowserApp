import { afterEach, expect, test } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import Client from "./client"
import { calculate, example, displayWeight } from "./core/rockport"
import m from "./messages/en.json"

afterEach(cleanup)
test("estimates relative oxygen uptake from a mile and converts seconds to minutes", () => {
  expect(calculate(example, "en").result).toEqual({
    time: "15:30",
    pace: "9:38",
    estimate: "38.9 mL/kg/min",
  })
  expect(
    calculate({ ...example, sex: "female", weight: "150", unit: "lb" }, "en")
      .result?.estimate
  ).toBe("32.9 mL/kg/min")
  expect(
    calculate(
      { ...example, minutes: "27", seconds: "24", weight: "70.1" },
      "en"
    ).result?.estimate
  ).toBe("< 0.1 mL/kg/min")
  expect(calculate({ ...example, minutes: "30" }, "en").invalid).toBe(true)
})
test("reads local weight and pulse, checks study limits and keeps blank fields empty", () => {
  expect(
    calculate({ ...example, weight: "７０,０" }, "de").result?.estimate
  ).toBe("38,9 mL/kg/min")
  expect(calculate({ ...example, pulse: "١٣٠" }, "ar").result).toBeDefined()
  expect(
    calculate(
      {
        ...example,
        age: "29",
        minutes: "15.5",
        seconds: "60",
        pulse: "251",
        weight: "1e2",
      },
      "en"
    ).errors
  ).toEqual({
    age: true,
    minutes: true,
    seconds: true,
    pulse: true,
    weight: true,
  })
  for (const weight of ["19", "351"])
    expect(calculate({ ...example, weight }, "en").errors.weight).toBe(true)
  expect(calculate({ ...example, weight: "", age: "" }, "en")).toEqual({
    errors: {},
  })
  expect(displayWeight({ ...example, weight: "" }, "lb", "en")).toBe("")
})
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("uses unrounded weight at a rounding tie and resets units", () => {
  render(<Client lang="en" messages={m} />)
  edit(m.unit, "lb")
  screen.getByDisplayValue("154.324")
  edit(m.weight, "188")
  edit(m.minutes, "23")
  edit(m.seconds, "40")
  screen.getByText("9.7 mL/kg/min")
  edit(m.unit, "kg")
  screen.getByText("9.7 mL/kg/min")
  edit(m.pulse, "131")
  edit(m.unit, "lb")
  screen.getByDisplayValue("188")
  edit(m.sex, "female")
  screen.getByText("3.2 mL/kg/min")
  edit(m.age, "70")
  screen.getByText(m.ageError)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  edit(m.age, "")
  screen.getByText(m.empty)
  fireEvent.click(screen.getByRole("button", { name: m.reset }))
  screen.getByDisplayValue("kg")
  screen.getByText("38.9 mL/kg/min")
})
test("reports unsupported results and renders RTL", () => {
  render(<Client lang="he" messages={m} />)
  edit(m.minutes, "50")
  screen.getByText(m.invalid)
})
test("re-entering the displayed weight preserves validation at either limit", () => {
  for (const [unit, weight, shown, valid] of [
    ["kg", "20", "44.093", true],
    ["kg", "350", "771.617", true],
    ["lb", "44.092", "19.999", false],
    ["lb", "771.618", "350.001", false],
    ["lb", "44.093", "20", true],
    ["lb", "771.617", "350", true],
  ] as const) {
    const target = unit === "kg" ? "lb" : "kg"
    const value = displayWeight({ ...example, weight, unit }, target, "en")
    expect(value).toBe(shown)
    expect(
      !calculate({ ...example, weight: value, unit: target }, "en").errors
        .weight
    ).toBe(valid)
  }
})
