import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, defaults, type Field, type Values } from "./core/spring"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(
  target: Field,
  values: Partial<Values> = {},
  units: Partial<Values> = {},
  lang = "en"
) {
  return calculate(
    target,
    { force: "30", rate: "2", distance: "15", ...values },
    { ...defaults, ...units },
    lang
  )
}
test("solves all three ways with the same stored energy", () => {
  for (const [target, result] of [
    ["force", "30"],
    ["rate", "2"],
    ["distance", "15"],
  ] as const) {
    expect(solve(target)).toMatchObject({
      result,
      energy: "0.225 J",
      errors: {},
    })
  }
  expect(solve("rate", {}, { rate: "N/m" }).result).toBe("2000")
})
test("converts customary spring rates and force units", () => {
  expect(
    solve(
      "force",
      { rate: "10", distance: "2" },
      { rate: "lbf/in", distance: "in", force: "lbf" }
    )
  ).toMatchObject({ result: "20", energy: "2.259696581 J" })
  expect(
    solve(
      "distance",
      { force: "1", rate: "9.80665" },
      { force: "kgf", distance: "cm" }
    ).result
  ).toBe("0.1")
})
test("accepts zero load or deflection for a known rate", () => {
  expect(solve("force", { distance: "-0" })).toMatchObject({
    result: "0",
    energy: "0 J",
  })
  expect(solve("distance", { force: "0" }).result).toBe("0")
  expect(solve("rate", { distance: "0", force: "0" }).errors).toEqual({
    force: "zero",
    distance: "zero",
  })
  expect(solve("rate", { force: "0" }).errors).toEqual({ force: "zero" })
})
test("rejects invalid measurements and waits for empty fields", () => {
  expect(solve("distance", { rate: "0", force: "-3" }).errors).toEqual({
    rate: "positive",
    force: "nonnegative",
  })
  for (const rate of ["1,000", "x", "1".repeat(21)])
    expect(solve("force", { rate }).errors.rate).toBe("positive")
  expect(solve("force", { distance: " " })).toEqual({ errors: {} })
})
test("handles localized decimals and extreme exponents", () => {
  expect(solve("force", { rate: "２，５" }, {}, "de").result).toBe("37,5")
  expect(solve("force", { distance: "1e−9" }).result).toBe("2e-9")
  expect(solve("force", { distance: "1e300", rate: "1e200" }).result).toBe(
    "1e500"
  )
})
function edit(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("carries the last result, reports errors and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  edit(m.distance, "20")
  edit(m.solve, "rate")
  expect(screen.getByLabelText<HTMLInputElement>(m.force).value).toBe("40")
  edit("Unit for Spring constant", "N/m")
  screen.getByText("2000")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("2000 N/m")
  edit(m.distance, "0")
  screen.getByRole("alert")
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  edit(m.solve, "distance")
  screen.getByText(m.prompt)
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("15")
  screen.getByText("0.225 J")
})
test("isolates quantities when copying RTL results", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="ar" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206630 N\u2069")
  )
})

test("keeps the unrounded solution when switching targets", () => {
  render(<Client lang="en" messages={m} />)
  edit(m.solve, "distance")
  expect(screen.queryByText(m.hint)).toBeNull()
  edit(m.force, "1")
  edit(m.rate, "3")
  screen.getByText("0.3333333333")
  edit(m.solve, "force")
  screen.getByText("1")
  edit(m.rate, "1e200")
  edit(m.distance, "1e300")
  screen.getByText("1e500")
  edit(m.solve, "distance")
  screen.getByText("1e300")
})
test("keeps the prior stiffness when zero deflection cannot determine it", () => {
  render(<Client lang="en" messages={m} />)
  edit(m.rate, "8")
  edit(m.distance, "0")
  edit(m.solve, "rate")
  screen.getByRole("alert")
  expect(
    screen.getByLabelText<HTMLSelectElement>("Unit for Spring constant")
      .disabled
  ).toBe(true)
  edit(m.solve, "force")
  expect(screen.getByLabelText<HTMLInputElement>(m.rate).value).toBe("8")
  screen.getByText("0 J")
})
test("does not revive hidden example values on incomplete measurements", () => {
  render(<Client lang="en" messages={m} />)
  edit("Unit for Deflection", "cm")
  screen.getByText("300")
  edit(m.distance, "")
  edit(m.solve, "rate")
  expect(screen.getByLabelText<HTMLInputElement>(m.force).value).toBe("")
})
