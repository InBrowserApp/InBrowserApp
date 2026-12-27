import { afterEach, expect, test } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import {
  calculate,
  example,
  initialUnits,
  format,
  type Target,
  type Inputs,
} from "./core/roll"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const mm = (text: string) => ({ text, unit: "mm" as const })
const solve = (input: Partial<Inputs> = {}, target: Target = "length") =>
  calculate({ ...example, ...input }, target, initialUnits, "en")
test("sums 400 turns at their mean circumference and reverses both calculations", () => {
  const result = solve().result!
  const length = {
    text: String((400 * Math.PI * 80) / 1000),
    unit: "m" as const,
  }
  expect(result.length.toNumber()).toBeCloseTo(Number(length.text) * 1000, 8)
  expect(result.build.toNumber()).toBe(40)
  expect(solve({ length }, "outer").result!.outer.toNumber()).toBeCloseTo(
    120,
    10
  )
  expect(
    solve({ length }, "thickness").result!.thickness.toNumber()
  ).toBeCloseTo(0.1, 10)
})
test("preserves mixed measurements across unit changes and accepts localized input", () => {
  const input = {
    ...example,
    outer: { text: "５，０", unit: "in" as const },
    core: mm("25,4"),
    thickness: { text: "1", unit: "mil" as const },
  }
  const x = calculate(input, "length", initialUnits, "de")
  expect(x.display).toMatchObject({
    outer: "127",
    core: "25,4",
    thickness: "25,4",
  })
  expect(x.result!.length.div(25.4).toNumber()).toBeCloseTo(6000 * Math.PI, 9)
  expect(format(x.result!.length, "ft", "en")).toBe("1570.7963")
  expect(format(x.result!.length, "yd", "en")).toBe("523.59878")
})
test("allows an empty roll and solid roll but cannot infer thickness from no material", () => {
  expect(solve({ outer: mm("40") }).result!.length.isZero()).toBe(true)
  expect(solve({ outer: mm("40") }, "thickness").errors.outer).toBe("emptyRoll")
  expect(solve({ core: mm("0") }).result!.length.toNumber()).toBeCloseTo(
    36000 * Math.PI
  )
  expect(solve({ length: mm("0") }, "outer").result!.outer.toNumber()).toBe(40)
  expect(solve({ length: mm("0") }, "thickness").errors.length).toBe("positive")
  expect(solve({ outer: mm("1") }).errors.outer).toBe("smaller")
})
test("keeps a thin remaining layer and rejects invalid measurements", () => {
  const tiny = solve({ outer: mm("40.0000000001") }).result!
  expect(format(tiny.length, "m", "en")).toBe("6.2831853E-11")
  expect(
    format(solve({ outer: mm("1000000000") }).result!.length, "m", "en")
  ).toContain("E")
  for (const text of ["-2", "abc", "1e500", "1e-20", "1e16", "9".repeat(35)])
    expect(solve({ core: mm(text) }).errors.core).toBe("nonnegative")
  expect(solve({ outer: mm("") }).errors).toEqual({})
  expect(solve({ thickness: mm("0") }).errors.thickness).toBe("positive")
})
test("switches targets with the calculated value and removes obsolete results", () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const status = screen.getByRole("status")
  expect(status.textContent).toContain("100.53096 m")
  change("Unit · Core diameter (d)", "cm")
  expect(status.textContent).toContain("4 cm")
  change(m.solve, "outer")
  expect(status.textContent).toContain("120 mm")
  change(m.solve, "thickness")
  expect(status.textContent).toContain("100 µm")
  change("Roll diameter (D)", "20")
  expect(screen.getByRole("alert").textContent).toBe(m.smaller)
  expect(screen.queryByText(m.copy)).toBeNull()
  change(m.solve, "length")
  click(m.clear)
  expect(status.textContent).toContain("—")
  click(m.example)
  change("Core diameter (d)", "0")
  expect(status.querySelector("svg")).toBeTruthy()
  change("Roll diameter (D)", "0")
  expect(status.querySelector("svg")).toBeNull()
})

test("accepts a calculated exponent when switching targets in Swedish", () => {
  const input = { ...example, outer: mm("40,0000001") }
  const value = calculate(input, "length", initialUnits, "sv").result!.length
  const text = format(value, "m", "sv", 12)
  const after = calculate(
    { ...input, length: { text, unit: "m" } },
    "thickness",
    initialUnits,
    "sv"
  )
  expect(after.result!.thickness.toNumber()).toBeCloseTo(0.1, 10)
})

test("reuses exact calculated values beyond the editable range", () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change("Roll diameter (D)", "1000000000")
  change(m.solve, "thickness")
  expect(screen.getByRole("status").textContent).toContain("100 µm")
  change("Roll diameter (D)", "40")
  change(m.solve, "length")
  change(m.solve, "thickness")
  expect(screen.getAllByRole("alert")).toHaveLength(2)
  const length = mm("0.00000001")
  const outer = solve({ length }, "outer").result!.outer
  expect(solve({ outer }).result!.length.toNumber()).toBeCloseTo(1e-8, 18)
})
