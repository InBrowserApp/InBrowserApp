import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type Input } from "./core/ramp"
import RampCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const solve = (changes: Partial<Input> = {}, lang = "en") =>
  calculate({ ...example, ...changes }, lang)

test("distinguishes ground space from inclined length at 1:12", () => {
  const r = solve().result!
  expect(r.run).toBe(3600)
  expect(r.length).toBeCloseTo(3612.47837364, 7)
  expect(r.grade).toBeCloseTo(100 / 12, 10)
  expect(r.angle).toBeCloseTo(4.7636416907, 9)
})
test("recovers a 3-4-5 triangle from every measurement in mixed units", () => {
  for (const [mode, value] of [
    ["ratio", "1.3333333333333333"],
    ["angle", "36.86989764584402"],
    ["grade", "75"],
    ["run", "4"],
    ["length", "5"],
  ] as const) {
    const r = solve({
      mode,
      value,
      rise: "36",
      riseUnit: "in",
      valueUnit: "ft",
    }).result!
    expect(r.run).toBeCloseTo(1219.2, 8)
    expect(r.length).toBeCloseTo(1524, 8)
    expect(r.grade).toBeCloseTo(75, 8)
  }
  for (const value of ["2,5", "２．５"])
    expect(solve({ value }, "de").result!.run).toBe(750)
})
test("does not report a run for incomplete or impossible measurements", () => {
  expect(solve({ rise: "" }).errors).toEqual({})
  expect(solve({ value: " " }).result).toBeUndefined()
  for (const rise of ["0", "-3", "1.2.3", "1e3", "x", "9".repeat(25)])
    expect(solve({ rise }).errors.rise).toBe("positive")
  expect(solve({ value: "0" }).errors.value).toBe("positive")
  for (const value of ["90", "0", "91", "-1"])
    expect(solve({ mode: "angle", value }).errors.value).toBe("angleError")
  for (const value of ["12", "11.99"])
    expect(
      solve({
        rise: "1",
        riseUnit: "ft",
        mode: "length",
        valueUnit: "in",
        value,
      }).errors.value
    ).toBe("lengthError")
})
test("carries measurements between modes, converts units, copies and recovers", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<RampCalculator lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const button = (name: string) => screen.getByRole("button", { name })
  change(m.rise + " · " + m.unit, "in")
  change(m.rise + " · " + m.unit, "cm")
  screen.getByDisplayValue("30")
  change(m.known, "run")
  screen.getByDisplayValue("3.6")
  change(m.output, "cm")
  change(m.run + " · " + m.unit, "cm")
  change(m.run, "40")
  fireEvent.click(button(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Sloped length: 50 cm")
  )
  change(m.known, "length")
  screen.getByDisplayValue("50")
  change(m.length, "29")
  expect(screen.getByRole("alert").textContent).toBe(m.lengthError)
  expect(screen.queryByText(m.missing)).toBeNull()
  expect(screen.queryByRole("button", { name: m.copy })).toBeNull()
  change(m.length, "50")
  button(m.copy)
  change(m.rise, "51")
  expect(screen.getByRole("alert").textContent).toBe(m.lengthError)
  change(m.rise, "30")
  expect(screen.queryByRole("alert")).toBeNull()
  button(m.copy)
  change(m.known, "angle")
  change(m.angle, "90")
  screen.getByText(m.angleError)
  change(m.known, "grade")
  change(m.grade, "10")
  expect(screen.getAllByRole("definition")[0]!.textContent).toBe("300 cm")
  change(m.grade, "0.00001")
  expect(screen.getAllByRole("definition")[0]!.textContent).toContain("E")
  fireEvent.click(button(m.reset))
  screen.getByDisplayValue("12")
})

test("keeps source precision while switching views and fixes the visible dimension when editing", () => {
  render(<RampCalculator lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  change(m.output, "mm")
  screen.getByText("3600 mm", { selector: "dd bdi" })
  change(m.known, "run")
  change(m.rise, "60")
  screen.getByDisplayValue("3.6")
  screen.getByText("1 : 6")
  change(m.known, "angle")
  change(m.angle, "89.99999")
  screen.getByText("89.99999°")
  change(m.known, "length")
  expect(screen.queryByText(m.lengthError)).toBeNull()
  expect(screen.getAllByRole("definition")).toHaveLength(6)
  change(m.known, "angle")
  screen.getByDisplayValue("89.99999")
  change(m.known, "ratio")
  change(m.ratio, "1.234567890123456")
  change(m.known, "grade")
  change(m.known, "ratio")
  screen.getByDisplayValue("1.234567890123456")
})

test("uses the local percent position and decimal separator", () => {
  render(<RampCalculator lang="tr" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.known), {
    target: { value: "grade" },
  })
  fireEvent.change(screen.getByLabelText(m.grade), {
    target: { value: "12,5" },
  })
  screen.getByText("%12,5")
})
