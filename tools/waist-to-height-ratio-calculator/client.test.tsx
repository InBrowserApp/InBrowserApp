import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, sample, type Unit } from "./core/ratio"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
function ratio(height: string, waist: string, unit: Unit = "cm", lang = "en") {
  return calculate(
    { height: { text: height, unit }, waist: { text: waist, unit } },
    unit,
    lang
  ).result
}
test.each([
  ["79.99", "< 0.4", "below"],
  ["80", "0.4", "healthy"],
  ["99.99", "< 0.5", "healthy"],
  ["100", "0.5", "increased"],
  ["119.99", "< 0.6", "increased"],
  ["120", "0.6", "high"],
])("classifies a %s cm waist before rounding", (waist, value, category) => {
  expect(ratio("200", waist)).toEqual({ value, category, half: "100 cm" })
})
test("keeps original precision across mixed units and localized decimals", () => {
  expect(ratio("67", "38", "in")).toEqual({
    value: "0.567",
    category: "increased",
    half: "33.5 in",
  })
  expect(ratio("１７０", "８４，９", "cm", "de")?.value).toBe("0,499")
  expect(
    calculate({ ...sample, waist: { text: "35", unit: "in" } }, "cm", "en")
      .result?.value
  ).toBe("0.494")
  expect(
    calculate({ height: { text: "", unit: "cm" } }, "in", "en").result
  ).toBeUndefined()
})
test("rounds converted limits inward without clamping invalid measurements", () => {
  const converted = (text: string) =>
    calculate({ height: { text, unit: "cm" } }, "in", "en").rows[0]!.text
  expect(converted("50")).toBe("19.68504")
  expect(ratio(converted("50"), "10", "in")).toBeDefined()
  expect(ratio("19.685039", "10", "in")).toBeUndefined()
  expect(converted("25.4")).toBe("10")
})
test("does not classify invalid values", () => {
  for (const text of ["1e2", "0", "301", "-1", "bad", "9"])
    expect(ratio("180", text)).toBeUndefined()
  expect(ratio("49", "55")).toBeUndefined()
  expect(
    calculate({ height: { text: "bad", unit: "in" } }, "cm", "en").rows[0]
  ).toMatchObject({ text: "bad", cm: null })
})
test("switches units, restores entries and clears errors", () => {
  render(<Calculator lang="en" messages={m} />)
  const unit = screen.getByRole("combobox")
  const edit = (element: HTMLElement, value: string) =>
    fireEvent.change(element, { target: { value } })
  const height = screen.getByLabelText(/Height/)
  const waist = screen.getByLabelText(/Waist/)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("0.45")).toBeTruthy()
  edit(unit, "in")
  expect(height).toHaveProperty("value", "70.866142")
  expect(screen.getByText("0.45")).toBeTruthy()
  edit(unit, "cm")
  expect(height).toHaveProperty("value", "180")
  edit(waist, "0")
  expect(screen.getByText(m.waistError)).toBeTruthy()
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  edit(waist, "90")
  expect(screen.getByText("0.5")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(height)
  expect(waist).toHaveProperty("value", "")
})
