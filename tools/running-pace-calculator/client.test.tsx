import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import RunningPaceCalculator from "./client"
import m from "./messages/en.json"
import de from "./messages/de.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function field(group: string, name: string) {
  return within(
    screen.getByRole("group", { name: group })
  ).getByRole<HTMLInputElement>("textbox", { name })
}
function change(input: HTMLElement, value: string) {
  const edit =
    input instanceof HTMLSelectElement ? fireEvent.change : fireEvent.input
  edit(input, { target: { value } })
}

test("keeps the last edited time or pace fixed across distance and unit changes", () => {
  render(<RunningPaceCalculator lang="en" messages={m} />)
  expect(field(m.pace, m.minutes).value).toBe("5")
  expect(screen.getByText("15:00")).toBeTruthy()
  const basis = screen.getByRole("combobox", { name: m.basis })
  change(basis, "mi")
  expect(field(m.pace, m.minutes).value).toBe("8")
  expect(field(m.pace, m.seconds).value).toBe("03")
  expect(field(m.time, m.minutes).value).toBe("25")
  change(field(m.pace, m.seconds), "00")
  change(screen.getByRole("combobox", { name: m.unit }), "mi")
  expect(field(m.time, m.minutes).value).toBe("40")
  change(basis, "km")
  expect(field(m.pace, m.seconds).value).toBe("58")
  expect(field(m.time, m.minutes).value).toBe("40")
  change(field(m.time, m.minutes), "50")
  fireEvent.click(screen.getByRole("button", { name: m.ten }))
  expect(field(m.pace, m.minutes).value).toBe("5")
  change(field(m.pace, m.seconds), "30")
  expect(field(m.time, m.minutes).value).toBe("55")
})

test("invalid values remove old results until corrected", () => {
  render(<RunningPaceCalculator lang="en" messages={m} />)
  const distance = screen.getByRole("textbox", { name: m.distance })
  change(distance, "0")
  expect(screen.getByText(m.distanceError)).toBeTruthy()
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  change(distance, "")
  expect(screen.queryByText(m.distanceError)).toBeNull()
  change(distance, "5")
  change(field(m.time, m.seconds), "60")
  expect(screen.getByText(m.timeError)).toBeTruthy()
  expect(field(m.pace, m.minutes).value).toBe("")
  change(field(m.time, m.seconds), "30")
  expect(field(m.pace, m.seconds).value).toBe("06")
  expect(screen.queryByText(m.empty)).toBeNull()
})

test("race presets use the local decimal separator and exact distance", () => {
  render(<RunningPaceCalculator lang="de" messages={de} />)
  fireEvent.click(screen.getByRole("button", { name: de.half }))
  expect(screen.getByDisplayValue("21,0975")).toBeTruthy()
  expect(screen.getByRole("row", { name: /21,0975/ }).textContent).toContain(
    "25:00"
  )
})

test("converts a known pace while the distance is blank", () => {
  render(<RunningPaceCalculator lang="en" messages={m} />)
  change(field(m.pace, m.minutes), "6")
  const distance = screen.getByRole("textbox", { name: m.distance })
  change(distance, "")
  change(screen.getByRole("combobox", { name: m.basis }), "mi")
  expect(field(m.pace, m.minutes).value).toBe("9")
  expect(field(m.pace, m.seconds).value).toBe("39")
  expect(field(m.time, m.minutes).value).toBe("")
  expect(screen.queryByRole("table")).toBeNull()
  change(distance, "10")
  expect(field(m.time, m.hours).value).toBe("1")
  expect(field(m.time, m.seconds).value).toBe("00")
})

test("retyping the same pace holds it fixed and copies unambiguous split times", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<RunningPaceCalculator lang="en" messages={m} />)
  change(field(m.pace, m.minutes), "5")
  fireEvent.click(screen.getByRole("button", { name: m.ten }))
  expect(field(m.time, m.minutes).value).toBe("50")
  change(screen.getByRole("textbox", { name: m.distance }), "12")
  expect(screen.getByRole("region", { name: m.splits }).tabIndex).toBe(0)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("1 km\t0:05:00\n")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Finish · 12 km\t1:00:00")
  )
})
