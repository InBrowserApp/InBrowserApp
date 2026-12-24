import {
  waitFor,
  cleanup,
  render,
  screen,
  fireEvent,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { calculate, example } from "./core/baker"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("uses all flour as the base and scales from unrounded weights", () => {
  const { result } = calculate({ ...example, target: "1,290" }, [], "en")
  expect(result).toEqual({
    hydration: "70%",
    total: "860 g",
    scaled: "1,290 g",
    rows: [
      { weight: "750 g", ratio: "100%" },
      { weight: "525 g", ratio: "70%" },
      { weight: "15 g", ratio: "2%" },
    ],
  })
  expect(
    calculate({ ...example, target: "1000" }, [], "en").result?.rows.map(
      (r) => r!.weight
    )
  ).toEqual(["581.4 g", "406.98 g", "11.63 g"])
})
test("keeps zeros, distinguishes omitted ingredients and marks tiny quantities", () => {
  const data = { ...example, water: "0", salt: "" }
  const { result } = calculate(
    data,
    [{ id: 1, name: "", weight: "0.001" }],
    "en"
  )
  expect(result?.rows.slice(1)).toEqual([
    { weight: "0 g", ratio: "0%" },
    null,
    { weight: "<0.01 g", ratio: "<0.01%" },
  ])
  expect(
    calculate({ ...example, water: "352,5" }, [], "de").result?.hydration
  ).toBe("70,5 %")
  expect(
    calculate({ ...example, flour: "٥٠٠", water: "٣٥٠" }, [], "ar").result
  ).toEqual(calculate(example, [], "ar").result)
})
test("rejects invalid weights and missing required input", () => {
  for (const patch of [
    { flour: "0" },
    { water: " " },
    { salt: "-1" },
    { target: "0" },
    { target: "1e3" },
    { water: "1,3,4" },
    { water: "9".repeat(16) },
  ]) {
    expect(calculate({ ...example, ...patch }, [], "en").result).toBeNull()
  }
  expect(
    calculate(example, [{ id: 1, name: "", weight: "-1" }], "en").result
  ).toBeNull()
})
test("adds named ingredients, copies results and resets without stale values", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click(m.add)
  click(m.add)
  fill(m.weight + " 1", "20")
  expect(screen.getByText("Ingredient 1")).toBeTruthy()
  fill(m.name + " 1", "Oil")
  fill(m.target, "1760")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Oil · 4% · 40 g")
  )
  expect(screen.getByText("880 g")).toBeTruthy()
  click(m.remove + " Oil")
  expect(screen.getByText("860 g")).toBeTruthy()
  fill(m.salt, "-1")
  expect(screen.getByText(m.invalid)).toBeTruthy()
  expect(screen.queryByRole("table")).toBeNull()
  fill(m.salt, "")
  fill(m.target, "0")
  expect(screen.getByText(m.positive)).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("860 g")).toBeTruthy()
})

test("accepts spaces as thousands separators only for matching locales", () => {
  const input = { ...example, target: "1 290" }
  for (const lang of ["fr", "pl", "no", "ru", "sv"]) {
    expect(calculate(input, [], lang).result).toEqual(
      calculate({ ...example, target: "1290" }, [], lang).result
    )
  }
  expect(calculate(input, [], "en").result).toBeNull()
  expect(calculate({ ...example, water: "3 50" }, [], "fr").result).toBeNull()
})

test("keeps pasted digits consistent with the calculation and isolates mixed-direction output", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  const water = screen.getByLabelText<HTMLInputElement>(m.water)
  fireEvent.change(water, { target: { value: "\u202e053" } })
  expect(water.value).toBe("053")
  const add = screen.getByRole("button", { name: m.add })
  fireEvent.click(add)
  const name = screen.getByLabelText(m.name + " 1")
  await waitFor(() => expect(document.activeElement).toBe(name))
  fireEvent.change(name, { target: { value: "Oil" } })
  expect(screen.queryByRole("table")).toBeNull()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  fireEvent.change(screen.getByLabelText(m.weight + " 1"), {
    target: { value: "20" },
  })
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2068Oil\u2069 · \u20684%\u2069 · \u206820")
  )
  fireEvent.click(screen.getByRole("button", { name: m.remove + " Oil" }))
  expect(document.activeElement).toBe(add)
})
