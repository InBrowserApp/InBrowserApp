import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import DiscountCalculator from "./client"
import de from "./messages/de.json"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function edit(name: string, value: string) {
  fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } })
}

test("shows an instant price and lets the shopper add or remove a second offer", () => {
  render(<DiscountCalculator lang="en" messages={m} />)
  expect(screen.getByText("60.00")).toBeTruthy()
  expect(screen.getByText("20.00")).toBeTruthy()
  edit(m.extra, "10%")
  expect(screen.getByText("54.00")).toBeTruthy()
  expect(screen.getByText("26.00")).toBeTruthy()
  expect(screen.getByText("32.5%")).toBeTruthy()
  edit(m.extra, "")
  expect(screen.getByText("60.00")).toBeTruthy()
})

test("preserves the input and copies the new precision without grouping", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<DiscountCalculator lang="de" messages={de} />)
  edit(de.price, "2.000,02")
  expect(screen.getByText("1.500,02")).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "3" } })
  expect(screen.getByText("1.500,015")).toBeTruthy()
  expect(screen.getByText("500,005")).toBeTruthy()
  expect(screen.getByDisplayValue("2.000,02")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: de.copy }))
  expect(await screen.findByRole("button", { name: de.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith("1500,015")
})

test("clears stale results during edits, validates prices and rates and recovers", () => {
  render(<DiscountCalculator lang="en" messages={m} />)
  const copy = () =>
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy })
  edit(m.price, "-5")
  expect(screen.getByText(m.priceError)).toBeTruthy()
  expect(copy().disabled).toBe(true)
  edit(m.price, "12")
  edit(m.discount, "")
  expect(screen.queryByText(m.rateError)).toBeNull()
  expect(screen.queryByText("9.00")).toBeNull()
  edit(m.discount, "25")
  edit(m.extra, "101")
  expect(
    screen.getByRole("textbox", {
      name: m.extra,
      description: m.rateError + " " + m.hint,
    })
  ).toBeTruthy()
  expect(copy().disabled).toBe(true)
  edit(m.extra, "100")
  expect(screen.getByText("0.00")).toBeTruthy()
  expect(copy().disabled).toBe(false)
})
