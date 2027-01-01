import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { measurements, calculate } from "./core/cloth"
afterEach(cleanup)
test("keeps the original measurements through conversions, including matching edges and tiny values", () => {
  const input = measurements(true)
  input.length = { unit: "in", text: "60" }
  input.clothLength.text = "１５２．４"
  const r = calculate(input, "round", true, "in", "ja")
  expect(r.result?.ends).toBe(0)
  expect(r.display.clothLength).toBe("60")
  input.drop = { unit: "in", text: "30" }
  const floor = calculate(input, "round", false, "cm", "fr")
  expect(floor.format(floor.result!.clothLength)).toBe("304,8")
  input.drop.text = "0"
  expect(calculate(input, "round", false, "cm", "en").result?.sides).toBe(0)
  input.length.text = "0,0001"
  expect(calculate(input, "square", false, "cm", "de").display.length).toBe(
    "0,000254"
  )
})
test("only validates the active measurements", () => {
  const input = measurements(true)
  for (const raw of ["1".repeat(30), "1e3", "0", "10001", "0.00001", "-5"]) {
    input.width.text = raw
    expect(
      calculate(input, "oval", false, "cm", "en").errors.has("width")
    ).toBe(true)
  }
  expect(calculate(input, "square", false, "cm", "en").result).toBeTruthy()
  input.drop.text = ""
  expect(calculate(input, "round", false, "cm", "en").result).toBeNull()
})
test("shows overhang and uncovered amounts for each axis, changes shapes and resets", () => {
  render(<Client lang="en" messages={m} />)
  const btn = (name: string) => screen.getByRole("button", { name })
  const edit = (target: HTMLElement, value: string) =>
    fireEvent.change(target, { target: { value } })
  const shape = screen.getAllByRole("combobox")[0]!
  const unit = screen.getAllByRole("combobox")[1]!
  expect(screen.getByRole("img")).toBeTruthy()
  expect(screen.getByText("230 × 140 cm", { selector: "strong" })).toBeTruthy()
  edit(screen.getByLabelText("Desired drop per edge (cm)"), "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalidDrop)
  fireEvent.click(btn(m.check))
  expect(
    screen.getAllByRole("strong").map((e) => e.textContent?.trim())
  ).toEqual(["\u206620 cm\u2069", "\u206630 cm\u2069"])
  edit(screen.getAllByRole("textbox")[3]!, "80")
  expect(screen.getByText(/Short by/).textContent).toContain("5 cm")
  edit(shape, "oval")
  edit(screen.getAllByRole("textbox")[0]!, "220")
  expect(screen.getByText(m.flush)).toBeTruthy()
  edit(shape, "square")
  expect(screen.getAllByRole("textbox")).toHaveLength(2)
  edit(shape, "round")
  edit(unit, "in")
  edit(screen.getAllByRole("textbox")[0]!, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(btn(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(btn(m.example))
  fireEvent.click(btn(m.find))
  expect(screen.getByDisplayValue("25")).toBeTruthy()
})
test("distinguishes converted dimensions when rounding would mask a shortfall", () => {
  const input = measurements(true)
  input.clothLength = { unit: "in", text: "70.8661" }
  const checked = calculate(input, "round", true, "in", "en")
  expect(checked.display.length).toBe("70.8661417")
  expect(checked.display.clothLength).toBe("70.8661")
  expect(checked.result!.ends).toBeLessThan(0)
  input.clothWidth.text = "90.0001"
  input.width.text = "90"
  const rect = calculate(input, "rectangle", true, "in", "en")
  expect(rect.display.width).not.toBe(rect.display.clothWidth)
})
