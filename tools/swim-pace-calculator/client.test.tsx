import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import SwimPaceCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function edit(field: HTMLElement, value: string) {
  fireEvent.input(field, { target: { value } })
}
function field(group: string, key: string) {
  return within(
    screen.getByRole("group", { name: group })
  ).getByRole<HTMLInputElement>("textbox", { name: key })
}
it("keeps the edited pace fixed and copies cumulative target times", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<SwimPaceCalculator lang="en" messages={m} />)
  const pace = m.pace.replace("{distance}", "100 m")
  expect(field(pace, m.minutes).value).toBe("2")
  edit(field(pace, m.minutes), "1")
  edit(field(pace, m.seconds), "45")
  fireEvent.click(screen.getByRole("button", { name: "1500" }))
  expect(screen.getByText("26:15", { selector: "dd bdi" })).toBeTruthy()
  expect(field(m.time, m.minutes).value).toBe("26")
  expect(field(m.time, m.seconds).value).toBe("15")
  fireEvent.click(screen.getByRole("button", { name: "50 m" }))
  expect(screen.getAllByRole("row")).toHaveLength(31)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("50 m\t0:00:52.5\n100 m\t0:01:45")
  )
  expect(await screen.findByText(m.copied)).toBeTruthy()
})
it("recovers from invalid times and labels a partial yard length", () => {
  render(<SwimPaceCalculator lang="en" messages={m} />)
  const time = field(m.time, m.seconds)
  edit(time, "60")
  expect(screen.getByText(m.timeError)).toBeTruthy()
  expect(screen.queryByRole("table")).toBeNull()
  edit(time, "0")
  fireEvent.click(screen.getByRole("button", { name: "25 yd" }))
  const distance = screen.getByLabelText("Distance (yd)")
  edit(distance, "9007199254740992")
  expect(screen.getByText(m.distanceError)).toBeTruthy()
  edit(distance, "-5")
  expect(screen.getByText(m.distanceError)).toBeTruthy()
  edit(distance, "410")
  expect(
    screen.getByRole("cell", { name: "Partial length · 410 yd" })
  ).toBeTruthy()
  expect(screen.getByText("16.4")).toBeTruthy()
  expect(field(m.pace.replace("{distance}", "100 yd"), m.seconds).value).toBe(
    "57.07"
  )
})
it("holds a retyped pace and uses yard event distances for a yard pool", () => {
  render(<SwimPaceCalculator lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: "25 yd" }))
  edit(field(m.pace.replace("{distance}", "100 yd"), m.minutes), "2")
  fireEvent.click(screen.getByRole("button", { name: "1650" }))
  expect(field(m.time, m.minutes).value).toBe("33")
  const distance = screen.getByLabelText("Distance (yd)")
  edit(distance, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  edit(distance, "100")
  edit(field(m.time, m.hours), "1e30")
  expect(screen.getByText(m.rangeError)).toBeTruthy()
})
