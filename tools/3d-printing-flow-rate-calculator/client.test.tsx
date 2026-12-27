import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { calculate } from "./core/flow"
import m from "./messages/en.json"

afterEach(cleanup)
const settings = { width: "0.45", height: "0.2", speed: "100", limit: "12" }

test("compares exact decimal flow with the limit before rounding", () => {
  const result = calculate(settings, "rectangle", "en")
  expect(result.area?.toString()).toBe("0.09")
  expect(result.flow?.toNumber()).toBe(9)
  expect(result.maximum?.toFixed(2)).toBe("133.33")
  expect(result.comparison).toBe("under")
  for (const [limit, status] of [
    ["9", "equal"],
    ["8.999999", "over"],
  ] as const) {
    expect(
      calculate({ ...settings, limit }, "rectangle", "en").comparison
    ).toBe(status)
  }
})
test("uses two semicircles for a rounded line and allows a circular section", () => {
  const r = calculate(
    { ...settings, width: "0,45", height: "0,2" },
    "rounded",
    "de"
  )
  expect(r.flow?.toNumber()).toBeCloseTo(5 + Math.PI, 12)
  expect(r.maximum?.toNumber()).toBeCloseTo(1200 / (5 + Math.PI), 12)
  expect(
    calculate({ ...settings, width: "0.2" }, "rounded", "en").area?.toNumber()
  ).toBeCloseTo(Math.PI * 0.01, 12)
  expect(
    calculate({ ...settings, width: "0.1" }, "rounded", "en").errors.width
  ).toBe("narrow")
})
test("accepts localized measurements and isolates invalid optional inputs", () => {
  const thai = calculate({ ...settings, width: "๐.๔๕" }, "rectangle", "th")
  expect(thai.flow?.toNumber()).toBe(9)
  const missing = calculate({ ...settings, height: "" }, "rectangle", "en")
  expect(missing.area).toBeUndefined()
  expect(missing.errors).toEqual({})
  for (const speed of [
    "-1",
    "0",
    "0.1234567",
    "1e4",
    "10001",
    "x".repeat(30),
  ]) {
    const r = calculate({ ...settings, speed }, "rectangle", "en")
    expect(r.errors.speed).toBe("invalid")
    expect(r.flow).toBeUndefined()
    expect(r.maximum?.toFixed(2)).toBe("133.33")
  }
  expect(
    calculate({ ...settings, limit: "" }, "rectangle", "en").flow?.toNumber()
  ).toBe(9)
})
test("updates both results, changes geometry, clears and loads an example", () => {
  render(<Calculator lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name, { exact: false }), {
      target: { value },
    })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getByText("9 mm³/s")).toBeTruthy()
  change(m.limit, "8")
  expect(screen.getByText(m.over)).toBeTruthy()
  click(m.rounded)
  expect(screen.getByText("8.141593 mm³/s")).toBeTruthy()
  change(m.width, "0.1")
  expect(screen.getByRole("alert").textContent).toBe(m.narrow)
  click(m.rectangle)
  change(m.speed, "0")
  expect(screen.getByRole("alert").textContent).toContain("10000")
  expect(screen.getByText("400 mm/s")).toBeTruthy()
  click(m.clear)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getAllByText("—")).toHaveLength(3)
  click(m.example)
  expect(screen.getByText(m.under)).toBeTruthy()
  expect(screen.getByText("133.333333 mm/s")).toBeTruthy()
  change(m.speed, "")
  expect(screen.queryByText(m.under)).toBeNull()
  change(m.width, "0.000001")
  expect(screen.getByText("2E-7 mm²")).toBeTruthy()
})

test("allows a displayed ceiling to be entered without exceeding the limit", () => {
  render(<Calculator lang="en" messages={m} />)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name, { exact: false }), {
      target: { value },
    })
  edit(m.limit, "8")
  for (const [name, safe, high] of [
    [m.rectangle, "88.888888", "88.88889"],
    [m.rounded, "98.260872", "98.260873"],
  ] as const) {
    fireEvent.click(screen.getByRole("button", { name }))
    expect(screen.getByText(safe + " mm/s")).toBeTruthy()
    edit(m.speed, safe)
    expect(screen.getByText(m.under)).toBeTruthy()
    expect(screen.getByText("< 8 mm³/s")).toBeTruthy()
    edit(m.speed, high)
    expect(screen.getByText(m.over)).toBeTruthy()
    expect(screen.getByText("> 8 mm³/s")).toBeTruthy()
  }
  fireEvent.click(screen.getByRole("button", { name: m.rectangle }))
  edit(m.width, "0.2")
  edit(m.height, "0.1")
  edit(m.limit, "20")
  expect(screen.getByText("1000 mm/s")).toBeTruthy()
  edit(m.speed, "1000")
  expect(screen.getByText(m.equal)).toBeTruthy()
  expect(screen.getByText("20 mm³/s")).toBeTruthy()
  edit(m.limit, "0.000001")
  edit(m.width, "10000")
  expect(screen.getByText("1E-9 mm/s")).toBeTruthy()
})
