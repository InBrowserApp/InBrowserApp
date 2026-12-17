import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { calculate, example, type InputData } from "./core/travel"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(changes: Partial<InputData>, locale = "en") {
  return calculate({ ...example, ...changes }, locale)
}
it("computes rates, distances and elapsed times across units", () => {
  expect(
    solve({ distance: "1.2345678904999999999", hours: "1", minutes: "" })
      .results[0]
  ).toBe("1.23456789 km/h")
  expect(solve({ minutes: "150", hours: "" }).results[0]).toBe("60 km/h")
  expect(
    solve({
      mode: "distance",
      speedUnit: "kn",
      speed: "12",
      hours: "",
      minutes: "45",
    }).results[0]
  ).toBe("9 nmi")
  expect(
    solve({
      mode: "time",
      distanceUnit: "mi",
      distance: "90",
      speedUnit: "mph",
    }).results
  ).toEqual(["1:30:00", "1.5 h", "90 min", "5,400 s"])
  expect(
    solve({ distance: "１，５", hours: "1", minutes: "" }, "de").results[0]
  ).toBe("1,5 km/h")
})
it("rounds clock carries, retains total hours and distinguishes subsecond results", () => {
  const input = {
    mode: "time",
    distanceUnit: "m",
    speedUnit: "m/s",
    speed: "1",
  } as const
  expect(solve({ ...input, distance: "89999.5" }).results[0]).toBe("25:00:00")
  expect(solve({ ...input, distance: "0.1" }).results[0]).toBe("< 0:00:01")
  expect(solve({ ...input, distance: "0.0000001" }).results).toContain(
    "1.000000000e-7 s"
  )
  expect(solve({ ...input, distance: "1000000000000" }).results).toContain(
    "1.000000000e+12 s"
  )
})
it("distinguishes missing, zero, malformed and fractional fields", () => {
  for (const distance of ["0", "-2", "1,500", "1e9", "5".repeat(33)])
    expect(solve({ distance }).errors.distance).toBe(true)
  for (const hours of ["0", "-2", "1.5", "x"])
    expect(solve({ hours, minutes: "0" }).errors.time).toContain("hours")
  expect(solve({ hours: "", minutes: "" })).toEqual({ errors: {}, results: [] })
  expect(
    solve({
      hours: "",
      minutes: "",
      seconds: "0.5",
      distance: "1",
      distanceUnit: "m",
    }).results
  ).toContain("2 m/s")
})
it("solves in each mode, copies and clears results", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  function change(name: string, value: string) {
    fireEvent.change(
      screen.getByRole(name.endsWith("unit") ? "combobox" : "textbox", {
        name,
      }),
      { target: { value } }
    )
  }
  function press(name: string) {
    fireEvent.click(screen.getByRole("button", { name }))
  }
  screen.getByText("60 km/h")
  press(m.clear)
  expect(document.activeElement).toBe(
    screen.getByRole("textbox", { name: m.distance })
  )
  change(m.distance, "   ")
  press(m.example)
  change(m.distance, "0")
  screen.getByText(m.invalid)
  change(m.distance, "60")
  change(m.distanceUnit, "mi")
  change(m.hours, "-1")
  screen.getByText(m.invalidTime)
  expect(
    screen.getByRole("textbox", { name: m.hours }).getAttribute("aria-invalid")
  ).toBe("true")
  expect(
    screen
      .getByRole("textbox", { name: m.minutes })
      .getAttribute("aria-invalid")
  ).toBe("false")
  change(m.hours, "1")
  change(m.minutes, "")
  change(m.seconds, "0")
  screen.getByText("60 mph")
  fireEvent.click(screen.getByRole("radio", { name: m.time }))
  change(m.speedUnit, "mph")
  change(m.speed, "30")
  screen.getByText("2:00:00")
  press(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      "Travel time\n2:00:00\n2 h\n120 min\n7,200 s"
    )
  )
  fireEvent.click(screen.getByRole("radio", { name: m.distance }))
  screen.getByText("30 mi")
  press(m.clear)
  screen.getByText(m.missing)
  press(m.example)
  screen.getByText("150 km")
})
