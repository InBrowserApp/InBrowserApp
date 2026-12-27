import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, format, type Selection } from "./core/motion"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(
  speed: string,
  unit: Selection["speed"] = "m/s",
  radius = "0.5",
  mass = "2"
) {
  return calculate(
    { speed, radius, mass },
    { speed: unit, radius: "m", mass: "kg" },
    "en"
  )
}
test("linear speed gives inward force and a full-turn period", () => {
  const r = solve("３．０").result!
  expect(r.force).toBe(36)
  expect(r.acceleration).toBe(18)
  expect(r.gravity).toBeCloseTo(1.835489, 5)
  expect(r.period).toBeCloseTo(Math.PI / 3, 12)
  expect(solve("6").result?.force).toBe(144)
  expect(solve("3", "m/s", "1").result?.force).toBe(18)
})
test("one turn per second in three units, optional mass and radius scaling", () => {
  const r = solve("60", "rpm").result!
  expect(r.linear).toBeCloseTo(Math.PI, 12)
  expect(r.acceleration).toBeCloseTo(2 * Math.PI ** 2, 12)
  expect(r.period).toBe(1)
  expect(solve("1", "Hz").result).toEqual(r)
  expect(solve(String(Math.PI * 2), "rad/s").result).toEqual(r)
  const double = solve("1", "Hz", "1", "").result!
  expect(double.acceleration).toBe(2 * r.acceleration)
  expect(double.force).toBeUndefined()
})
test("mixes US units and accepts local decimals", () => {
  const r = calculate(
    { speed: "22,5", radius: "12", mass: "2" },
    { speed: "mph", radius: "in", mass: "lb" },
    "de"
  ).result!
  expect(r.force).toBeCloseTo((0.90718474 * 10.0584 ** 2) / 0.3048, 9)
  expect(format(1e-8, "de")).toBe("1e-8")
})
test("invalid, missing and extreme values", () => {
  expect(solve("0", "Hz", "oops", "-1").errors).toEqual({
    radius: true,
    mass: true,
    speed: true,
  })
  expect(solve("1,000").result).toBeUndefined()
  expect(solve("2", "m/s", "", "").errors).toEqual({})
  expect(solve("2", "m/s", "1", "bad").result).toBeUndefined()
  expect(solve("1e230").limit).toBe(true)
  expect(solve("1e-240").limit).toBe(true)
})
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("updates, clears and resets the calculation", () => {
  render(<Client lang="en" messages={m} />)
  screen.getByText("36 N")
  change(m.radiusUnit, "cm")
  change(m.radius, "50")
  change(m.speedUnit, "rpm")
  change(m.speed, "60")
  screen.getByText("1 s")
  change(m.mass, "")
  screen.getByText(m.addMass)
  change(m.speed, "")
  screen.getByText(m.empty)
  change(m.speed, "-2")
  screen.getByText(m.positive)
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  change(m.speed, "1e180")
  screen.getByText(m.limit)
  fireEvent.click(screen.getByText(m.reset))
  expect(document.activeElement).toBe(screen.getByLabelText(m.radius))
  screen.getByText("36 N")
})
test("isolates RTL clipboard measurements and omits missing force", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  change(m.mass, "")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("\u20663 m/s\u2069")
  expect(writeText.mock.calls[0]![0]).not.toContain(m.force)
})

test("guards lost precision during mass conversion and oversized pastes", () => {
  expect(
    calculate(
      { radius: "1", speed: "1e150", mass: "3e-321" },
      { radius: "m", speed: "m/s", mass: "g" },
      "en"
    ).limit
  ).toBe(true)
  expect(solve("３".repeat(500000)).limit).toBe(true)
})
