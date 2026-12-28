import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { example, estimate, type Field } from "./core/pavers"
import PaverCalculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

function calc(changes: Partial<Record<Field, string>> = {}, lang = "en") {
  return estimate({ ...example("metric"), ...changes }, "metric", lang)
}
test("matches a rectangular patio with one joint included in each paver dimension", () => {
  expect(calc().result).toEqual({
    order: "1,100",
    bare: "1,000",
    area: "20 m²",
    gravel: "2 m³",
    sand: "0.5 m³",
    edge: "18 m",
  })
  expect(estimate(example("us"), "us", "en").result).toEqual({
    order: "594",
    bare: "540",
    area: "120 ft²",
    gravel: "40 ft³ (1.481 yd³)",
    sand: "10 ft³ (0.37 yd³)",
    edge: "44 ft",
  })
})
test("applies waste to the unrounded count only", () => {
  expect(calc({ length: "5.00000000001" }).result?.order).toBe("1,101")
  expect(
    calc({ length: "1", width: "1", long: "990", short: "1000" }).result
  ).toMatchObject({ bare: "2", order: "2" })
  expect(calc({ waste: "", base: "", bed: "" }).result).toMatchObject({
    order: "1,000",
    gravel: "0 m³",
    sand: "0 m³",
  })
})
test("accepts local decimals and keeps small volumes visible", () => {
  expect(calc({ length: "２．５" }).result?.order).toBe("550")
  expect(calc({ length: "2,5", bed: "0,001" }, "de").result).toMatchObject({
    sand: "0,00001 m³",
    order: "550",
  })
})
test("rejects invalid dimensions and negative allowances", () => {
  expect(calc({ width: "" }).result).toBeUndefined()
  expect(
    calc({
      width: "0",
      long: "-1",
      short: "bad",
      waste: "-2",
      bed: "1e2",
      base: "1,000",
      length: "1234567890123",
    }).errors
  ).toEqual({
    width: "positive",
    long: "positive",
    short: "invalid",
    waste: "negative",
    bed: "invalid",
    base: "invalid",
    length: "invalid",
  })
  expect(calc({ bed: "1".repeat(50) }).errors.bed).toBe("invalid")
})
test("keeps unit systems independent and suppresses stale estimates", () => {
  render(<PaverCalculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const length = screen.getAllByRole("textbox")[0]!
  fireEvent.change(length, { target: { value: "" } })
  expect(screen.getByText(m.prompt)).toBeTruthy()
  fireEvent.change(length, { target: { value: "0" } })
  expect(screen.getByText(m.positive)).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.us))
  expect(screen.getByText("594")).toBeTruthy()
  fireEvent.click(button(m.metric))
  expect(length).toHaveProperty("value", "0")
  fireEvent.click(button(m.reset))
  expect(screen.getByText("1,100")).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", false)
})
test("counts only typed digits and associates the joint guidance with required sizes", () => {
  expect(calc({ length: ".123456789012" }).result?.order).toBe("28")
  expect(calc({ width: "２，５" }, "de").result?.order).toBe("688")
  render(<PaverCalculator lang="he" messages={m} />)
  const inputs = screen.getAllByRole("textbox")
  expect(inputs.map((input) => input.hasAttribute("required"))).toEqual([
    true,
    true,
    true,
    true,
    false,
    false,
    false,
  ])
  for (const input of inputs.slice(2, 4))
    expect(input.getAttribute("aria-describedby")).toBe(
      screen.getByText(m.hint).id
    )
  fireEvent.change(inputs[0]!, { target: { value: "1\u202E23" } })
  expect(inputs[0]).toHaveProperty("value", "123")
})
