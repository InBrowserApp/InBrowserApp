import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate, format } from "./core/extraction"
import m from "./messages/en.json"
afterEach(cleanup)
const input = { dose: "20", mass: "300", tds: "1,3 %", target: "20" }
test("distinguishes collected weight from dose in both directions", () => {
  const filter = calculate(input, "yield", "fr").result!
  expect(filter.solids.toString()).toBe("3.9")
  expect(filter.answer.toString()).toBe("19.5")
  const target = calculate(input, "targetTds", "fr").result!
  expect(target.solids.toString()).toBe("4")
  expect(format(target.answer, "fr")).toBe("1,33")
  const small = calculate(
    { ...input, tds: "０．００１％" },
    "yield",
    "ja"
  ).result!
  expect(format(small.solids, "en")).toBe("0.003")
  expect(
    calculate({ ...input, tds: "0" }, "yield", "en").result!.answer.toString()
  ).toBe("0")
})
test("rejects impossible or invalid inputs", () => {
  expect(
    calculate(
      { ...input, target: "101", mass: "abc", dose: "0" },
      "targetTds",
      "en"
    ).errors
  ).toEqual({
    dose: "weightError",
    mass: "weightError",
    target: "percentError",
  })
  expect(calculate({ ...input, tds: "10" }, "yield", "en").impossible).toBe(
    true
  )
  expect(calculate({ ...input, mass: "3" }, "targetTds", "en").impossible).toBe(
    true
  )
})
test("switches modes without overwriting readings, clears stale output and loads examples", async () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("20%")).toBeTruthy()
  expect(screen.getByText("3.6 g")).toBeTruthy()
  change(m.tds, "9%")
  change(m.solve, "targetTds")
  expect(screen.getByText("10%")).toBeTruthy()
  change(m.target, "21")
  expect(screen.getByText("10.5%")).toBeTruthy()
  change(m.solve, "yield")
  expect(screen.getByText("18%")).toBeTruthy()
  change(m.mass, "300")
  expect(screen.getByText(m.impossible)).toBeTruthy()
  expect(screen.queryByText("18%")).toBeNull()
  change(m.mass, "0")
  expect(screen.getByText(m.weightError)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.filter))
  await Promise.resolve()
  expect(document.activeElement).toBe(screen.getByLabelText(m.dose))
  expect(screen.getByText("19.5%")).toBeTruthy()
})
test("accepts Arabic digits", () => {
  render(<Client lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.tds), { target: { value: "١٠٪" } })
  expect(
    screen.getByText(
      new Intl.NumberFormat("ar", { style: "percent" }).format(0.2)
    )
  ).toBeTruthy()
})
test("reads localized percent signs and bidirectional marks", () => {
  for (const lang of ["ar", "tr", "fr"]) {
    const tds = new Intl.NumberFormat(lang, {
      style: "percent",
      maximumFractionDigits: 2,
    }).format(0.013)
    expect(
      calculate({ ...input, tds }, "yield", lang).result!.answer.toString()
    ).toBe("19.5")
  }
  const trace = calculate(
    { ...input, tds: "0.00000001" },
    "yield",
    "en"
  ).result!
  expect(format(trace.answer, "en")).toBe("1.5E-7")
})
test("loads filter weights and both readings in target mode", () => {
  render(<Client lang="en" messages={m} />)
  const solve = screen.getByLabelText(m.solve)
  fireEvent.change(solve, { target: { value: "targetTds" } })
  fireEvent.click(screen.getByText(m.filter))
  expect(screen.getByText("1.33%")).toBeTruthy()
  expect(screen.getByText("4 g")).toBeTruthy()
  fireEvent.change(solve, { target: { value: "yield" } })
  expect(screen.getByText("19.5%")).toBeTruthy()
  expect(screen.getByText("3.9 g")).toBeTruthy()
})
