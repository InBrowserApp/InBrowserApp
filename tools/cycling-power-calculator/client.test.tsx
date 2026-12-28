import { afterEach, expect, test, vi } from "vitest"
import { render, fireEvent, screen, cleanup } from "@testing-library/react"
import { calculate, changeUnit, initial, ride, display } from "./core/ride"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const road = {
  mass: 85,
  grade: 0,
  wind: 0,
  area: 0.32,
  density: 1.225,
  rolling: 0.005,
  efficiency: 97,
}
test("resolves wheel power and drivetrain loss for level roads and climbs", () => {
  const v = 30 / 3.6
  const r = ride(road, "watts", v)
  expect(r.power).toBeCloseTo(152.74001169, 7)
  expect(r.power - r.loss).toBeCloseTo(r.tires + r.drag, 10)
  expect(ride({ ...road, grade: 5 }, "watts", v).power).toBeCloseTo(
    510.30927387,
    7
  )
  for (const grade of [-8, 0, 10])
    for (const wind of [-15, 0, 8]) {
      const c = { ...road, grade, wind }
      const speed = ride(c, "velocity", 220).speed
      expect(ride(c, "watts", speed).power).toBeCloseTo(220, 8)
    }
})
test("braking, coasting and faster-than-bike tailwind", () => {
  const downhill = { ...road, grade: -5 }
  const r = ride(downhill, "watts", 30 / 3.6)
  expect(r.power).toBe(0)
  expect(r.brake).toBeCloseTo(198.771, 2)
  const v = ride(downhill, "velocity", 0).speed
  expect(v).toBeGreaterThan(30 / 3.6)
  expect(ride(downhill, "watts", v).brake).toBeCloseTo(0, 9)
  expect(ride(road, "velocity", 0).speed).toBe(0)
  expect(ride({ ...road, wind: -20 }, "watts", 10).drag).toBeLessThan(0)
})
test("preserves values through unit switches and honors localized decimals", () => {
  const changed = changeUnit(
    { ...initial, wind: "−３，６", speed: "36" },
    "speedUnit",
    "mph",
    "de"
  )
  expect(changed.wind).toBe(-1)
  expect(changed.speed).toBe(10)
  expect(display(changed, "wind", "de")).toMatch(/^-2,236/)
  expect(
    changeUnit({ ...initial, mass: "foo" }, "massUnit", "lb", "en").mass
  ).toBe("foo")
  expect(
    changeUnit({ ...initial, wind: "" }, "speedUnit", "mph", "en").wind
  ).toBe("")
  expect(
    calculate({ ...initial, mass: "100", massUnit: "lb" }, "watts", "en").result
      ?.tires
  ).toBeCloseTo(18.5345, 2)
})
test("validates the active fields and advanced settings", () => {
  for (const mass of ["1e6", "-", "1".repeat(49), "1".repeat(13)])
    expect(calculate({ ...initial, mass }, "watts", "en").errors.mass).toBe(
      "invalid"
    )
  for (const k of [
    "speed",
    "grade",
    "wind",
    "mass",
    "efficiency",
    "area",
    "density",
    "rolling",
  ])
    expect(
      calculate({ ...initial, [k]: "" }, "watts", "en").result
    ).toBeUndefined()
  expect(
    calculate(
      { ...initial, efficiency: "0", rolling: "-1", mass: "0" },
      "watts",
      "en"
    ).errors
  ).toEqual({ efficiency: "percent", rolling: "nonnegative", mass: "positive" })
})
test.each(["en", "he"])(
  "switches direction and units, copies and resets in %s",
  async (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    const edit = (label: string, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } })
    screen.getByText("152.74 W")
    edit(m.grade, "-5")
    screen.getByText(m.braking)
    edit(m.solve, "velocity")
    edit(m.power, "-1")
    screen.getByText(m.nonnegative)
    fireEvent.click(screen.getByText(m.reset))
    edit(m.grade, "-5")
    edit(m.power, "0")
    screen.getByText(m.coast)
    edit(m.grade, "0")
    screen.getByText(m.stopped)
    edit(m.power, "50")
    edit(m.speedUnit, "mph")
    edit(m.massUnit, "lb")
    edit(m.wind, "-50")
    screen.getByText(m.note)
    edit(m.efficiency, "101")
    screen.getByText(m.percent)
    edit(m.area, "0.00000001")
    edit(m.efficiency, "100")
    edit(m.solve, "watts")
    edit(m.speed, "0.0001")
    edit(m.rolling, "0")
    edit(m.speed, "")
    screen.getByText(m.empty)
    fireEvent.click(screen.getByText(m.reset))
    expect(document.activeElement).toBe(screen.getByLabelText(m.speed))
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    expect(writeText.mock.calls[0]![0]).toContain("152.74 W")
  }
)
test("cancelling forces do not invent motion or braking", () => {
  for (const grade of [-0.9, -0.07]) {
    const c = { ...road, grade, rolling: grade === -0.9 ? 0.009 : 0.0007 }
    expect(ride(c, "velocity", 0).speed).toBe(0)
    const r = ride({ ...c, wind: -30 / 3.6 }, "watts", 30 / 3.6)
    expect(r.brake).toBe(0)
    expect(r.power).toBe(0)
  }
  expect(
    ride({ ...road, rolling: 1e-13, wind: -1 }, "watts", 1).power
  ).toBeGreaterThan(0)
})
