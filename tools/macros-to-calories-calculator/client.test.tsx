import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate } from "./core/energy"
import m from "./messages/en.json"

const blank = { carbs: "", protein: "", fat: "", servings: "1" }
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("computes percentages from energy and divides the batch into equal servings", () => {
  const { result } = calculate(
    { carbs: "46", protein: "8", fat: "18", servings: "2" },
    "en"
  )
  expect(result?.total).toBe("378 kcal")
  expect(result?.portion).toBe("189 kcal")
  expect(result?.rows.map((r) => [r.energy, r.percent])).toEqual([
    ["184 kcal", "48.7%"],
    ["32 kcal", "8.5%"],
    ["162 kcal", "42.9%"],
  ])
})
test("distinguishes blank, zero and small amounts", () => {
  expect(calculate(blank, "en").result).toBeUndefined()
  const zero = calculate({ ...blank, protein: "0" }, "en").result
  expect(zero?.total).toBe("0 kcal")
  expect(zero?.rows.map((r) => r.share)).toEqual([null, null, null])
  const tiny = calculate({ ...blank, fat: "0.001" }, "en").result
  expect(tiny?.total).toBe("0.009 kcal")
  expect(tiny?.rows.map((r) => r.share)).toEqual([0, 0, 1])
})
test.each([
  ["de", "1,5"],
  ["ar", "١٫٥"],
  ["ja", "１．５"],
  ["th", "๑.๕"],
])("parses %s grams", (lang, protein) => {
  expect(calculate({ ...blank, protein }, lang).result?.total).toBe(
    (6).toLocaleString(lang) + " kcal"
  )
})
test("rejects negative or malformed entries and missing or fractional counts", () => {
  for (const servings of ["", "0", "-1", "0.5", "NaN"])
    expect(
      calculate({ ...blank, fat: "3", servings }, "en").result
    ).toBeUndefined()
  for (const carbs of ["-1", "5g", "1e2"])
    expect(calculate({ ...blank, carbs }, "en").invalid.carbs).toBe(true)
})
test("loads, copies, edits and clears a batch", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} lang="en" />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Fat: 18 g · 162 kcal · 42.9%")
  )
  fireEvent.change(screen.getByLabelText(m.servings), {
    target: { value: "0" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.countError)
  expect(screen.queryByText("189 kcal")).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(screen.getByLabelText(m.servings)).toHaveProperty("value", "1")
})
test("copies parsed quantities without negative zero or pasted direction overrides", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} lang="en" />)
  fireEvent.change(screen.getByLabelText("Carbohydrate (g)"), {
    target: { value: "-0" },
  })
  fireEvent.change(screen.getByLabelText("Protein (g)"), {
    target: { value: "1\u202e23" },
  })
  fireEvent.change(screen.getByLabelText(m.servings), {
    target: { value: "0\u202e2" },
  })
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    [
      "Total calories: 492 kcal",
      "Number of servings: 2",
      "Per serving: 246 kcal",
      "Carbohydrate: 0 g · 0 kcal · 0%",
      "Protein: 123 g · 492 kcal · 100%",
      "Fat: 0 g · 0 kcal · 0%",
    ].join("\n")
  )
})
