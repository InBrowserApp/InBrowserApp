import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import Client from "./client"
import english from "./messages/en.json"
import french from "./messages/fr.json"

afterEach(cleanup)

function change(label: string, value: string) {
  fireEvent.change(screen.getByRole("textbox", { name: label }), {
    target: { value },
  })
}

test("uses common resolutions without changing the diagonal", () => {
  render(<Client lang="en" messages={english} />)
  const result = screen.getByRole("status")
  expect(result.textContent).toContain("108.79 PPI")
  expect(screen.getByText("23.53 in")).toBeTruthy()
  expect(screen.getByText("33.62 cm")).toBeTruthy()
  expect(screen.getByText("16:9")).toBeTruthy()
  expect(
    screen
      .getByRole("button", { name: "2560 × 1440" })
      .getAttribute("aria-pressed")
  ).toBe("true")

  change(english.diagonal, "32")
  fireEvent.click(screen.getByRole("button", { name: "3840 × 2160" }))
  expect(
    screen.getByRole("textbox", { name: english.diagonal })
  ).toHaveProperty("value", "32")
  expect(result.textContent).toContain("137.68 PPI")
  expect(
    screen
      .getByRole("button", { name: "3840 × 2160" })
      .getAttribute("aria-pressed")
  ).toBe("true")
})

test("converts an entered diagonal and restores its original text without drift", () => {
  render(<Client lang="fr" messages={french} />)
  const diagonal = screen.getByRole("textbox", { name: french.diagonal })
  expect(
    screen.getByRole("textbox", {
      name: french.diagonal,
      description: french.inches,
    })
  ).toBe(diagonal)
  const result = screen.getByRole("status")
  change(french.diagonal, "27,00")
  const initial = result.textContent?.match(/108,79 PPI/)
  expect(initial).toBeTruthy()
  fireEvent.click(screen.getByRole("radio", { name: french.centimeters }))
  expect(diagonal).toHaveProperty("value", "68,58")
  expect(
    screen.getByRole("textbox", {
      name: french.diagonal,
      description: french.centimeters,
    })
  ).toBe(diagonal)
  expect(result.textContent).toContain("108,79 PPI")
  change(french.diagonal, "12,7")
  change(french.horizontalResolution, "300")
  change(french.verticalResolution, "400")
  expect(result.textContent).toContain("100 PPI")
  fireEvent.click(screen.getByRole("radio", { name: french.inches }))
  expect(diagonal).toHaveProperty("value", "5")
  expect(result.textContent).toContain("100 PPI")
  fireEvent.click(screen.getByRole("radio", { name: french.centimeters }))
  expect(diagonal).toHaveProperty("value", "12,7")
  change(french.diagonal, "68,5800")
  fireEvent.click(screen.getByRole("radio", { name: french.inches }))
  fireEvent.click(screen.getByRole("radio", { name: french.centimeters }))
  expect(diagonal).toHaveProperty("value", "68,5800")
})

test("validates whole pixel dimensions and a positive diagonal and recovers", () => {
  render(<Client lang="en" messages={english} />)
  const result = screen.getByRole("status")
  change(english.horizontalResolution, "0")
  expect(screen.getByText(english.resolutionError)).toBeTruthy()
  change(english.horizontalResolution, "9007199254740992")
  expect(screen.getByText(english.resolutionError)).toBeTruthy()
  change(english.horizontalResolution, "3440.002")
  expect(screen.getByText(english.resolutionError)).toBeTruthy()
  expect(result.textContent).toContain(english.emptyResult)
  change(english.horizontalResolution, "")
  expect(screen.queryByText(english.resolutionError)).toBeNull()
  change(english.horizontalResolution, "3440")
  expect(screen.getByText("43:18")).toBeTruthy()

  change(english.diagonal, "-2")
  expect(screen.getByText(english.diagonalError)).toBeTruthy()
  fireEvent.click(screen.getByRole("radio", { name: english.centimeters }))
  expect(
    screen.getByRole("textbox", { name: english.diagonal })
  ).toHaveProperty("value", "-2")
  change(english.diagonal, "86.36")
  expect(screen.queryByText(english.diagonalError)).toBeNull()
  expect(screen.getByText("43:18")).toBeTruthy()
})
