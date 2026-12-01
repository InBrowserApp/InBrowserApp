import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import messages from "./messages/en.json"

afterEach(cleanup)

function change(label: string, value: string) {
  fireEvent.change(screen.getByRole("textbox", { name: label }), {
    target: { value },
  })
}

function chooseMode(label: string) {
  fireEvent.click(screen.getByRole("radio", { name: label }))
}

test("compares profit and rates, reports zero denominators, and recovers from invalid prices", () => {
  render(<Client lang="en" messages={messages} />)
  const result = screen.getByRole("status")
  expect(result.textContent).toContain("20.00")
  expect(result.textContent).toContain("25%")
  change(messages.sellingPrice, "70")
  expect(result.textContent).toContain(messages.grossLoss)
  expect(result.textContent).toContain("-12.5%")
  change(messages.sellingPrice, "-1")
  expect(screen.getByText(messages.priceError)).toBeTruthy()
  expect(result.textContent).toContain(messages.emptyResult)
  change(messages.sellingPrice, "0")
  change(messages.unitCost, "0")
  expect(result.textContent).toContain(messages.zeroPrice)
  expect(result.textContent).toContain(messages.zeroCost)
})

test("switches between target modes while keeping each input", () => {
  render(<Client lang="en" messages={messages} />)
  change(messages.sellingPrice, "17")
  change(messages.unitCost, "10")
  chooseMode(messages.targetMargin)
  change(messages.targetMargin, "30")
  expect(screen.getByText("14.29")).toBeTruthy()
  expect(screen.getByText("30.02%")).toBeTruthy()
  change(messages.targetMargin, "100")
  expect(screen.getByText(messages.marginError)).toBeTruthy()
  chooseMode(messages.targetMarkup)
  expect(screen.getByText("12.50")).toBeTruthy()
  change(messages.targetMarkup, "-100")
  expect(screen.getByText(messages.minimumPrice)).toBeTruthy()
  change(messages.unitCost, "0")
  expect(screen.getByText(messages.positiveCostError)).toBeTruthy()
  chooseMode(messages.sellingPrice)
  expect(
    screen.getByRole("textbox", { name: messages.sellingPrice })
  ).toHaveProperty("value", "17")
  change(messages.unitCost, "")
  expect(screen.getByText(messages.emptyResult)).toBeTruthy()
})

test("preserves a small loss and renders large finite results as finite values", () => {
  render(<Client lang="en" messages={messages} />)
  change(messages.unitCost, "1.00004")
  change(messages.sellingPrice, "1.00003")
  expect(screen.getByText("-0.00001")).toBeTruthy()
  change(messages.unitCost, "1e-300")
  change(messages.sellingPrice, "1e308")
  expect(screen.getByRole("status").textContent).toContain("1.00000e+610%")
  change(messages.unitCost, "1e308")
  chooseMode(messages.targetMarkup)
  change(messages.targetMarkup, "1e308")
  expect(screen.getByText("≈1.00000e+614")).toBeTruthy()
})
