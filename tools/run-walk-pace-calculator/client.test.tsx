import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function edit(field: HTMLElement, value: string) {
  fireEvent.change(field, { target: { value } })
}
it("preserves the finish across unit switches and copies both legs", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  expect(screen.getByText("33:00")).toBeTruthy()
  edit(screen.getByLabelText(m.distanceUnit), "mi")
  edit(screen.getByLabelText(m.paceUnit), "mi")
  expect(screen.getByDisplayValue("9:39")).toBeTruthy()
  expect(screen.getByText("33:00")).toBeTruthy()
  edit(screen.getByDisplayValue("9:39"), "10:00")
  edit(screen.getByLabelText(m.distance), "1")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(
      "Run · 4:00 · 10:00 min/mi\nWalk · 1:00 · 19:19 min/mi"
    )
  )
  expect(await screen.findByText(m.copied)).toBeTruthy()
})
it("recovers from invalid distances, empty and invalid times", () => {
  render(<Calculator messages={m} lang="en" />)
  edit(screen.getByLabelText(m.distance), "0")
  expect(screen.getByText("0.01 – 1609.344 km")).toBeTruthy()
  fireEvent.click(screen.getByText(m.half))
  expect(screen.getByDisplayValue("21.0975")).toBeTruthy()
  edit(screen.getByDisplayValue("4:00"), "0:60")
  expect(screen.getByText(m.timeError.replace("{max}", "99:59"))).toBeTruthy()
  edit(screen.getByDisplayValue("0:60"), "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  edit(screen.getByDisplayValue(""), "3")
  expect(screen.getByText(m.finish)).toBeTruthy()
})
it("copies exact source values alongside rounded conversions", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  edit(screen.getByDisplayValue("4:00"), "1")
  edit(screen.getByDisplayValue("6:00"), "5")
  edit(screen.getByDisplayValue("12:00"), "10")
  edit(screen.getByLabelText(m.distanceUnit), "mi")
  edit(screen.getByLabelText(m.paceUnit), "mi")
  fireEvent.click(screen.getByText(m.copy))
  const text = writeText.mock.calls[0]![0]
  expect(text).toContain("mi (5 km)")
  expect(text).toContain("8:03 min/mi (5:00 min/km)")
  expect(text).toContain("16:06 min/mi (10:00 min/km)")
  expect(text).toContain("Walk breaks · 16")
  expect(await screen.findByText(m.copied)).toBeTruthy()
})
it("checks unfinished entries against the new unit when no conversion is possible", () => {
  render(<Calculator messages={m} lang="en" />)
  edit(screen.getByDisplayValue("6:00"), "112:39")
  expect(screen.getByRole("alert").textContent).toContain("99:59")
  edit(screen.getByLabelText(m.paceUnit), "mi")
  expect(screen.queryByRole("alert")).toBeNull()
  edit(screen.getByLabelText(m.distance), "0.008")
  expect(screen.getByRole("alert")).toBeTruthy()
  edit(screen.getByLabelText(m.distanceUnit), "mi")
  expect(screen.queryByRole("alert")).toBeNull()
})
