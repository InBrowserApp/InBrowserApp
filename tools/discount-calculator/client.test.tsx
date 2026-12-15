import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import DiscountCalculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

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

test("recalculates after a precision change without replacing the typed price", () => {
  render(<DiscountCalculator lang="de" messages={m} />)
  edit(m.price, "1.000,02")
  expect(screen.getByText("750,02")).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "3" } })
  expect(screen.getByText("750,015")).toBeTruthy()
  expect(screen.getByText("250,005")).toBeTruthy()
  expect(screen.getByDisplayValue("1.000,02")).toBeTruthy()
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
  expect(screen.getByText(m.rateError)).toBeTruthy()
  expect(copy().disabled).toBe(true)
  edit(m.extra, "100")
  expect(screen.getByText("0.00")).toBeTruthy()
  expect(copy().disabled).toBe(false)
})
