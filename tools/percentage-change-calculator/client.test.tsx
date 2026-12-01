import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import Client from "./client"
import english from "./messages/en.json"
import french from "./messages/fr.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function change(label: string, value: string) {
  fireEvent.change(screen.getByRole("textbox", { name: label }), {
    target: { value },
  })
}

test("shows the two quantities and swaps the calculation basis", () => {
  render(<Client lang="en" messages={english} />)
  const result = screen.getByRole("status")
  expect(result.textContent).toContain("+25%")
  expect(screen.getByText("+25")).toBeTruthy()
  expect(screen.getByText(english.increase)).toBeTruthy()

  fireEvent.click(screen.getByRole("button", { name: english.swap }))
  expect(
    screen.getByRole("textbox", { name: english.starting })
  ).toHaveProperty("value", "125")
  expect(screen.getByRole("textbox", { name: english.ending })).toHaveProperty(
    "value",
    "100"
  )
  expect(result.textContent).toContain("-20%")
  expect(screen.getByText("-25")).toBeTruthy()
  expect(screen.getByText(english.decrease)).toBeTruthy()
})

test("explains zero and negative starting values, and recovers from invalid input", () => {
  render(<Client lang="en" messages={english} />)
  change(english.starting, "wrong")
  expect(screen.getByText(english.invalidNumber)).toBeTruthy()
  expect(
    screen
      .getByRole("textbox", { name: english.starting })
      .getAttribute("aria-invalid")
  ).toBe("true")
  expect(screen.getByText(english.emptyResult)).toBeTruthy()

  change(english.starting, "")
  expect(screen.queryByText(english.invalidNumber)).toBeNull()
  change(english.starting, "0")
  expect(screen.getByText(english.zeroBase)).toBeTruthy()
  expect(screen.getByText("+125")).toBeTruthy()
  expect(
    screen.queryByRole("button", { name: english.copyPercentage })
  ).toBeNull()

  change(english.ending, "0")
  expect(screen.getByText(english.unchanged)).toBeTruthy()
  expect(screen.getByText(english.zeroBase)).toBeTruthy()

  change(english.starting, "−20")
  change(english.ending, "−10")
  expect(screen.getByText(english.negativeBase)).toBeTruthy()
  expect(screen.getByText("+50%")).toBeTruthy()

  change(english.ending, "-20")
  expect(screen.getByText("0%")).toBeTruthy()
})

test("parses decimal commas and copies the localized displayed percentage", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="fr" messages={french} />)
  change(french.starting, "1,6")
  change(french.ending, "2")
  const value = new Intl.NumberFormat("fr", {
    style: "percent",
    signDisplay: "exceptZero",
  }).format(0.25)
  expect(screen.getByRole("status").textContent).toContain(value)
  fireEvent.click(screen.getByRole("button", { name: french.copyPercentage }))
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(value))
  expect(
    await screen.findByRole("button", { name: french.copied })
  ).toBeTruthy()
  change(french.ending, "2,4")
  expect(
    screen.getByRole("button", { name: french.copyPercentage })
  ).toBeTruthy()
})

test("toggles the input sign while keeping the typed decimal and bidi mark", () => {
  render(<Client lang="en" messages={english} />)
  const starting = screen.getByRole("textbox", { name: english.starting })
  const toggle = screen.getByRole("button", {
    name: english.toggleSign.replace("{field}", english.starting),
  })

  change(english.starting, "\u061c+10.0")
  fireEvent.click(toggle)
  expect(starting).toHaveProperty("value", "\u061c-10.0")
  expect(screen.getByText("+1,350%")).toBeTruthy()
  fireEvent.click(toggle)
  expect(starting).toHaveProperty("value", "\u061c10.0")

  change(english.starting, "−10")
  fireEvent.click(toggle)
  expect(starting).toHaveProperty("value", "10")

  change(english.starting, "")
  expect(toggle).toHaveProperty("disabled", true)
  fireEvent.click(toggle)
  expect(starting).toHaveProperty("value", "")
  change(english.starting, "-")
  expect(starting.getAttribute("aria-invalid")).toBeNull()
  expect(screen.getByText(english.emptyResult)).toBeTruthy()
  fireEvent.click(toggle)
  expect(starting).toHaveProperty("value", "")
})

test("keeps small nonzero changes and very large finite results visible", () => {
  render(<Client lang="en" messages={english} />)
  change(english.starting, "100")
  change(english.ending, "100.00000001")
  expect(screen.getByText("+1E-8%")).toBeTruthy()
  expect(screen.getByText("+1E-8")).toBeTruthy()

  change(english.starting, "1e-300")
  change(english.ending, "1e308")
  expect(screen.getByText("+1.00000e+610%")).toBeTruthy()
  change(english.starting, "1e308")
  change(english.ending, "-1e308")
  expect(screen.getByText("-2.00000e+308")).toBeTruthy()
})
