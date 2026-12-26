import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { example, estimate, type Field } from "./core/grout"
import GroutCalculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

function calc(changes: Partial<Record<Field, string>> = {}) {
  return estimate({ ...example("metric", "en"), ...changes }, "metric", "en")
}

test("uses the product formula, then adds waste before rounding up", () => {
  expect(calc().result).toEqual({
    order: "2",
    total: "5.28",
    base: "4.8",
    rate: "0.24",
    coverage: "20.833",
  })
  expect(calc({ waste: "" }).result?.order).toBe("1")
  expect(calc({ bag: "5.28" }).result?.order).toBe("1")
  expect(calc({ bag: "5.2799999999" }).result?.order).toBe("2")
  expect(calc({ joint: "0.01" }).result?.rate).toBe("0.0008")
  expect(calc({ width: "600", length: "300" }).result).toEqual(calc().result)
})

test("converts inch measurements and square feet to pounds while keeping the kg/L factor", () => {
  expect(estimate(example("us", "en"), "us", "en").result).toEqual({
    order: "2",
    total: "10.73",
    base: "9.754",
    rate: "0.049",
    coverage: "205.036",
  })
  expect(estimate(example("metric", "de"), "metric", "de").result?.total).toBe(
    "5,28"
  )
})

test("clears incomplete estimates and flags invalid dimensions", () => {
  expect(calc({ area: "" })).toEqual({ errors: {} })
  expect(
    calc({
      area: "0",
      width: "bad",
      depth: "-2",
      factor: "1e2",
      bag: "1234567890123",
      waste: "-1",
    }).errors
  ).toEqual({
    area: "positive",
    width: "invalid",
    depth: "positive",
    factor: "invalid",
    bag: "invalid",
    waste: "negative",
  })
})

test("retains each unit system, resets the selected example and prevents copying stale results", () => {
  render(<GroutCalculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const area = () => screen.getByLabelText(/Area to tile/)
  fireEvent.change(area(), { target: { value: "" } })
  expect(screen.getByText(m.prompt)).toBeTruthy()
  fireEvent.change(area(), { target: { value: "-3" } })
  expect(screen.getByText(m.positive)).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.us))
  expect(screen.getByText("10.73 lb")).toBeTruthy()
  fireEvent.click(button(m.metric))
  expect(area()).toHaveProperty("value", "-3")
  fireEvent.click(button(m.reset))
  expect(screen.getByText("2 × 5 kg")).toBeTruthy()
  expect(screen.getByText("5.28 kg")).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", false)
})
