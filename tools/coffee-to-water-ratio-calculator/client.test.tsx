import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { brew, read } from "./core/brew"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("reads decimal weights and ratios without interpreting grouping or exponents", () => {
  expect(read("15,75", "ratio", "de")).toBe(1575)
  expect(read("١٢٫٥", "coffee", "ar")).toBe(125)
  expect(read("16.50", "ratio", "en")).toBe(1650)
  expect(read("10000", "water", "en")).toBe(100000)
  for (const s of ["", "1e2", "1.25", "0", "1000.1", "1,000"])
    expect(read(s, "coffee", "en")).toBeNull()
  expect(read("3.99", "ratio", "en")).toBeNull()
  expect(read("29.9", "water", "en")).toBeNull()
})
test("rounds half up and reconciles equal pours to the total", () => {
  expect(brew("coffee", 155, 1650, 1).water).toBe(2558)
  expect(brew("water", 5000, 1600, 2).coffee).toBe(313)
  expect(brew("coffee", 200, 1600, 3).stages).toEqual([
    { add: 400, total: 400 },
    { add: 933, total: 1333 },
    { add: 934, total: 2267 },
    { add: 933, total: 3200 },
  ])
})
test("switches input, recovers errors, copies scale targets and resets", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  change(m.coffee, "25")
  click(m.water)
  expect((screen.getByLabelText(m.water) as HTMLInputElement).value).toBe("400")
  change(m.water, "500")
  click(m.coffee)
  expect((screen.getByLabelText(m.coffee) as HTMLInputElement).value).toBe(
    "31.3"
  )
  expect(screen.getByText("31.3 g")).toBeTruthy()
  click(m.water)
  expect((screen.getByLabelText(m.water) as HTMLInputElement).value).toBe("500")
  click(m.water)
  change(m.water, "10000")
  change(m.ratio, "4")
  click(m.coffee)
  expect(screen.getByRole("alert").textContent).toBe(m.coffeeError)
  change(m.coffee, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.coffeeError)
  expect(screen.queryByRole("table")).toBeNull()
  click(m.water)
  change(m.water, "350")
  change(m.ratio, "14")
  change(m.pours, "3")
  expect(screen.getByText("25 g")).toBeTruthy()
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("Pour 2\t100 g\t250 g")
    )
  )
  change(m.ratio, "31")
  expect(screen.getByRole("alert").textContent).toBe(m.ratioError)
  click(m.reset)
  expect(screen.getByText("20 g")).toBeTruthy()
})
