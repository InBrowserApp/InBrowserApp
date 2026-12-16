import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, fields } from "./core/ohm"
import Calculator from "./client"
import m from "./messages/en.json"

const standard = { V: "V", I: "A", R: "Ω", P: "W" }
const empty = { V: "", I: "", R: "", P: "" }
afterEach(cleanup)
test("recovers the same resistor from every pair of quantities", () => {
  const data = { V: "20", I: "0.2", R: "100", P: "4" }
  for (const [i, a] of fields.entries()) {
    for (const b of fields.slice(i + 1)) {
      const { rows } = calculate(
        { ...empty, [a]: data[a], [b]: data[b] },
        standard,
        "en"
      )
      expect(rows?.map((r) => r.value)).toEqual([
        "20 V",
        "0.2 A",
        "100 Ω",
        "4 W",
      ])
      expect(rows?.filter((r) => r.formula)).toHaveLength(2)
    }
  }
})

test("converts prefixes and preserves small nonzero results", () => {
  const input = { ...empty, V: "1,5", R: "3" }
  expect(
    calculate({ ...empty, R: "0.25", P: "4" }, standard, "ru").rows?.[0]?.value
  ).toBe("1 V")
  const units = { V: "mV", I: "µA", R: "MΩ", P: "W" }
  expect(calculate(input, units, "de").rows?.map((r) => r.value)).toEqual([
    "1,5 mV",
    "0,0005 µA",
    "3 MΩ",
    "7,5E-13 W",
  ])
  expect(
    calculate({ ...empty, R: "2", P: "1" }, standard, "en").rows?.[0]?.value
  ).toBe("1.414213562 V")
  for (const v of ["0", "-1", "1,000", "1e100", "1".repeat(21)]) {
    expect(calculate({ ...empty, V: v }, standard, "en").invalid).toEqual(["V"])
  }
})

test("updates result units and clears stale results until a valid pair remains", () => {
  render(<Calculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  expect(screen.getByText("12 mA")).toBeTruthy()
  expect(screen.getByText("144 mW")).toBeTruthy()
  fireEvent.change(
    screen.getByRole("combobox", { name: "Current (I) — Unit" }),
    { target: { value: "A" } }
  )
  expect(screen.getByText("0.012 A")).toBeTruthy()
  const edit = (value: string) =>
    fireEvent.change(screen.getByLabelText("Power (P)"), { target: { value } })
  edit("1")
  expect(screen.getByRole("alert").textContent).toBe(m.excess)
  expect(screen.queryByText("144 mW")).toBeNull()
  edit("0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(button(m.clear))
  expect(screen.getAllByRole("combobox")[1]).toHaveProperty("value", "A")
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.example))
  expect(screen.getByText("12 mA")).toBeTruthy()
})

test("distinguishes decimal points from ambiguous local thousands groups", () => {
  const read = (R: string, lang = "de") =>
    calculate({ ...empty, V: "12", R }, standard, lang)
  expect(read("1000").rows?.[1]?.value).toBe("0,012 A")
  expect(read("1.000").invalid).toEqual(["R"])
  expect(read("1,000").rows?.[1]?.value).toBe("12 A")
  expect(read("1.000", "en").rows?.[1]?.value).toBe("12 A")
  expect(read("0.012").rows?.[1]?.value).toBe("1000 A")
})
