import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import {
  convert,
  kinds,
  units,
  display,
  type Kind,
  type Unit,
  type Chart,
} from "./core/convert"
import m from "./messages/en.json"
afterEach(cleanup)

function values(
  text: string,
  kind: Kind,
  unit: Unit,
  chart: Chart = "weight",
  lang = "en"
) {
  const equivalent = convert(text, kind, unit, chart, lang)
  return (
    equivalent &&
    kinds.map((type) =>
      units(type).map((key) => display(equivalent(type, key), key, lang))
    )
  )
}
test("preserves large weights and rounds decimal ties without binary conversion", () => {
  expect(values("9007199254740993.005", "fresh", "grams")?.[0]?.[0]).toBe(
    "9007199254740993.01"
  )
  expect(values("0.001005", "instant", "grams")?.[2]?.[0]).toBe("0.00101")
})
test("converts in either direction without rounding intermediate weights", () => {
  const rows = values("21", "fresh", "grams")
  expect(rows).toEqual([
    ["21", "0.741"],
    ["10.5", "0.37", "3 3/8", "1 1/2"],
    ["7", "0.247", "2 1/4", "1"],
  ])
  expect(values("2¼", "instant", "tsp")).toEqual(rows)
  expect(values("1 1/2", "active", "packets")).toEqual(rows)
  expect(values("10,5", "active", "grams", "weight", "de")?.[0]?.[0]).toBe("21")
  expect(values("0.0007", "instant", "grams")?.[0]?.[0]).toBe("0.0021")
})
test("uses the specified two-ounce cake and equal weights of the dry types", () => {
  const rows = values("2", "fresh", "ounces", "brand")
  expect(rows).toEqual([
    ["56.7", "2"],
    ["21", "0.741", "6 3/4", "3"],
    ["21", "0.741", "6 3/4", "3"],
  ])
  expect(values("3", "active", "packets", "brand")).toEqual(rows)
  expect(values("½", "instant", "packets", "brand")?.[1]?.[2]).toBe("1 1/8")
})
test("rejects nonpositive, ambiguous and malformed quantities", () => {
  for (const text of [
    "",
    "0",
    "-2",
    "1/0",
    "1,000",
    "7g",
    "2/",
    "4".repeat(31),
  ])
    expect(values(text, "fresh", "grams")).toBeUndefined()
})
test("switches charts and removes stale results on incompatible units, invalid input or clear", () => {
  const { container } = render(<Client lang="en" messages={m} />)
  const select = (label: string, value: string) =>
    fireEvent.change(screen.getByRole("combobox", { name: label }), {
      target: { value },
    })
  const input = screen.getByRole("textbox")
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  const button = (name: string) => screen.getByRole("button", { name })
  const result = () =>
    Array.from(container.querySelectorAll("dd"), (el) => el.textContent)
  expect(result()[2]).toBe("10.5")
  select(m.type, "instant")
  select(m.unit, "packets")
  change("1/2")
  expect(result().at(-2)).toBe("1 1/8")
  select(m.rule, "brand")
  expect(result()[2]).toBe("3.5")
  select(m.type, "fresh")
  expect(input).toHaveProperty("value", "")
  expect(button(m.copy)).toHaveProperty("disabled", true)
  change("-1")
  expect(screen.getByRole("status").textContent).toBe(m.invalid)
  expect(result().every((value) => value === "–")).toBe(true)
  fireEvent.click(button(m.clear))
  expect(screen.getByRole("status").textContent).toBe(m.hint)
  fireEvent.click(button(m.example))
  expect(result()[2]).toBe("10.5")
})
