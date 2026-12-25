import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { example, estimate, type Field } from "./core/brick"
import BrickCalculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

function calc(changes: Partial<Record<Field, string>> = {}) {
  return estimate({ ...example("metric", "en"), ...changes }, "metric", "en")
}
test("calculates a single leaf in metric and imperial units", () => {
  expect(calc().result).toEqual({
    order: "672",
    bare: "640",
    net: "10.8",
    density: "59.259",
  })
  expect(estimate(example("us", "en"), "us", "en").result).toEqual({
    order: "1,037",
    bare: "988",
    net: "144",
    density: "6.857",
  })
  expect(estimate(example("metric", "de"), "metric", "de").result?.net).toBe(
    "10,8"
  )
})
test("adds waste before rounding and preserves exact boundaries", () => {
  expect(calc({ length: "6.000000001" }).result?.order).toBe("673")
  expect(
    calc({
      length: "1",
      height: "1",
      openings: "",
      width: "990",
      rise: "1000",
      joint: "0",
      waste: "5",
    }).result
  ).toMatchObject({ bare: "2", order: "2" })
  expect(calc({ waste: "" }).result?.order).toBe("640")
  expect(calc({ length: "0.001", openings: "0" }).result?.net).toBe("0.002")
})
test("handles missing, impossible or malformed values", () => {
  expect(
    calc({ height: "", openings: "", width: "", rise: "", joint: "" }).result
  ).toBeUndefined()
  expect(
    calc({
      length: "0",
      openings: "-1",
      width: "bad",
      joint: "-1",
      rise: "1e3",
      waste: "1234567890123",
    }).errors
  ).toEqual({
    length: "positive",
    openings: "negative",
    width: "invalid",
    joint: "negative",
    rise: "invalid",
    waste: "invalid",
  })
  expect(calc({ openings: "12" }).errors.openings).toBe("deduct")
})
test("keeps independent worksheets and disables copying stale values", () => {
  render(<BrickCalculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const openings = () => screen.getByLabelText(/Total door/)
  fireEvent.change(openings(), { target: { value: "14" } })
  expect(screen.getByText(m.deduct)).toBeTruthy()
  expect(screen.queryByText(m.prompt)).toBeNull()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.us))
  expect(screen.getByText("1,037")).toBeTruthy()
  fireEvent.click(button(m.metric))
  expect(openings()).toHaveProperty("value", "14")
  fireEvent.click(button(m.reset))
  expect(screen.getByText("672")).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", false)
})
