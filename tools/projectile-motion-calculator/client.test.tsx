import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Tool from "./client"
import { flight, position, read } from "./core/motion"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
test("matches the 45 degree range and symmetric peak", () => {
  const data = flight(20, 45, 0)
  expect(data.time).toBeCloseTo(2.88320807823, 10)
  expect(data.range).toBeCloseTo(400 / 9.81, 10)
  expect(data.peak).toBeCloseTo(100 / 9.81, 10)
  expect(position(data, 0.5).y).toBeCloseTo(data.peak, 10)
  expect(position(data, 1)).toEqual({ at: data.time, x: data.range, y: 0 })
})
test("handles a drop, vertical, horizontal and downward throws", () => {
  expect(flight(0, 0, 4.905)).toMatchObject({
    time: 1,
    range: 0,
    peak: 4.905,
    landing: 9.81,
  })
  expect(flight(10, 0, 4.905)).toMatchObject({ time: 1, range: 10 })
  expect(flight(10, 90, 0).range).toBe(0)
  expect(flight(10, -90, 0).time).toBe(0)
  const down = flight(1e7, -90, 0.001)
  expect(down.time * 1e10).toBeCloseTo(1, 12)
  expect(down.peak).toBe(0.001)
  expect(down.range).toBe(0)
})
test("parses localized decimals, signs and rejects ambiguous inputs", () => {
  const parse = (text: string, lang = "en") =>
    read({ text, factor: 1 }, 1, lang).value
  expect(parse("−1,5", "de")).toBe(-1.5)
  expect(parse("١٢٫٥", "ar")).toBe(12.5)
  for (const s of ["1,000", "1e4", "x", "9".repeat(25)])
    expect(parse(s)).toBeNaN()
  expect(parse("")).toBeNull()
})
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label, { exact: false }), {
    target: { value },
  })
}
test("converts without accumulating roundoff, moves the time marker and resets", async () => {
  render(<Tool lang="en" messages={m} />)
  expect(screen.getByText("40.77 m")).toBeTruthy()
  change(m.speedUnit, "km/h")
  expect(screen.getByDisplayValue("72")).toBeTruthy()
  change(m.lengthUnit, "ft")
  change(m.height, "10")
  change(m.speed, "36")
  change(m.angle, "0")
  expect(screen.getByText("10 ft")).toBeTruthy()
  const slider = screen.getByRole("slider")
  fireEvent.keyDown(slider, { key: "End" })
  expect(slider.getAttribute("aria-valuenow")).toBe("100")
  expect(screen.getByText("0 ft")).toBeTruthy()
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(copy).toHaveBeenCalledWith(expect.stringContaining("36 km/h"))
  )
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText("40.77 m")).toBeTruthy()
  expect(screen.getByRole("slider").getAttribute("aria-valuenow")).toBe("50")
})
test("removes stale results and explains impossible flights", () => {
  render(<Tool lang="en" messages={m} />)
  change(m.speed, "-1")
  change(m.height, "-2")
  change(m.angle, "91")
  expect(screen.getAllByRole("alert")).toHaveLength(3)
  expect(screen.queryByRole("slider")).toBeNull()
  expect(screen.getByText(m.copy).closest("button")!.disabled).toBe(true)
  fireEvent.click(screen.getByText(m.reset))
  change(m.angle, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.angle, "-20")
  expect(screen.getByText(m.ground)).toBeTruthy()
  change(m.angle, "90")
  expect(screen.getAllByText("0 m").length).toBe(2)
  change(m.speed, "0.001")
  expect(screen.getAllByText(/E-8 m/)).toBeTruthy()
})
test("isolates copied values for RTL and restores original input precision", async () => {
  render(<Tool lang="he" messages={m} />)
  change(m.speed, "3\u202e.123456789123")
  change(m.speedUnit, "mph")
  change(m.speedUnit, "m/s")
  expect(screen.getByDisplayValue("3.123456789123")).toBeTruthy()
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining("\u20663.123456789123 m/s\u2069")
    )
  )
})
test("distinguishes the last moments of a short flight", () => {
  render(<Tool lang="en" messages={m} />)
  change(m.speed, "1")
  expect(screen.getAllByText("0.02548 m")).toHaveLength(2)
  const slider = screen.getByRole("slider")
  fireEvent.keyDown(slider, { key: "End" })
  expect(slider.getAttribute("aria-valuetext")).toBe("0.1442 s")
  for (let n = 0; n < 5; n++) fireEvent.keyDown(slider, { key: "ArrowLeft" })
  expect(slider.getAttribute("aria-valuetext")).toBe("0.137 s")
})
