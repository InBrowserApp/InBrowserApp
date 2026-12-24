import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { blank, calculate, example } from "./core/roof"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("uses one horizontal run and multiplies the complete footprint only once", () => {
  const r = calculate(example, "rise", "en").result!
  expect(r.pitch).toBe(6)
  expect(r.grade).toBe(50)
  expect(r.angle).toBeCloseTo(26.565051, 6)
  expect(r.length).toBeCloseTo(Math.sqrt(20), 12)
  expect(r.area).toBeCloseTo(89.4427191, 7)
})
test("accepts local decimal notation and optional measurements", () => {
  const r = calculate(
    { ...blank, pitch: "4,5", plan: "100" },
    "pitch",
    "de"
  ).result!
  expect(r.grade).toBe(37.5)
  expect(r.length).toBeUndefined()
  expect(r.area).toBeCloseTo(106.800047, 5)
  expect(
    calculate({ ...blank, grade: "١٠٠" }, "grade", "ar").result?.angle
  ).toBe(45)
  expect(
    calculate({ ...blank, angle: "45", run: "2" }, "angle", "en").result?.rise
  ).toBeCloseTo(2)
})
test("handles flat roofs and rejects undefined or invalid geometry", () => {
  expect(
    calculate({ ...example, rise: "0" }, "rise", "en").result
  ).toMatchObject({ length: 4, area: 80, angle: 0 })
  expect(
    calculate({ ...example, run: "" }, "rise", "en").result
  ).toBeUndefined()
  for (const angle of ["90", "-1", "bad", "1e10"])
    expect(calculate({ ...blank, angle }, "angle", "en").errors.angle).toBe(
      "degrees"
    )
  expect(
    calculate({ ...example, rise: "-5", run: "0", plan: "x" }, "rise", "en")
      .errors
  ).toEqual({ rise: "invalid", run: "positive", plan: "positive" })
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("switches modes, copies dimensions and recovers from invalid input", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  change(m.known, "angle")
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.angle, "90")
  expect(screen.getByRole("alert").textContent).toBe(m.degrees)
  change(m.angle, "45")
  change(m.units, "ft")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("5.656854 ft"))
  change(m.run, "-1")
  expect(screen.getByText("12:12")).toBeTruthy()
  expect(screen.queryByText(m.length)).toBeNull()
  expect(screen.getByText(m.area)).toBeTruthy()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  change(m.run, "")
  expect(screen.queryByText(m.length)).toBeNull()
  change(m.plan, "")
  change(m.angle, "89.9999999")
  expect(screen.getByText("< 90°")).toBeTruthy()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.angle))
  click(m.example)
  expect(document.activeElement).toBe(screen.getByLabelText(m.rise))
  expect(screen.getByText("6:12")).toBeTruthy()
})
test("isolates RTL clipboard values and keeps small slopes visible", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20666:12\u2069")
  )
  change(m.rise, "\u202e21")
  expect((screen.getByLabelText(m.rise) as HTMLInputElement).value).toBe("21")
  expect(screen.getByText("63:12")).toBeTruthy()
  change(m.rise, "0.00000001")
  expect(screen.getByText(/3E\u200e?-8:12/)).toBeTruthy()
})
