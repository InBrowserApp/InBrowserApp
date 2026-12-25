import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function start(lang = "en") {
  render(<Client lang={lang} messages={m} />)
  const weight = screen.getByLabelText(m.weight) as HTMLInputElement
  return {
    weight,
    enter: (value: string) => fireEvent.change(weight, { target: { value } }),
    select: (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } }),
    result: () => screen.getByRole("status").textContent,
  }
}

test("copies the max and percentage loads from a six-rep set", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { result } = start()
  expect(result()).toContain("120 kg")
  expect(screen.getByText("80%").nextElementSibling?.textContent).toBe("96 kg")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("95% · 114 kg")
  )
})

test("uses the actual single and keeps the original input across unit changes", () => {
  const { weight, select, result, enter } = start()
  select(m.reps, "1")
  expect(result()).toContain("100 kg")
  select(m.unit, "lb")
  expect(weight.value).toBe("220.46")
  select(m.unit, "kg")
  expect(weight.value).toBe("100")
  select(m.unit, "lb")
  enter("225")
  select(m.unit, "kg")
  expect(result()).toContain("102.06 kg")
  select(m.reps, "10")
  expect(result()).toContain("136.08 kg")
})

test("suppresses stale results and recovers with an example", () => {
  const { enter, result, weight } = start()
  for (const value of ["0", "-1", "abc", "1,000", "1e2"]) {
    enter(value)
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
    expect(screen.queryByText(m.copy)).toBeNull()
  }
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(weight)
  expect(result()).toBe(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(result()).toContain("120 kg")
})

test.each([
  ["de", "62,5"],
  ["ar", "٦٢٫٥"],
  ["ja", "６２．５"],
  ["th", "๖๒.๕"],
])("reads local decimals in %s", (lang, value) => {
  const { enter, result } = start(lang)
  enter(value)
  expect(result()).toContain((75).toLocaleString(lang) + " kg")
})

test("rounds percentage loads only at display and copy time", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { enter, select } = start()
  enter("20.5")
  select(m.reps, "8")
  expect(screen.getByText("75%").nextElementSibling?.textContent).toBe(
    "19.48 kg"
  )
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("75% · 19.48 kg")
  )
})
