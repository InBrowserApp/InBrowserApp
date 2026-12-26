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
  expect(screen.getByText(m.distanceError)).toBeTruthy()
  fireEvent.click(screen.getByText(m.half))
  expect(screen.getByDisplayValue("21.0975")).toBeTruthy()
  edit(screen.getByDisplayValue("4:00"), "0:60")
  expect(screen.getByText(m.timeError)).toBeTruthy()
  edit(screen.getByDisplayValue("0:60"), "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  edit(screen.getByDisplayValue(""), "3")
  expect(screen.getByText(m.finish)).toBeTruthy()
})
