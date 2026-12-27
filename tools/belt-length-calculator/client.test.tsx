import { afterEach, expect, test } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { calculate, example } from "./core/geometry"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
const mm = (text: string) => ({ text, unit: "mm" as const })
const input = example()
test("equal pulleys add one circumference to two straight spans", () => {
  const pair = { ...input, b: input.a }
  const length = 800 + 100 * Math.PI
  const result = calculate(pair, "length", "mm", "en").result!
  expect(result.length).toBeCloseTo(length, 10)
  expect(result.wrapA).toBe(180)
  expect(result.span).toBe(400)
  expect(
    calculate({ ...pair, length: mm(String(length)) }, "distance", "mm", "en")
      .result!.distance
  ).toBeCloseTo(400, 10)
})
test("swapping the pulleys swaps contact angles and preserves the path", () => {
  const a = calculate(input, "length", "mm", "en").result!
  const b = calculate(
    { ...input, a: input.b, b: input.a },
    "length",
    "mm",
    "en"
  ).result!
  expect(a.length).toBeCloseTo(1277.497074475, 8)
  expect(a.span).toBeCloseTo(Math.sqrt(400 ** 2 - 50 ** 2), 10)
  expect(a.wrapA).toBeCloseTo(165.6384884, 6)
  expect(a.wrapB).toBe(b.wrapA)
  expect(b.length).toBeCloseTo(a.length, 10)
})
test("keeps the original measurements when switching units", () => {
  const x = calculate(
    { ...input, a: { text: "４，５", unit: "in" } },
    "length",
    "mm",
    "de"
  )
  expect(x.display.a).toBe("114,3")
  expect(x.result!.r).toBeCloseTo(57.15)
  expect(calculate(input, "length", "in", "en").result!.distance).toBeCloseTo(
    400 / 25.4,
    12
  )
})
test("rejects touching pitch circles and belts shorter than the limiting loop", () => {
  expect(
    calculate(
      { ...input, a: mm("10"), distance: mm("105") },
      "length",
      "in",
      "en"
    ).errors.distance
  ).toBe("overlap")
  for (const d of ["150", "125"])
    expect(
      calculate({ ...input, distance: mm(d) }, "length", "mm", "en").errors
        .distance
    ).toBe("overlap")
  expect(
    calculate({ ...input, length: mm("780") }, "distance", "mm", "en").errors
      .length
  ).toBe("short")
  const close = calculate(
    { ...input, distance: mm("150.001") },
    "length",
    "mm",
    "en"
  ).result!
  expect(
    calculate(
      { ...input, length: mm(String(close.length)) },
      "distance",
      "mm",
      "en"
    ).result!.distance
  ).toBeCloseTo(150.001, 10)
})
test("distinguishes incomplete from invalid entries", () => {
  expect(calculate(example(true), "length", "mm", "en").errors).toEqual({})
  for (const value of ["0", "-1", "x", "1e90", "1,000,000"])
    expect(
      calculate({ ...input, b: mm(value) }, "length", "mm", "en").errors.b
    ).toBe("positive")
})
test("changes the known dimension and clears obsolete output", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const status = screen.getByRole("status")
  expect(status.textContent).toContain("1277.4971 mm")
  const pulley = screen.getByLabelText("Pitch diameter A (mm)")
  fireEvent.change(pulley, { target: { value: "220" } })
  expect(status.textContent).toContain("Wrap angle A")
  fireEvent.change(pulley, { target: { value: "100" } })
  click("in")
  click(m.distance)
  click("mm")
  const length = screen.getByLabelText("Belt length (mm)")
  fireEvent.change(length, { target: { value: "700" } })
  expect(screen.getByRole("alert").textContent?.trim()).toBe(m.short)
  expect(status.textContent).toBe("")
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(length, { target: { value: "0" } })
  expect(screen.getByRole("alert").textContent).toContain(m.positive)
  click(m.clear)
  expect(status.textContent).toBe(m.empty)
  click(m.example)
  expect(status.textContent).toContain(m.wrapA)
  click(m.length)
  expect(status.textContent).toContain("1277.4971 mm")
})
