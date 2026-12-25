import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { amount, measure, type Pan } from "./core/pan"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const pan: Pan = {
  shape: "round",
  unit: "in",
  size: "8",
  width: "",
  count: "1",
}
test("scales by squared diameter and normalizes inches before comparing", () => {
  const a = measure(pan, "en")
  expect(a.area).toBeCloseTo(16 * Math.PI, 10)
  expect(measure({ ...pan, size: "9" }, "en").cm2! / a.cm2!).toBeCloseTo(
    81 / 64,
    12
  )
  expect(measure({ ...pan, size: "20,32", unit: "cm" }, "de").cm2).toBeCloseTo(
    a.cm2!,
    10
  )
})
test("combines multiple pans and ignores unused dimensions", () => {
  const square = measure({ ...pan, shape: "square", count: "2" }, "en")
  expect(square.area).toBe(128)
  expect(measure({ ...pan, shape: "rectangle", width: "16" }, "en").cm2).toBe(
    square.cm2
  )
  expect(measure({ ...pan, shape: "rectangle" }, "en").invalid.width).toBe(true)
  expect(measure({ ...pan, count: "100" }, "en").area).toBeCloseTo(
    1600 * Math.PI
  )
})
test("rejects incomplete or ambiguous amounts and fractional pan counts", () => {
  for (const text of [" ", "2e5", "-1", "0", "1,000", "1".repeat(25)])
    expect(amount(text, "en")).toBeUndefined()
  expect(amount("١٢٫٥", "ar")).toBe(12.5)
  for (const count of ["", "0", "2.5", "101"])
    expect(measure({ ...pan, count }, "en").invalid.count).toBe(true)
  expect(measure({ ...pan, size: "" }, "en").cm2).toBeUndefined()
})
const change = (element: HTMLElement, value: string) =>
  fireEvent.change(element, { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("swaps and resets both pans, validates only active dimensions", () => {
  render(<Tool lang="en" messages={m} />)
  expect(screen.getByText("× 1.44 (144%)")).toBeTruthy()
  change(screen.getByLabelText(m.amount), "200")
  expect(screen.getByText("288")).toBeTruthy()
  const [from, unit, to] = screen.getAllByRole("combobox")
  change(from!, "square")
  change(unit!, "in")
  change(to!, "rectangle")
  change(screen.getByLabelText("Width (cm)"), "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  change(to!, "square")
  expect(screen.queryByRole("alert")).toBeNull()
  change(screen.getAllByLabelText(m.count)[0]!, "1.5")
  expect(screen.getByRole("alert").textContent).toBe(m.whole)
  click(m.swap)
  expect((screen.getAllByLabelText(m.count)[1] as HTMLInputElement).value).toBe(
    "1.5"
  )
  click(m.reset)
  expect((screen.getByLabelText(m.amount) as HTMLInputElement).value).toBe("")
  expect(screen.getByText("× 1.44 (144%)")).toBeTruthy()
})
test("copies the factor alone or with a scaled amount", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const field = screen.getByLabelText(m.amount)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith("Recipe multiplier: × 1.44 (144%)")
  change(field, "-5")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)

  change(field, "125")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("New amount: 125 → 180")
  )
})

test.each(["en", "de", "fr", "ar"])(
  "can reuse scaled amounts in %s",
  (lang) => {
    render(<Tool lang={lang} messages={m} />)
    change(screen.getByLabelText(m.amount), "1000")
    const scaled = screen.getByLabelText(m.scaled).textContent!
    expect(amount(scaled, lang)).toBe(1440)
    change(screen.getByLabelText(m.amount), scaled)
    expect(amount(screen.getByLabelText(m.scaled).textContent!, lang)).toBe(
      2073.6
    )
  }
)
