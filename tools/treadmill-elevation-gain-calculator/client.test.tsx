import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import TreadmillElevationGainCalculator from "./client"
import { calculate, example } from "./core/workout"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("uses belt travel for 12-3-30 and the 3:4:5 triangle", () => {
  const { total } = calculate([example], "en")
  expect(total?.distance).toBeCloseTo(2414.016, 9)
  expect(total!.gain / 0.3048).toBeCloseTo(943.6301473, 7)
  expect(
    calculate([{ ...example, unit: "km", distance: "5", grade: "75" }], "en")
      .total
  ).toEqual({ distance: 5000, gain: 3000 })
})
test("adds only positive ascent and all distance with mixed units and localized input", () => {
  const result = calculate(
    [
      { ...example, unit: "mi", distance: "1,5" },
      { ...example, unit: "km/h", speed: "4,5", minutes: "20", grade: "0" },
      { ...example, unit: "km", distance: "0,5", grade: "-8" },
    ],
    "de"
  )
  expect(result.total?.distance).toBeCloseTo(4414.016, 8)
  expect(result.total?.gain).toBeCloseTo(287.6184689, 7)
  expect(
    calculate([{ ...example, unit: "km", distance: "٥", grade: "١٠" }], "ar")
      .total?.gain
  ).toBeCloseTo(497.5185951, 7)
})
test("accepts a pasted minus sign for downhill intervals", () => {
  for (const grade of ["−5", "-5", "−100"]) {
    expect(calculate([{ ...example, grade }], "en").total?.gain).toBe(0)
  }
})
test("never shows partial totals for empty or invalid intervals", () => {
  for (const bad of [
    { grade: "" },
    { grade: "101" },
    { grade: "-101" },
    { speed: "0" },
    { minutes: "-5" },
    { speed: "1e3" },
    { minutes: "10001" },
    { minutes: "oops" },
    { minutes: "9".repeat(25) },
  ]) {
    expect(
      calculate([example, { ...example, ...bad }], "en").total
    ).toBeUndefined()
  }
})
test("edits, adds and removes intervals, hides stale results and resets", () => {
  render(<TreadmillElevationGainCalculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  expect(screen.getByText("287.6 m")).toBeDefined()
  change(m.unit, "km")
  expect(screen.getByText(m.missing)).toBeDefined()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  change(m.distance, "0")
  expect(screen.getByText(m.invalidValue)).toBeDefined()
  change(m.distance, "5")
  change(m.grade, "-101")
  expect(screen.getByText(m.invalidGrade)).toBeDefined()
  change(m.grade, "10")
  expect(screen.getByText("497.5 m")).toBeDefined()
  click(m.add)
  expect(screen.getByText("995 m")).toBeDefined()
  fireEvent.change(screen.getAllByLabelText(m.grade)[0]!, {
    target: { value: "-5" },
  })
  expect(screen.getAllByText("497.5 m")).toHaveLength(2)
  click(m.remove + " 1")
  change(m.distance, "0.00001")
  expect(screen.getByText("< 0.1 m")).toBeDefined()
  click(m.reset)
  expect(screen.getByText("943.6 ft")).toBeDefined()
})

test.each(["ar", "he"])("isolates both copied measurements in %s", (lang) => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<TreadmillElevationGainCalculator lang={lang} messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  const [meters, feet, distance] = screen
    .getByRole("region")
    .querySelectorAll("bdi")
  expect(writeText).toHaveBeenCalledWith(
    `${m.gain}: \u2066${meters!.textContent} · ${feet!.textContent}\u2069\n${m.distance}: \u2066${distance!.textContent}\u2069`
  )
})
