import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import WeightedAverageCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const button = (name: string) => screen.getByRole("button", { name })

test("loads a grade example, copies only the average and clears for a new calculation", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<WeightedAverageCalculator lang="en" messages={m} />)
  const input = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: m.pairs,
  })
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.example))
  expect(document.activeElement).toBe(input)
  expect(input.value).toContain("40%")
  for (const value of ["89", "8900", "100", "2"])
    expect(screen.getByText(value)).toBeTruthy()
  fireEvent.click(button(m.copy))
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith("89")
  fireEvent.click(button(m.clear))
  expect(input.value).toBe("")
  expect(document.activeElement).toBe(input)
  expect(button(m.copy)).toHaveProperty("disabled", true)
})

test("defers errors while typing, preserves data and removes stale results", () => {
  render(<WeightedAverageCalculator lang="en" messages={m} />)
  const input = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: m.pairs,
  })
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  change("12 3\n9 7")
  expect(screen.getByText("9.9")).toBeTruthy()
  change("12 3\n9")
  expect(screen.queryByText("9.9")).toBeNull()
  expect(input.hasAttribute("aria-invalid")).toBe(false)
  fireEvent.blur(input)
  expect(screen.getByText(m.invalid.replace("{line}", "2"))).toBeTruthy()
  expect(input.value).toBe("12 3\n9")
  expect(button(m.copy)).toHaveProperty("disabled", true)
  change("12 0")
  expect(screen.getByText(m.zero)).toBeTruthy()
  change("12 2")
  expect(input.hasAttribute("aria-invalid")).toBe(false)
  expect(button(m.copy)).toHaveProperty("disabled", false)
})

test("identifies negative weights immediately on spreadsheet paste", () => {
  render(<WeightedAverageCalculator lang="en" messages={m} />)
  const input = screen.getByRole("textbox")
  fireEvent.paste(input)
  fireEvent.change(input, { target: { value: "4\t1\n2\t-5" } })
  expect(screen.getByText(m.negative.replace("{line}", "2"))).toBeTruthy()
  expect(input.getAttribute("aria-invalid")).toBe("true")
})
