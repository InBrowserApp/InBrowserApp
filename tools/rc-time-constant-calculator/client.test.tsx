import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, defaults, type Values, type Mode } from "./core/rc"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(input: Partial<Values>, mode: Mode = "charge") {
  return calculate(
    { r: "10", c: "100", full: "5", elapsed: "1", target: "2.5", ...input },
    defaults,
    mode,
    "en"
  )
}
test("compares charging and discharging at one time constant", () => {
  expect(
    solve({ target: "4.999999999999999" }, "discharge").crossing! /
      Number.EPSILON
  ).toBeCloseTo(0.8, 14)
  const up = solve({}),
    down = solve({}, "discharge")
  expect(up.tau).toBeCloseTo(1, 14)
  expect(up.voltage).toBeCloseTo(3.16060279414, 10)
  expect(down.voltage).toBeCloseTo(1.83939720586, 10)
  expect(up.crossing).toBeCloseTo(Math.LN2, 14)
  expect(down.crossing).toBeCloseTo(Math.LN2, 14)
  expect(solve({ target: "1" }, "discharge").crossing).toBeCloseTo(
    Math.log(5),
    14
  )
  expect(solve({ elapsed: "0" }).voltage).toBe(0)
})
test("keeps small steps and localized components", () => {
  expect(
    solve({ target: "5e-21", elapsed: "1e-21" }).crossing! / 1e-21
  ).toBeCloseTo(1, 14)
  expect(solve({ elapsed: "1e-21" }).voltage! / 5e-21).toBeCloseTo(1, 14)
  const r = calculate(
    { r: "２,５", c: "๔", elapsed: "1", full: "3,3", target: "1,2" },
    { r: "MΩ", c: "nF", elapsed: "ms" },
    "charge",
    "fr"
  )
  expect(r.time).toBeCloseTo(0.1, 14)
  expect(r.full).toBe(3.3)
})
test("keeps independent results when a threshold or measurement is invalid", () => {
  expect(solve({ target: "5" })).toMatchObject({
    errors: { target: "between" },
    crossing: null,
  })
  expect(solve({ elapsed: "-1" })).toMatchObject({
    errors: { elapsed: "nonnegative" },
    voltage: null,
  })
  expect(
    solve({ full: "1e50", c: "1e-50", r: "", target: "0" }).errors
  ).toEqual({ full: "range", c: "range", r: "positive", target: "positive" })
})
const button = (name: string) => screen.getByRole("button", { name })
test("updates the curve, units and copied readings then resets", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const input = screen.getAllByRole("textbox")
  const fill = (i: number, value: string) =>
    fireEvent.change(input[i]!, { target: { value } })
  expect(screen.getByText("3.160603 V")).toBeTruthy()
  fireEvent.click(button(m.discharge))
  expect(screen.getByText("1.839397 V")).toBeTruthy()
  fireEvent.click(button(m.copy))
  expect(await screen.findByRole("button", { name: m.copied })).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("1.839397 V"))
  const unit = screen.getAllByRole("combobox")[1]!
  for (const [value, text] of [
    ["nF", "1 ms"],
    ["pF", "1 µs"],
  ]) {
    fireEvent.change(unit, { target: { value } })
    expect(screen.getByText(text!)).toBeTruthy()
  }
  fill(0, "1")
  expect(screen.getByText("100 ns")).toBeTruthy()
  fill(4, "6")
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fill(0, "0")
  expect(screen.queryByRole("img")).toBeNull()
  fill(2, "")
  fill(3, "")
  fill(4, "")
  fireEvent.click(button(m.reset))
  expect(screen.getByText("3.160603 V")).toBeTruthy()
})
test("keeps precise voltage labels and the marker at five time constants", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const fields = screen.getAllByRole("textbox")
  const set = (i: number, value: string) =>
    fireEvent.change(fields[i]!, { target: { value } })
  set(3, "5")
  expect(
    screen.getByRole("img").querySelector("circle")?.getAttribute("cx")
  ).toBe("352")
  set(4, "4.9999999")
  expect(screen.getByText(/Time to .*4\.9999999 V/)).toBeTruthy()
  fireEvent.click(button(m.copy))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("4.9999999 V"))
  set(2, "4.9999999")
  expect(screen.getByRole("alert").textContent).toContain("4.9999999 V")
  set(3, "1e-20")
  expect(screen.getByText(/E-20 V/)).toBeTruthy()
})
