import { afterEach, test, expect } from "vitest"
import { cleanup, screen, render, fireEvent } from "@testing-library/react"
import { calculate } from "./core/gravity"
import messages from "./messages/en.json"
import Client from "./client"
afterEach(cleanup)
test("accepts SG and thousandths across locales", () => {
  for (const [og, fg, locale] of [
    ["１．０５０", "1010", "ja"],
    ["1050", "1,010", "de"],
    ["١.٠٥٠", "١,٠١٠", "ar"],
    ["1.050", "1010", "ar"],
    ["١٫٠٥٠", "١٫٠١٠", "ar"],
    ["๑๐๕๐", "๑๐๑๐", "th"],
    ["१०५०", "१०१०", "hi"],
  ] as const) {
    expect(calculate(og, fg, locale).result).toMatchObject({
      abv: 5.25,
      attenuation: 80,
    })
  }
})
test("handles decimal half ties, equal readings and final gravity below water", () => {
  expect(calculate("1.040", "1", "en").result?.abv).toBe(5.25)
  expect(calculate("1.044", "1.004", "en").result?.attenuation).toBe(90.9)
  expect(calculate("1.018", "1.010", "en").result?.abv).toBe(1.05)
  expect(calculate("1.050", "1.050", "en").result).toMatchObject({
    abv: 0,
    attenuation: 0,
  })
  expect(calculate("1050", ".998", "en").result).toMatchObject({
    abv: 6.83,
    attenuation: 104,
  })
})
test("does not guess invalid readings or calculate reversed results", () => {
  for (const input of [
    "-1",
    "1e2",
    "1.00.0",
    "1.00101",
    "١٠٥٠",
    "1301",
    "001",
    "1.000",
  ])
    expect(calculate(input, "1010", "en").originalError).toBe(true)
  expect(calculate("١٫٠.٥٠", "1010", "ar").originalError).toBe(true)
  expect(calculate("1.02", "899", "en").finalError).toBe(true)
  expect(calculate("1010", "1050", "en").order).toBe(true)
  expect(calculate("", "1010", "en").result).toBeUndefined()
})
test("swaps reversed readings and clears errors on reset", () => {
  render(<Client lang="en" messages={messages} />)
  const [og, fg] = screen.getAllByRole("textbox")
  const click = (name: string) => fireEvent.click(screen.getByText(name))
  screen.getByText("5.25%")
  click(messages.swap)
  screen.getByText(messages.order)
  expect(screen.queryByText(messages.empty)).toBeNull()
  expect(screen.queryByText("5.25%")).toBeNull()
  click(messages.swap)
  fireEvent.change(fg!, { target: { value: "998" } })
  screen.getByText(messages.above)
  fireEvent.change(og!, { target: { value: "0" } })
  fireEvent.change(fg!, { target: { value: "0" } })
  screen.getByText(messages.originalError)
  screen.getByText(messages.finalError)
  click(messages.clear)
  screen.getByText(messages.empty)
  expect(document.activeElement).toBe(og)
  click(messages.example)
  screen.getByText("80%")
})
