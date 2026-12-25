import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate as compute, example } from "./core/stairs"
import Tool from "./client"
import m from "./messages/en.json"

function calculate(input: typeof example, lang: string) {
  return compute(input, lang, "cm", { rise: "cm", run: "cm" })
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("the upper floor replaces the final tread and pitch follows nosings", () => {
  const r = calculate(example, "en").result!
  expect(r).toMatchObject({ height: 17.5, going: 28, treads: 15, stride: 63 })
  expect(r.pitch).toBeCloseTo(32.0053832, 6)
  expect(
    calculate({ rise: "50", run: "25", count: "2" }, "en").result?.pitch
  ).toBe(45)
})

test("accepts local decimals and native digits", () => {
  expect(
    calculate({ rise: "30,5", run: "30", count: "2" }, "de").result?.height
  ).toBe(15.25)
  expect(
    calculate({ rise: "٢٨٠", run: "٤٢٠", count: "١٦" }, "ar").result?.going
  ).toBe(28)
})

test("rejects nonpositive lengths, ambiguous notation and invalid riser counts", () => {
  for (const count of ["1", "2.5", "101", "a", "3e1"]) {
    expect(calculate({ rise: "0", run: "-2", count }, "en").errors).toEqual({
      rise: "invalidLength",
      run: "invalidLength",
      count: "invalidCount",
    })
  }
  for (const run of ["1,000", "1".repeat(33), ""]) {
    expect(calculate({ ...example, run }, "en").result).toBeUndefined()
  }
  expect(calculate({ ...example, count: "100" }, "en").result?.treads).toBe(99)
})

test("converts dimensions, hides stale results and copies the corrected plan", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const unit = screen.getByLabelText(m.unit)
  const count = screen.getByLabelText(m.count)
  const change = (field: HTMLElement, value: string) =>
    fireEvent.change(field, { target: { value } })
  change(unit, "mm")
  expect(screen.getByText("175 mm")).toBeTruthy()
  change(count, "1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalidCount)
  expect(screen.queryByText("175 mm")).toBeNull()
  change(count, "15")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("300 mm"))
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(unit, "ft")
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("63 cm")).toBeTruthy()
})

test("preserves the original rise when the run is edited in inches", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const [rise, run] = screen.getAllByRole("textbox") as HTMLInputElement[]
  const unit = screen.getByLabelText(m.unit)
  fireEvent.change(rise!, { target: { value: "275" } })
  fireEvent.change(unit, { target: { value: "in" } })
  expect(Number(rise!.value)).toBeCloseTo(108.2677165, 5)
  fireEvent.change(run!, { target: { value: "150" } })
  fireEvent.change(unit, { target: { value: "cm" } })
  expect(rise!.value).toBe("275")
  expect(run!.value).toBe("381")
  expect(screen.getByText("17.188 cm")).toBeTruthy()
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Total rise: 275 cm")
  )
})
