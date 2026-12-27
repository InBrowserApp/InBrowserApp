import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import BloodSugarConverter from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function setup() {
  render(<BloodSugarConverter lang="en" messages={m} />)
  return ["mg/dL", "mmol/L", "g/L"].map((name) =>
    screen.getByRole<HTMLInputElement>("textbox", { name })
  )
}
it("copies labeled readings and returns focus on clear", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const fields = setup()
  expect(fields.map((f) => f.value)).toEqual(["", "", ""])
  fireEvent.click(screen.getByText(m.example))
  expect(fields.map((f) => f.value)).toEqual(["90", "5.0", "0.90"])
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith("90 mg/dL · 5.0 mmol/L · 0.90 g/L")
  expect(await screen.findByText(m.copied)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(fields.map((f) => f.value)).toEqual(["", "", ""])
  expect(document.activeElement).toBe(fields[0])
})
it("changes sources, strips direction overrides and clears stale output", () => {
  const fields = setup()
  const grams = fields[2]!
  fireEvent.input(fields[1]!, { target: { value: "\u202e5.6\u202c" } })
  expect(fields.map((f) => f.value)).toEqual(["101", "5.6", "1.01"])
  fireEvent.focus(grams)
  fireEvent.input(grams, { target: { value: "0." } })
  expect(screen.queryByRole("alert")).toBeNull()
  expect(fields[0]?.value).toBe("")
  fireEvent.input(grams, { target: { value: "0.0" } })
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.blur(grams)
  expect(screen.getByRole("alert").textContent).toBe(
    "Enter a number from 0.01 to 18 g/L."
  )
  fireEvent.input(grams, { target: { value: "1.26" } })
  expect(fields.map((f) => f.value)).toEqual(["126", "7.0", "1.26"])
})

it("uses a pasted reading even when it matches the rounded display", () => {
  const fields = setup()
  fireEvent.input(fields[0]!, { target: { value: "100" } })
  fireEvent.focus(fields[1]!)
  expect(fields.map((f) => f.value)).toEqual(["100", "5.6", "1.00"])
  fireEvent.input(fields[1]!, { target: { value: "5.6" } })
  expect(fields.map((f) => f.value)).toEqual(["101", "5.6", "1.01"])
  fireEvent.input(fields[1]!, { target: { value: "5,6" } })
  expect(screen.getByRole("alert").textContent).toBe(
    "Enter just the number, for example 5.5."
  )
})
