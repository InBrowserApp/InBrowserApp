import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { calculate, fields, siUnits } from "./core/gas"
import m from "./messages/en.json"
afterEach(cleanup)
const standard = {
  pressure: "100",
  volume: "22.71095464148557506",
  amount: "1",
  temperature: "0",
}
const chosen = {
  pressure: "kPa",
  volume: "L",
  amount: "mol",
  temperature: "°C",
}
test("matches NIST's ideal gas molar volume at 273.15 K and 100 kPa in all directions", () => {
  for (const target of fields) {
    expect(calculate(target, standard, chosen, "en")).toMatchObject({
      result: target === "volume" ? "22.71095464" : standard[target],
      si: ["100000 Pa", "0.02271095464 m³", "1 mol", "273.15 K"],
    })
  }
  for (const [unit, p] of [
    ["atm", "1"],
    ["Torr", "760"],
  ] as const) {
    expect(
      calculate(
        "volume",
        { ...standard, pressure: p, temperature: "32" },
        { ...chosen, pressure: unit, temperature: "°F" },
        "en"
      ).result
    ).toBe("22.41396955")
  }
})
test("validates absolute quantities and avoids reporting rounded absolute zero", () => {
  for (const [temperature, unit] of [
    ["−459.67", "°F"],
    ["-273.15", "°C"],
    ["0", "K"],
    ["-4", "K"],
  ] as const)
    expect(
      calculate(
        "volume",
        { ...standard, temperature },
        { ...chosen, temperature: unit },
        "en"
      ).error
    ).toBe("cold")
  expect(
    calculate(
      "temperature",
      { ...standard, volume: "0.00000000001" },
      chosen,
      "en"
    ).result
  ).toBe("> -273.15")
  for (const pressure of [
    "1.000",
    "1e2",
    "123456789012345678901",
    "0",
    "-3",
    "x",
  ])
    expect(
      calculate("volume", { ...standard, pressure }, chosen, "de").invalid
    ).toEqual(["pressure"])
  expect(
    calculate(
      "volume",
      { ...standard, pressure: "1.5", temperature: "−20,2" },
      chosen,
      "de"
    ).result
  ).toContain(",")
  expect(
    calculate(
      "volume",
      { ...standard, temperature: "-274", amount: "0" },
      chosen,
      "en"
    ).error
  ).toBe("invalid")
  expect(
    calculate("volume", { ...standard, amount: "0.00000001" }, chosen, "en")
      .result
  ).toBe("2.271095464E-7")
  expect(
    calculate(
      "pressure",
      { ...standard, volume: "0.00000000001", temperature: "300" },
      siUnits,
      "en"
    ).result
  ).toContain("E14")
})
test("preserves input units independently from result units, clears and restores an example", () => {
  render(<Calculator lang="en" messages={m} />)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  screen.getByText("22.71095464")
  edit("Unit for Volume", "mL")
  screen.getByText("22710.95464")
  edit(m.solve, "pressure")
  expect(
    (screen.getByLabelText("Unit for Volume") as HTMLSelectElement).value
  ).toBe("L")
  edit(m.volume, "\u202e24")
  expect((screen.getByLabelText(m.volume) as HTMLInputElement).value).toBe("24")
  edit(m.temperature, "-290")
  expect(screen.getByRole("alert").textContent).toBe(m.cold)
  edit(m.amount, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid + " " + m.cold)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.volume))
  screen.getByText(m.empty)
  click(m.example)
  for (const k of fields) edit(m.unit.replace("{field}", m[k]), siUnits[k])
  edit(m.temperature, "300")
  expect(screen.queryByText(m.si)).toBeNull()
})

test("keeps zero Fahrenheit exact without erasing small temperature differences", () => {
  const solve = (pressure: string) =>
    calculate(
      "temperature",
      { pressure, volume: "8.31446261815324", amount: "9", temperature: "" },
      { ...siUnits, temperature: "°F" },
      "en"
    ).result
  expect(solve("2298.35")).toBe("0")
  expect(solve("2298.3500000000001")).toBe("2E-14")
})
