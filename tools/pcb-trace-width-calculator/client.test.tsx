import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import {
  calculate,
  example,
  format,
  type Inputs,
  type Target,
} from "./core/trace"
import m from "./messages/en.json"
afterEach(cleanup)
function solve(target: Target, patch: Partial<Inputs> = {}, lang = "en") {
  const { results } = calculate(target, { ...example, ...patch }, lang)
  if (!results) throw Error("Unexpected empty result")
  return results
}
test("compares both layers against a 2 A reference and reverses each result", () => {
  const layers = solve("width")
  expect(layers.map((row) => format(row.mil, "en"))).toEqual([
    "30.765",
    "80.034",
  ])
  expect(layers.map((row) => format(row.mil.times(0.0254), "en"))).toEqual([
    "0.78144",
    "2.0329",
  ])
  for (const [i, row] of layers.entries()) {
    const back = solve("current", {
      width: row.mil.toString(),
      widthUnit: "mil",
    })
    expect(back[i]!.current.toNumber()).toBeCloseTo(2, 12)
  }
  expect(solve("current").map((r) => format(r.current, "en"))).toEqual([
    "2.3916",
    "1.1958",
  ])
})
test("matches localized inputs, equivalent units and doubled copper", () => {
  const base = solve("width")[0]!.mil
  expect(
    solve("width", { current: "２０００", currentUnit: "mA" }, "ja")[0]!.mil.eq(
      base
    )
  ).toBe(true)
  expect(
    solve(
      "width",
      { copper: "custom", custom: "17,5" },
      "de"
    )[0]!.mil.toNumber()
  ).toBeCloseTo(base.times(2).toNumber(), 10)
  expect(
    solve("current", { width: "2.54" })[0]!.current.eq(
      solve("current", { width: "100", widthUnit: "mil" })[0]!.current
    )
  ).toBe(true)
  expect(format(solve("width", { current: "1e-50" })[0]!.mil, "en")).toContain(
    "e-"
  )
})
test("flags extrapolation independently by layer", () => {
  expect(solve("width", { current: "8" }).map((r) => r.limited)).toEqual([
    false,
    true,
  ])
  for (const patch of [
    { copper: "custom", custom: "17" },
    { copper: "custom", custom: "106" },
    { rise: "9" },
    { rise: "101" },
    { current: "36" },
  ])
    expect(solve("width", patch).every((r) => r.limited)).toBe(true)
  expect(
    solve("width", { current: "18", copper: "105", rise: "100" }).map(
      (r) => r.limited
    )
  ).toEqual([false, true])
  expect(
    solve("current", { width: "401", widthUnit: "mil" }).every((r) => r.limited)
  ).toBe(true)
})
test("distinguishes incomplete entries from nonpositive and malformed input", () => {
  for (const value of ["0", "10³", "-1", "1".repeat(49)])
    expect(
      calculate("width", { ...example, current: value }, "en").invalid
    ).toBe("current")
  expect(
    calculate("width", { ...example, copper: "custom", custom: "-1" }, "en")
      .invalid
  ).toBe("custom")
  expect(calculate("width", { ...example, rise: "-1" }, "en").invalid).toBe(
    "rise"
  )
  expect(calculate("width", { ...example, rise: "" }, "en")).toEqual({
    invalid: null,
  })
})
test("keeps independent inputs, copies warnings and recovers from errors", async () => {
  render(<Client messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
  const select = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("combobox")[i]!, { target: { value } })
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  try {
    click(m.copy)
    await screen.findByText(m.copied)
    expect(copy).toHaveBeenCalledWith(expect.stringContaining("0.78144 mm"))
    select(0, "mA")
    expect(screen.queryByText(m.copied)).toBeNull()
    fill(0, "2000")
    click(m.currentMode)
    expect(screen.getByText("2.3916 A")).toBeTruthy()
    select(1, "custom")
    expect(screen.getByText(m.empty)).toBeTruthy()
    fill(1, "0")
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
    expect(screen.queryByText(m.copy)).toBeNull()
    fill(1, "17.4999")
    click(m.copy)
    await screen.findByText(m.copied)
    expect(copy).toHaveBeenLastCalledWith(expect.stringContaining(m.limit))
    expect(copy).toHaveBeenLastCalledWith(expect.stringContaining("17.4999 µm"))
    click(m.widthMode)
    expect(screen.getByDisplayValue("2000")).toBeTruthy()
    click(m.clear)
    expect(screen.getByText(m.empty)).toBeTruthy()
    click(m.example)
    expect(screen.getByText("0.78144 mm")).toBeTruthy()
  } finally {
    copy.mockRestore()
  }
})
