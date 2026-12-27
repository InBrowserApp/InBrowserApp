import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, convert, example, type Inputs } from "./core/flow"
import m from "./messages/en.json"
afterEach(cleanup)
const sample = example("en")
function solve(change: Partial<Inputs> = {}) {
  return calculate({ ...sample, ...change }, "flow", "m", "en")
}
test("excludes the surface from the wetted perimeter", () => {
  expect(solve().result).toMatchObject({
    area: 2,
    perimeter: 4,
    radius: 0.5,
    top: 2,
    depth: 1,
  })
  expect(solve().result?.flow).toBeCloseTo(2.65614679310563, 12)
  expect(solve({ width: "0", side: "0.75", depth: "2" }).result).toMatchObject({
    area: 3,
    perimeter: 5,
    radius: 0.6,
    top: 3,
  })
})
test("recovers normal depth for a trapezoidal ditch in both systems", () => {
  const input = { ...sample, side: "2", depth: "0.8" }
  const { result } = calculate(input, "flow", "m", "en")
  expect(result?.top).toBeCloseTo(5.2)
  const reverse = { ...input, flow: String(result?.flow) }
  expect(calculate(reverse, "depth", "m", "en").result?.depth).toBeCloseTo(
    0.8,
    12
  )
  const feet = convert(reverse, "m", "ft", "en")
  expect(calculate(feet, "depth", "ft", "en").result?.depth).toBeCloseTo(
    0.8 / 0.3048,
    9
  )
})
test("reads local decimals and numerals", () => {
  expect(
    calculate({ ...example("de"), depth: "１,５" }, "flow", "m", "de").result
      ?.area
  ).toBe(3)
  expect(
    calculate({ ...example("th"), depth: "๒" }, "flow", "m", "th").result?.area
  ).toBe(4)
})
test("rejects impossible sections, invalid factors and extreme depths", () => {
  expect(solve({ side: "-1" }).error).toBe("nonnegative")
  expect(solve({ grade: "0" }).error).toBe("positive")
  expect(solve({ roughness: "1e-30" }).error).toBe("range")
  expect(
    calculate({ ...sample, width: "1e24", flow: "1e-24" }, "depth", "m", "en")
      .error
  ).toBe("range")
})
test("copies the calculation, carries the result between modes and clears stale output", async () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
  const units = (value: string) =>
    fireEvent.change(screen.getByRole("combobox"), { target: { value } })
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  try {
    click(m.copy)
    await screen.findByText(m.copied)
    expect(copy).toHaveBeenCalledWith(expect.stringContaining("2.65615 m³/s"))
    click(m.flowMode)
    units("ft")
    click(m.depthMode)
    expect(screen.getByText("3.28084 ft")).toBeTruthy()
    change(1, "0")
    expect(screen.getByRole("alert").textContent).toBe(m.geometry)
    expect(screen.queryByText(m.copy)).toBeNull()
    change(1, "bad")
    units("m")
    expect(screen.getByDisplayValue("bad")).toBeTruthy()
    click(m.flowMode)
    click(m.clear)
    expect(screen.getByText(m.empty)).toBeTruthy()
    click(m.example)
    expect(screen.getByText("2.65615 m³/s")).toBeTruthy()
  } finally {
    copy.mockRestore()
  }
})

test("keeps unfinished inputs across mode changes and strips direction overrides", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
  click(m.clear)
  fill(4, "bad")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  fill(0, "-2")
  expect(screen.getAllByRole("textbox")[0]?.getAttribute("aria-invalid")).toBe(
    "true"
  )
  fill(0, "\u202e12\u202c")
  expect(screen.getByDisplayValue("12")).toBeTruthy()
  click(m.depthMode)
  fill(0, "5")
  click(m.flowMode)
  expect(screen.getByDisplayValue("12")).toBeTruthy()
  click(m.depthMode)
  expect(screen.getByDisplayValue("5")).toBeTruthy()
})
