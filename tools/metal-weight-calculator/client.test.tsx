import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { calculate, type Units, type Values, type Shape } from "./core/metal"
import m from "./messages/en.json"
afterEach(cleanup)
const selected: Units = {
  width: "mm",
  height: "mm",
  diameter: "mm",
  thickness: "mm",
  wall: "mm",
  length: "m",
}
const base: Values = {
  width: "100",
  height: "50",
  diameter: "50",
  thickness: "3",
  wall: "2",
  length: "2",
  density: "7850",
  count: "4",
}
function run(
  shape: Shape,
  patch: Partial<Values> = {},
  units: Partial<Units> = {},
  lang = "en"
) {
  return calculate(
    shape,
    { ...base, ...patch },
    { ...selected, ...units },
    lang
  )
}
test("converts mixed units and reports mass per piece, length and batch", () => {
  const r = run("plate", { width: "1000" }).result!
  expect(r.each[0]!.toString()).toBe("47.1")
  expect(r.total[0]!.toString()).toBe("188.4")
  expect(r.linear[0]!.toString()).toBe("23.55")
  expect(r.linear[1]!.toNumber()).toBeCloseTo((23.55 * 0.3048) / 0.45359237, 10)
  const inch = run(
    "bar",
    { diameter: "1,5", length: "1" },
    { diameter: "in", length: "ft" },
    "de"
  ).result!
  expect(inch.each[1]!.toNumber()).toBeCloseTo(
    (Math.PI * (0.75 * 0.0254) ** 2 * 0.3048 * 7850) / 0.45359237,
    10
  )
})
test("subtracts the interior and rejects zero or negative bores", () => {
  expect(run("box").result!.linear[0]!.toString()).toBe("4.5844")
  expect(run("tube").result!.linear[0]!.toNumber()).toBeCloseTo(
    Math.PI * (25 ** 2 - 23 ** 2) * 0.000001 * 7850,
    12
  )
  expect(run("tube", { wall: "2.5" }, { wall: "cm" }).errors.wall).toBe(
    "tooThick"
  )
  expect(run("box", { wall: "26" }).result).toBeNull()
  expect(run("box", { width: "3" }).result).toBeNull()
  expect(
    run("tube", { wall: "0.000000000000000000001" }).result!.each[0]!.gt(0)
  ).toBe(true)
})
test("ignores hidden dimensions and validates active fields", () => {
  expect(run("bar", { wall: "-5" }).result).toBeTruthy()
  for (const count of ["1.1", "0", "1000001"])
    expect(run("plate", { count }).errors.count).toBe("integer")
  for (const length of ["x", "-2", "1e2", "1".repeat(25)])
    expect(run("plate", { length }).errors.length).toBe("invalid")
  expect(run("tube", { diameter: "" })).toEqual({ errors: {}, result: null })
})
test("switches profile, units and density and clears stale estimates", () => {
  render(<Calculator lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("combobox", { name }), {
      target: { value },
    })
  expect(screen.getByText("188.4 kg")).toBeTruthy()
  change(m.shape, "box")
  change(m.shape, "bar")
  change(m.shape, "tube")
  change(m.wall + " — " + m.unit, "in")
  expect(screen.getByRole("alert").textContent).toBe(m.tooThick)
  change(m.material, "custom")
  fireEvent.change(screen.getByLabelText(m.density), {
    target: { value: "8000" },
  })
  change(m.wall + " — " + m.unit, "mm")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getAllByRole("definition")).toHaveLength(3)
  fireEvent.change(screen.getByLabelText(m.density), {
    target: { value: "0.00000000001" },
  })
  expect(screen.getAllByText(/E-/).length).toBeGreaterThan(0)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.missing)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("188.4 kg")).toBeTruthy()
})
test("keeps Clear available for invalid quantity or custom density alone", () => {
  render(<Calculator lang="he" messages={m} />)
  const clear = () => fireEvent.click(screen.getByText(m.clear))
  clear()
  fireEvent.change(screen.getByLabelText(m.count), { target: { value: "0" } })
  expect(screen.getByRole("alert").textContent).toBe(m.integer)
  clear()
  fireEvent.change(screen.getByLabelText(m.material), {
    target: { value: "custom" },
  })
  fireEvent.change(screen.getByLabelText(m.density), {
    target: { value: "-9" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  clear()
  expect(screen.getByText(m.example)).toBeTruthy()
})
