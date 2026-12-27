import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import FirewoodCordCalculator from "./client"
import { calculate, example, defaultUnits } from "./core/cord"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("normalizes a face cord quote using actual log length before rounding", () => {
  const priced = { ...example, price: "90" }
  expect(calculate(priced, defaultUnits, "en").result).toEqual({
    cords: "0.3333",
    feet: "42.6667",
    meters: "1.2082",
    perCord: "270.00",
    perMeter: "74.49",
  })
  expect(
    calculate({ ...priced, rows: "3" }, defaultUnits, "en").result
  ).toMatchObject({
    cords: "1",
    feet: "128",
    meters: "3.6246",
    perCord: "90.00",
  })
  expect(
    calculate({ ...priced, depth: "24" }, defaultUnits, "en").result?.cords
  ).toBe("0.5")
})
test("handles mixed units, local decimals and small quantities", () => {
  const units = { length: "m", height: "m", depth: "cm" } as const
  expect(
    calculate(
      { length: "２，５", height: "1", depth: "40", rows: "1", price: "0" },
      units,
      "de"
    ).result
  ).toMatchObject({ cords: "0,2759", meters: "1", perMeter: "0,00" })
  expect(
    calculate({ ...example, length: "0.00000001" }, defaultUnits, "en").result
      ?.cords
  ).toBe("4.16667e-10")
  expect(
    calculate({ ...example, depth: "" }, defaultUnits, "en").result
  ).toBeUndefined()
})
test("validates the batch and preserves volume when a quote is invalid", () => {
  expect(
    calculate(
      {
        length: "0",
        height: "1e5",
        depth: "1".repeat(25),
        rows: "2.5",
        price: "-2",
      },
      defaultUnits,
      "en"
    ).errors
  ).toEqual({
    length: "positive",
    height: "number",
    depth: "tooLong",
    rows: "whole",
    price: "nonnegative",
  })
  for (const rows of ["-1", "no", "0"])
    expect(
      calculate({ ...example, rows }, defaultUnits, "en").errors.rows
    ).toBe("whole")
})
test("edits units, checks prices and copies a complete calculation", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<FirewoodCordCalculator messages={m} lang="en" />)
  const edit = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  edit(screen.getByLabelText(m.price), "x")
  expect(screen.getByRole("alert").textContent).toContain("2.5")
  expect(screen.getByText("0.3333")).toBeDefined()
  expect(screen.getByText(m.copy).closest("button")!.disabled).toBe(true)
  edit(screen.getByLabelText(m.price), "90")
  edit(screen.getAllByRole("combobox")[2]!, "ft")
  edit(screen.getAllByRole("textbox")[2]!, "4")
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("Price per full cord · 90.00")
    )
  )
  edit(screen.getByLabelText(m.rows), "0")
  expect(screen.getByRole("alert").textContent).toBe(m.whole)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
  expect(screen.getByText(m.prompt)).toBeDefined()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("0.3333")).toBeDefined()
})
test("isolates units in right-to-left clipboard text", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<FirewoodCordCalculator messages={m} lang="ar" />)
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u206616 in\u2069")
    )
  )
})
test("allows typing a sub-unit length and reports zero on blur", () => {
  render(<FirewoodCordCalculator messages={m} lang="en" />)
  const length = screen.getAllByRole("textbox")[0]!
  fireEvent.focus(length)
  fireEvent.change(length, { target: { value: "0" } })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByText(m.prompt)).toBeDefined()
  fireEvent.change(length, { target: { value: "0.4" } })
  expect(screen.getByText("0.0167")).toBeDefined()
  fireEvent.change(length, { target: { value: "0" } })
  fireEvent.blur(length)
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
})
