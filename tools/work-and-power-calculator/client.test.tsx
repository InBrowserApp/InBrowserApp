import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, example, initial, format } from "./core/work"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const solve = (angle: string, force = "100", distance = "5") =>
  calculate({ ...example, angle, force, distance }, initial, "en").result!

test("projects one force, including opposing and perpendicular directions", () => {
  expect(solve("60").component.toNumber()).toBeCloseTo(50, 12)
  expect(solve("0").work.toString()).toBe("500")
  expect(solve("90").work.toString()).toBe("0")
  expect(solve("180").power!.toString()).toBe("-50")
  expect(solve("120", "0").work.toString()).toBe("0")
  expect(solve("120", "5", "0").work.toString()).toBe("0")
  expect(solve("89.999999999999999").work.gt(0)).toBe(true)
  expect(solve("90.000000000000001").work.lt(0)).toBe(true)
})

test("converts pound-force, feet, minutes and localized decimals", () => {
  const result = calculate(
    { force: "１，５", distance: "2", angle: "0", time: "0,5" },
    { force: "lbf", distance: "ft", time: "min" },
    "de"
  ).result!
  expect(result.work.toNumber()).toBeCloseTo(3 * 1.3558179483314, 11)
  expect(result.power!.toNumber()).toBeCloseTo(0.13558179483314, 12)
  expect(format(solve("0", "1e-90", "2e-90").work, "en")).toBe("2e-180")
  expect(format(solve("180", "1e210", "2e210").work, "en")).toBe("-2e+420")
})

test("rounds the decimal once before formatting and selecting notation", () => {
  expect(format(solve("60", "9.99999999", "1").work, "en")).toBe("5")
  expect(format(solve("120", "9.99999999", "1").work, "en")).toBe("-5")
  expect(format(solve("0", "1.23456789499999999", "1").work, "en")).toBe(
    "1.23456789"
  )
  expect(format(solve("0", "999999999.9", "1").work, "en")).toBe("1e+9")
  expect(format(solve("180", "0").work, "en")).toBe("0")
})

test("rejects invalid inputs and distinguishes optional time from zero", () => {
  expect(
    calculate(
      { force: "-1", distance: "?", angle: "-1", time: "0" },
      initial,
      "en"
    ).errors
  ).toEqual({
    force: "nonnegative",
    distance: "nonnegative",
    angle: "angleError",
    time: "positive",
  })
  expect(
    calculate({ ...example, time: "bad" }, initial, "en").result
  ).toBeUndefined()
  expect(
    calculate({ ...example, angle: "" }, initial, "en").result
  ).toBeUndefined()
})

function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("updates on unit changes, hides stale results and resets", () => {
  render(<Client lang="en" messages={m} />)
  screen.getByText("250 J")
  screen.getByText("25 W")
  change(m.distanceUnit, "cm")
  screen.getByText("2.5 J")
  change(m.force, "")
  screen.getByText(m.empty)
  change(m.force, "100")
  change(m.angle, "181")
  screen.getByText(m.angleError)
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  change(m.angle, "1".repeat(1025))
  const warning = screen.getByText(m.limit)
  const angle = screen.getByLabelText(m.angle)
  expect(angle.getAttribute("aria-invalid")).toBe("true")
  expect(angle.getAttribute("aria-describedby")?.split(" ")).toContain(
    warning.id
  )
  change(m.angle, "60")
  expect(screen.queryByText(m.limit)).toBeNull()
  screen.getByText("2.5 J")
  fireEvent.click(screen.getByText(m.reset))
  expect(document.activeElement).toBe(screen.getByLabelText(m.force))
  screen.getByText("250 J")
})
test("copies only calculated quantities with isolated units for RTL", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  change(m.time, "")
  screen.getByText(m.addTime)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("\u2066250 J\u2069")
  expect(writeText.mock.calls[0]![0]).not.toContain(m.power)
})

test("accepts unambiguous decimal points without interpreting grouped numbers as fractions", () => {
  const project = (force: string) =>
    calculate({ ...example, force, angle: "0" }, initial, "de")
  expect(project("1.5").result?.work.toNumber()).toBe(7.5)
  expect(project("0.125").result?.work.toNumber()).toBe(0.625)
  expect(project("1.234").errors.force).toBe("nonnegative")
  for (const separator of [".", ","])
    expect(project("0" + separator + "0".repeat(400) + "1").errors.force).toBe(
      "range"
    )
  expect(project("1,234").result?.work.toNumber()).toBe(6.17)
  expect(project("0").angle).toBeNull()
  expect(project("1").angle).toBe(0)
})

test("distinguishes out-of-range measurements from invalid syntax and overlong input", () => {
  const data = {
    force: "1e309",
    distance: "?",
    angle: "9".repeat(1025),
    time: "1e-400",
  }
  expect(calculate(data, initial, "en")).toEqual({
    errors: {
      force: "range",
      distance: "nonnegative",
      angle: "limit",
      time: "range",
    },
  })
})
