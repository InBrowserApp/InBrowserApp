import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, fields } from "./core/torque"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const base = { torque: "40", force: "160", distance: "25", angle: "90" }
const metric = { torque: "N·m", force: "N", distance: "cm" }
test("solves forward and backward and distinguishes radius from moment arm", () => {
  for (const angle of ["90", "30", "150"]) {
    const v = { ...base, angle, force: angle === "90" ? "160" : "320" }
    for (const target of fields)
      expect(calculate(target, v, metric, "en")).toMatchObject({
        result: v[target],
        arm: angle === "90" ? "25 cm" : "12.5 cm",
      })
  }
})
test("converts pound-force feet, inches and SI", () => {
  const v = { ...base, force: "1", distance: "1" }
  const units = { force: "lbf", distance: "ft", torque: "lbf·in" }
  expect(calculate("torque", v, units, "en").result).toBe("12")
  expect(calculate("torque", v, { ...units, torque: "N·m" }, "en").result).toBe(
    "1.355817948"
  )
  expect(
    calculate(
      "torque",
      { ...v, distance: "12" },
      { ...units, distance: "in", torque: "lbf·ft" },
      "en"
    ).result
  ).toBe("1")
})
test("only draws the lever and force arrow for nonzero lengths and forces", () => {
  for (const target of fields) {
    for (const k of target === "torque" ? ["force", "distance"] : ["torque"]) {
      expect(
        calculate(target, { ...base, [k]: "0" }, metric, "en")
      ).toMatchObject({ result: "0", angle: null })
    }
  }
  expect(calculate("torque", { ...base, angle: "0" }, metric, "en").angle).toBe(
    0
  )
})
test("handles parallel pulls and inverse singularities", () => {
  for (const angle of ["0", "180"]) {
    const v = { ...base, angle }
    expect(calculate("torque", v, metric, "en").result).toBe("0")
    expect(calculate("force", v, metric, "en")).toMatchObject({
      error: "impossible",
      invalid: ["angle"],
    })
    expect(
      calculate("distance", { ...v, torque: "0" }, metric, "en").error
    ).toBe("indeterminate")
  }
  expect(
    calculate("distance", { ...base, force: "0" }, metric, "en").invalid
  ).toEqual(["force"])
  expect(
    calculate("torque", { ...base, angle: "179.99999999999999" }, metric, "en")
      .result
  ).toBe("6.981317008E-15")
})
test("parses decimals and rejects invalid angles, negatives and ambiguous groups", () => {
  for (const angle of ["-1", "181", "1.000", "NaN", "1e2", "2".repeat(21)])
    expect(
      calculate("torque", { ...base, angle }, metric, "de").invalid
    ).toEqual(["angle"])
  for (const distance of ["0,25", "0.25"])
    expect(
      calculate("torque", { ...base, distance }, metric, "de").result
    ).toBe("0,4")
})
test("keeps units independent, recovers from errors and restores example", () => {
  render(<Calculator lang="en" messages={m} />)
  const edit = (name: string, value: string) =>
    fireEvent.change(
      screen.queryByRole("textbox", { name }) ??
        screen.getByRole("combobox", { name }),
      { target: { value } }
    )
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  edit("Unit for Torque", "N·cm")
  screen.getByText("4000")
  edit(m.solve, "force")
  edit(m.angle, "\u202e30")
  screen.getByText("320")
  edit("Unit for Distance from pivot", "m")
  screen.getByText("3.2")
  edit(m.torque, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  click(m.clear)
  expect(document.activeElement).toBe(
    screen.getByRole("textbox", { name: m.torque })
  )
  screen.getByText(m.empty)
  click(m.example)
  expect(screen.getByRole("status").textContent).toBe("Force 160 N")
})
test("copies isolated quantities and formula in RTL locales", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206640 N·m\u2069")
  )
})
