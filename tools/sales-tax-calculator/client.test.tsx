import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function change(label: string, value: string, role = "textbox") {
  fireEvent.change(screen.getByRole(role, { name: label }), {
    target: { value },
  })
}

test("converts both ways and recalculates at the selected precision", () => {
  render(<Client lang="en" messages={messages} />)
  const result = screen.getByRole("status")
  expect(result.textContent).toContain("110.00")
  fireEvent.click(screen.getByRole("radio", { name: messages.removeTax }))
  expect(
    screen.getByRole("textbox", { name: messages.includingTax })
  ).toHaveProperty("value", "100")
  change(messages.includingTax, "0.03")
  change(messages.taxRate, "20")
  expect(result.textContent).toContain("0.02")
  expect(result.textContent).toContain("0.01")
  change(messages.decimalPlaces, "3", "combobox")
  expect(result.textContent).toContain("0.025")
  expect(result.textContent).toContain("0.005")
})

test("accepts zero, reports invalid input, and recovers from edits", () => {
  render(<Client lang="en" messages={messages} />)
  const result = screen.getByRole("status")
  change(messages.taxRate, "-1")
  expect(screen.getByText(messages.rateError)).toBeTruthy()
  expect(result.textContent).toContain(messages.emptyResult)
  change(messages.taxRate, "0")
  expect(result.textContent).toContain("0.00")
  change(messages.beforeTax, "word")
  expect(screen.getByText(messages.priceError)).toBeTruthy()
  change(messages.beforeTax, "")
  expect(screen.queryByText(messages.priceError)).toBeNull()
  change(messages.beforeTax, "25")
  expect(result.textContent).toContain("25.00")
})

test("keeps localized cents and finite decimal amounts", () => {
  render(<Client lang="de" messages={messages} />)
  const result = screen.getByRole("status")
  change(messages.beforeTax, "1.000.000.000.000.000,07")
  change(messages.taxRate, "0")
  expect(result.textContent).toContain("1.000.000.000.000.000,07")
  change(messages.beforeTax, "1e308")
  change(messages.taxRate, "1e308")
  expect(result.textContent).not.toContain("∞")
})
