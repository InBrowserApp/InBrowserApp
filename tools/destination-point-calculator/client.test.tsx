import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, meters, type Values } from "./destination"
import m from "./messages/en.json"

const base: Values = {
  from: "0,0",
  bearing: "90",
  distance: "111319.49",
  unit: "m",
}
function project(input: Partial<Values> = {}) {
  return calculate({ ...base, ...input }, "en").result
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("follows WGS 84 along the equator and wraps longitude at the date line", () => {
  expect(project()?.pair).toBe("0, 1")
  for (const unit of Object.keys(meters) as Values["unit"][])
    expect(
      project({ from: "0,179.9", distance: String(50000 / meters[unit]), unit })
        ?.pair
    ).toBe("0, -179.6508424")
})
test("handles poles, full-turn bearings and no displacement", () => {
  expect(project({ from: "90,0", distance: "1000" })).toMatchObject({
    pair: "89.991047, 90",
    arrival: 180,
  })
  expect(project({ bearing: "360" })).toEqual(project({ bearing: "0" }))
  expect(project({ from: "-90,90", distance: "0" })).toMatchObject({
    pair: "-90, 90",
    arrival: null,
  })
  expect(project({ from: "0,0.0000001", distance: "0" })?.pair).toBe(
    "0, 0.0000001"
  )
})
test("validates signed coordinates and decimal quantities before projecting", () => {
  expect(project({ from: "-1,5;2", distance: "0,0" })?.pair).toBe("-1.5, 2")
  for (const bearing of ["-1", "361", "x", "1e2", ""])
    expect(project({ bearing })).toBeUndefined()
  for (const distance of ["-1", "40076001", "Infinity", ""])
    expect(project({ distance })).toBeUndefined()
  expect(project({ from: "1,-181" })).toBeUndefined()
})
function fill(index: number, value: string) {
  fireEvent.change(screen.getAllByRole("textbox")[index]!, {
    target: { value },
  })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("copies a reusable coordinate pair and starts the next leg with a blank direction", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} lang="en" />)
  screen.getByText("66.295°")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith("51.9707083, 1.5208061")
  click(m.next)
  screen.getByDisplayValue("51.9707083, 1.5208061")
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[1])
  screen.getByText(m.empty)
  fill(1, "360")
  expect(screen.getAllByText("0°", { selector: "bdi" })).toHaveLength(2)
})
test("clears stale results, recovers from errors, and accepts localized digits", () => {
  render(<Client messages={m} lang="ar" />)
  fill(0, "91,0")
  fill(1, "-5")
  fill(2, "40077")
  expect(screen.getAllByRole("alert")).toHaveLength(3)
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.clear)
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.example)
  fill(0, "٠، ٠")
  fill(1, "٩٠")
  fill(2, "١١١٣١٩٫٤٩")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "m" } })
  screen.getByText("0, 1")
  fill(2, "0")
  expect(screen.queryByText(m.arrival)).toBeNull()
})

test("rejects ambiguous grouping while preserving local decimals", () => {
  for (const [lang, grouped, decimal] of [
    ["en", "1,000", "1.000"],
    ["de", "1.000", "1,000"],
  ] as const) {
    expect(
      calculate({ ...base, distance: grouped, bearing: grouped }, lang).errors
    ).toMatchObject({ distance: "grouped", bearing: "grouped" })
    expect(calculate({ ...base, distance: decimal }, lang).result).toEqual(
      project({ distance: "1" })
    )
  }
  render(<Client lang="en" messages={m} />)
  fill(2, "1,000")
  screen.getByText(m.grouped)
  expect(screen.queryByText(m.empty)).toBeNull()
  fill(2, "10⁵")
  screen.getByText(m.badDistance)
})
