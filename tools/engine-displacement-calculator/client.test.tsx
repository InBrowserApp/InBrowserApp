import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, display, example, type Engine } from "./core/engine"
import m from "./messages/en.json"

const mm = (value: string) => ({ value, unit: "mm" as const })
const v8: Engine = {
  bore: { value: "4", unit: "in" },
  stroke: { value: "3.48", unit: "in" },
  cylinders: "8",
}
test("uses exact swept volume before rounding each output", () => {
  expect(calculate(example, "en").result).toEqual({
    cc: "1,998.23 cc",
    liters: "1.9982 L",
    inches: "121.94 in³",
    single: "499.56 cc",
  })
  expect(calculate(v8, "en").result).toEqual({
    cc: "5,732.98 cc",
    liters: "5.733 L",
    inches: "349.85 in³",
    single: "716.62 cc",
  })
  expect(
    calculate(
      { ...example, bore: mm("1"), stroke: mm("1"), cylinders: "1" },
      "en"
    ).result?.cc
  ).toBe("0.0007854 cc")
})
test("converts localized measurements without changing the cylinder count", () => {
  expect(display({ value: "3,48", unit: "in" }, "mm", "de")).toBe("88,392")
  expect(
    calculate(
      { ...example, bore: mm("๘๖"), stroke: mm("๘๖"), cylinders: "๔" },
      "th"
    ).result?.cc
  ).toContain("998")
})
test("separates missing dimensions from invalid ones", () => {
  const partial = { ...example, bore: mm(""), stroke: mm("-2"), cylinders: "" }
  expect(display(partial.bore, "in", "en")).toBe("")
  expect(calculate(partial, "en")).toEqual({
    invalid: { bore: false, stroke: true, cylinders: false },
  })
  for (const cylinders of ["0", "1.2", "-3", "a", "1e3", "2".repeat(25)]) {
    expect(calculate({ ...example, cylinders }, "en").result).toBeUndefined()
  }
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("updates the example, copies the V8 results and resets", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText("in"))
  const fields = screen.getAllByRole("textbox")
  for (const [index, value] of ["4", "3.48", "8"].entries())
    fireEvent.change(fields[index]!, { target: { value } })
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("349.85 in³"))
  fireEvent.change(fields[2]!, { target: { value: "2.5" } })
  expect(screen.getByRole("alert").textContent).toBe(m.countError)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText("1,998.23 cc")).toBeTruthy()
})
