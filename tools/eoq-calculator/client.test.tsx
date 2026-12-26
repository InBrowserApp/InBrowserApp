import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, type Inputs } from "./core/eoq"
import m from "./messages/en.json"
const run = (changes: Partial<Inputs>, lang = "en") =>
  calculate({ ...example, ...changes }, lang)
test("balances annual costs at the best whole-pack order", () => {
  const r = run({}).result!
  expect(r.ideal.toNumber()).toBeCloseTo(632.455532, 6)
  expect(r.quantity.toNumber()).toBe(600)
  expect(r.packs.toNumber()).toBe(6)
  expect(r.average.toNumber()).toBe(300)
  expect(r.orders.toNumber()).toBe(20)
  expect(r.orderCost.toNumber()).toBe(1000)
  expect(r.holdCost.toNumber()).toBe(900)
  expect(r.total.toNumber()).toBe(1900)
})
test("compares costs instead of rounding the theoretical quantity", () => {
  const r = run({
    demand: "100",
    ordering: "1.05",
    holding: "1",
    pack: "10",
  }).result!
  expect(r.ideal.toNumber()).toBeLessThan(15)
  expect(r.quantity.toNumber()).toBe(20)
  expect(run({ pack: "" }).result?.quantity.toNumber()).toBe(632)
  expect(run({ pack: "1000" }).result?.quantity.toNumber()).toBe(1000)
})
test("selects the smaller pack count only at a tie or below it", () => {
  const boundary = { demand: "100", ordering: "1", holding: "1", pack: "10" }
  expect(run(boundary).result?.quantity.toNumber()).toBe(10)
  expect(
    run({ ...boundary, ordering: "1.00000000001" }).result?.quantity.toNumber()
  ).toBe(20)
  expect(
    run(
      { ...boundary, ordering: "0,99999999" },
      "de"
    ).result?.quantity.toNumber()
  ).toBe(10)
})
test("accepts local grouping from examples and rejects misplaced separators", () => {
  for (const [lang, demand] of [
    ["en", "12,000"],
    ["de", "12.000"],
    ["fr", "12\u202f000"],
  ] as const) {
    expect(run({ demand }, lang).result?.quantity.toNumber()).toBe(600)
  }
  expect(run({ demand: "1,20,00" }).invalid.demand).toBe(true)
})
test("distinguishes empty and invalid values and reads local digits", () => {
  for (const key of ["demand", "ordering", "holding"])
    expect(run({ [key]: "" }).result).toBeUndefined()
  for (const pack of [
    "0",
    "2.5",
    "-1",
    "oops",
    "1e2",
    "1".repeat(13),
    "1".repeat(21),
  ])
    expect(run({ pack }).invalid.pack).toBe(true)
  expect(
    run({ pack: "１００", holding: "３．０" }, "ja").result?.quantity.toNumber()
  ).toBe(600)
  expect(run({ pack: "๑๐๐" }, "th").result?.quantity.toNumber()).toBe(600)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("copies the breakdown and hides pack counts for loose units", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("1,900.00"))
  const pack = screen.getByLabelText(m.pack)
  fireEvent.change(pack, { target: { value: "" } })
  expect(screen.queryByText(m.packs)).toBeNull()
  expect(screen.getByText("632")).toBeTruthy()
  fireEvent.change(pack, { target: { value: "0" } })
  expect(screen.getByRole("alert").textContent).toBe(m.whole)
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText("600")).toBeTruthy()
})
