import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example } from "./core/cost"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (patch: Partial<typeof example> = {}) =>
  calculate({ ...example, ...patch }, "en")
const cash = {
  energy: "",
  insurance: "",
  repairs: "",
  taxes: "",
  other: " ",
  interest: "",
}
test("counts depreciation and interest once and annual costs once per year", () => {
  expect(run().result).toEqual({
    total: "36,000.00",
    month: "600.00",
    year: "7,200.00",
    per: "0.48",
    costs: [
      ["depreciation", "15,000.00"],
      ["interest", "1,000.00"],
      ["energy", "7,500.00"],
      ["insurance", "6,000.00"],
      ["repairs", "3,000.00"],
      ["taxes", "1,500.00"],
      ["other", "2,000.00"],
    ],
  })
  expect(run({ ...cash, distance: "0" }).result).toMatchObject({
    total: "15,000.00",
    per: undefined,
  })
  expect(run({ ...cash, resale: "32000" }).result).toMatchObject({
    total: "-2,000.00",
    month: "-33.33",
  })
})
test("distinguishes free travel from an undefined rate at zero distance", () => {
  const free = { ...cash, price: "15000" }
  expect(run(free).result?.per).toBe("0.00")
  expect(run({ ...free, distance: "0" }).result?.per).toBeUndefined()
})
test("uses full precision for small rates and half-cent averages", () => {
  expect(
    run({ ...cash, price: "0.06", resale: "0", years: "1", distance: "1000" })
      .result
  ).toMatchObject({ month: "0.01", per: "0.00006" })
  expect(
    run({ ...cash, price: "0", resale: "0.01", years: "1" }).result?.month
  ).toBe("0.00")
  expect(
    calculate({ ...example, price: "30.000,25" }, "de").result?.total
  ).toBe("36.000,25")
})
test("validates money, time and distance and waits for required inputs", () => {
  expect(
    run({
      price: "",
      distance: "-1",
      years: "1.5",
      repairs: "1.001",
      insurance: "no",
      energy: "1e9",
      resale: "1".repeat(19),
    }).errors
  ).toEqual({
    distance: "distanceError",
    years: "yearsError",
    repairs: "amountError",
    insurance: "amountError",
    energy: "amountError",
    resale: "amountError",
  })
  expect(run({ years: "0" }).result).toBeUndefined()
  expect(run({ resale: " " }).errors).toEqual({})
  expect(run({ years: "" }).result).toBeUndefined()
})
test("updates units and copy, handles zero distance and restores the example", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const change = (k: string, v: string) =>
    fireEvent.change(screen.getByLabelText(k), { target: { value: v } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  change(m.unit, "mi")
  change(m.distance, "\u202e12000")
  expect(screen.getByText(m.perMile)).toBeTruthy()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("12000 mi"))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("0.60"))
  change(m.distance, "0")
  expect(screen.getByText(m.zero)).toBeTruthy()
  change(m.energy, "-5")
  expect(screen.getByRole("alert").textContent).toBe(m.amountError)
  expect(screen.queryByRole("status")).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.price))
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText(m.perKm)).toBeTruthy()
  expect(screen.getByRole("status").textContent).toBe("36,000.00")
})
