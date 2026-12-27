import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Client from "./client"
import { calculate, type Inputs } from "./core/force"
import m from "./messages/en.json"
afterEach(cleanup)
const imperial: Inputs = {
  bore: { value: "4", unit: "in" },
  rod: { value: "50,8", unit: "mm" },
  pressure: { value: "2000", unit: "psi" },
}
test("computes push and pull from mixed dimensions and psi", () => {
  const { result: r } = calculate(imperial, "de")
  expect(r!.push.area.toNumber()).toBeCloseTo(4 * Math.PI, 10)
  expect(r!.pull.lbf.toNumber()).toBeCloseTo(6000 * Math.PI, 8)
  expect(r!.ratio).toBe(0.5)
  expect(
    calculate({ ...imperial, rod: { value: "101,6", unit: "mm" } }, "de").errors
      .rod
  ).toBe("order")
})
test("keeps a small annulus distinct, rejects ambiguous or excessive input", () => {
  const r = calculate(
    { ...imperial, bore: { value: "50,800000000001", unit: "mm" } },
    "de"
  ).result!
  expect(r.pull.kn.gt(0)).toBe(true)
  for (const value of ["0", "-2", "abc", "1,000", "1e2", "10000000000000000"]) {
    expect(
      calculate({ ...imperial, bore: { value, unit: "mm" } }, "en").errors.bore
    ).toBe("positive")
  }
})
test("recalculates area and force, hides stale results and restores the example", async () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("78.54 kN")).toBeTruthy()
  expect(screen.getByText("58.9 kN")).toBeTruthy()
  expect(screen.getByText("13,242.34 lbf")).toBeTruthy()
  change(m.unit.replace("{field}", m.pressure), "MPa")
  change(m.pressure, "１０")
  expect(screen.getByText("78.54 kN")).toBeTruthy()
  change(m.pressure, "0")
  expect(screen.getAllByText("0 kN")).toHaveLength(2)
  change(m.pressure, "-1")
  expect(screen.getByText(m.nonnegative)).toBeTruthy()
  change(m.pressure, "0.000001")
  expect(screen.getByRole("status").textContent).toContain("E-")
  change(m.rod, "100")
  expect(screen.getByText(m.order)).toBeTruthy()
  expect(screen.queryByText(m.pull)).toBeNull()
  change(m.bore, "0")
  expect(screen.getByText(m.positive)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  await Promise.resolve()
  expect(document.activeElement).toBe(screen.getByLabelText(m.bore))
  expect(screen.getByText("17,656.45 lbf")).toBeTruthy()
})
test("shows both directions in RTL locales", () => {
  render(<Client lang="he" messages={m} />)
  expect(screen.getByText(m.push)).toBeTruthy()
  expect(screen.getByText(m.pull)).toBeTruthy()
})

test("keeps small forces distinct and reads Arabic digits with a keyboard decimal point", () => {
  render(<Client lang="en" messages={m} />)
  for (const [label, value] of [
    [m.bore, "14"],
    [m.rod, "8"],
    [m.pressure, "1.5"],
  ] as const)
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("0.02309 kN")).toBeTruthy()
  expect(screen.getByText("0.01555 kN")).toBeTruthy()
  const r = calculate({ ...imperial, rod: { value: "٥٠.٨", unit: "mm" } }, "ar")
  expect(r.result!.ratio).toBe(0.5)
})
