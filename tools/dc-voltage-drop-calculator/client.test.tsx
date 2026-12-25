import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate, type Values } from "./core/drop"
import m from "./messages/en.json"

afterEach(cleanup)
const example: Values = {
  voltage: "12",
  current: "5",
  length: "10",
  size: "2.5",
  lengthUnit: "m",
  sizeUnit: "mm²",
  gauge: "14",
  material: "copper",
}
const run = (patch: Partial<Values> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)

test("counts the supply and return once and calculates loss before rounding", () => {
  expect(run().result).toEqual({
    drop: "0.6896 V (5.74667 %)",
    load: "11.3104 V",
    loss: "3.448 W",
    resistance: "0.13792 Ω",
    area: "2.5 mm²",
  })
  expect(run({ current: "-0" }).result).toEqual(run({ current: "0" }).result)
  expect(run({ current: "0" }).result).toMatchObject({
    load: "12 V",
    loss: "0 W",
    drop: "0 V (0 %)",
  })
})
test("uses nominal AWG area, aluminum resistivity and exact feet", () => {
  const cable = {
    sizeUnit: "AWG",
    lengthUnit: "ft",
    current: "2",
    material: "aluminum",
  } as const
  expect(run({ ...cable, gauge: "12" }).result).toMatchObject({
    area: "3.30877 mm²",
    resistance: "0.0520655 Ω",
    drop: "0.104131 V (0.867759 %)",
  })
  expect(run({ ...cable, gauge: "4/0" }).result?.area).toBe("107.219 mm²")
  expect(run({ ...cable, gauge: "40", current: "0" }).result?.area).toBe(
    "0.00501036 mm²"
  )
})
test("distinguishes missing, invalid, localized and very small values", () => {
  expect(run({ size: " " })).toEqual({ invalid: [] })
  expect(
    run({ size: "0", length: "-1", current: "bad", voltage: "1e3" }).invalid
  ).toEqual(["voltage", "current", "length", "size"])
  expect(run({ size: "2,5" }, "de").result?.load).toBe("11,3104 V")
  expect(run({ current: "0.000001" }).result?.drop).toContain("1.3792E-7 V")
})
test("hides infeasible loads at and beyond the supply voltage", () => {
  for (const voltage of ["0.6896", "0.68"])
    expect(run({ voltage })).toEqual({ invalid: [], excess: true })
  expect(run({ voltage: "0.68960001" }).result).toMatchObject({
    drop: "0.6896 V (< 100 %)",
    load: "1E-8 V",
  })
  expect(run({ voltage: "0.68961" }).result?.load).toBe("0.00001 V")
})
test("edits the circuit, recovers from errors and restores the example", () => {
  render(<Client messages={m} lang="en" />)
  expect(screen.queryByText(m.area)).toBeNull()
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.current, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalidCurrent)
  change(m.current, "500")
  expect(screen.getByRole("alert").textContent).toBe(m.excess)
  change(m.current, "2")
  change(m.lengthUnit, "ft")
  change(m.sizeUnit, "AWG")
  expect(screen.getByText(m.area)).toBeTruthy()
  change(m.size, "12")
  fireEvent.click(screen.getByLabelText(m.aluminum))
  expect(screen.getByText("0.104131 V (0.867759 %)")).toBeTruthy()
  change(m.sizeUnit, "mm²")
  expect((screen.getByLabelText(m.size) as HTMLInputElement).value).toBe("2.5")
  change(m.length, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.voltage))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("11.3104 V")).toBeTruthy()
})
