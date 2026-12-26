import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, type Inputs, type Unit } from "./core/spacing"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const size = (text: string, unit: Unit = "cm") => ({ text, unit })
function plan(overrides: Partial<Inputs>, lang = "en") {
  return calculate(
    {
      length: size("2", "m"),
      width: size("120"),
      plant: size("30"),
      row: size("40"),
      ...overrides,
    },
    lang
  )
}

test("centers full rows, splitting unused edge space equally", () => {
  const { result, diagram } = plan({})
  expect(result).toEqual({
    total: "18",
    rows: "3",
    perRow: "6",
    end: "25 cm",
    side: "20 cm",
  })
  expect(diagram).toEqual({
    width: 200,
    height: 120,
    x: 25,
    y: 20,
    dx: 30,
    dy: 40,
    radius: 6,
    columns: 6,
    count: 18,
  })
  expect(plan({ row: size("") }).result?.total).toBe("24")
  expect(plan({ length: size("30"), width: size("40") }).result).toMatchObject({
    total: "1",
    end: "15 cm",
    side: "20 cm",
  })
  expect(plan({ length: size("29.999") }).empty).toBe(true)
})
test("handles fractional and mixed dimensions without dropping a row", () => {
  expect(
    plan({ length: size("1", "ft"), plant: size("0.1", "in") }).result?.perRow
  ).toBe("120")
  expect(
    plan({ length: size("1", "ft"), plant: size("2.54") }).result?.perRow
  ).toBe("12")
  expect(
    plan({
      length: size("8", "ft"),
      width: size("4", "ft"),
      plant: size("12", "in"),
      row: size(""),
    }).result
  ).toMatchObject({ total: "32", side: "6 in", end: "6 in" })
  expect(plan({ width: size("1,2", "m") }, "de").result?.rows).toBe("3")
  expect(plan({ length: size("２", "m") }, "ja").result?.total).toBe("18")
  expect(plan({ plant: size("๓๐") }, "th").result?.total).toBe("18")
})
test("rejects invalid measurements including explicit zero row spacing", () => {
  for (const text of ["0", "-2", "1e2", "1,000", "0.0001", "1000000", "bad"])
    expect(plan({ row: size(text) }).errors.has("row")).toBe(true)
  for (const key of ["length", "width", "plant"])
    expect(plan({ [key]: size("") }).result).toBeUndefined()
})
test("swaps dimensions with units, copies the plan and recovers from errors", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("img").querySelectorAll("circle")).toHaveLength(18)
  fireEvent.click(screen.getByText(m.swap))
  expect(screen.getByRole("img").querySelectorAll("circle")).toHaveLength(20)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Bed length: 120 cm")
  )
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.width + " · " + m.unit, "cm")
  screen.getByText(m.none)
  expect(screen.queryByText(m.copy)).toBeNull()
  change(m.row, "0")
  screen.getByText(m.invalid)
  change(m.row, "")
  change(m.plant, "0.001")
  screen.getByText(m.dense)
  expect(screen.queryByRole("img")).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.length))
})
test("keeps pre-hydration values and avoids rendering huge grids", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const calculator = <Client lang="he" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  for (const label of [m.width, m.length])
    fireEvent.change(screen.getByLabelText(label), {
      target: { value: "999999" },
    })
  fireEvent.change(screen.getByLabelText(m.plant), {
    target: { value: "0.001" },
  })
  render(calculator, { container, hydrate: true })
  screen.getByText("9,999,980,000,010,000,000,000")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(m.row + ": \u20660.001 cm\u2069")
  )
})

test("keeps both unit selectors and measurements entered before JavaScript loads", () => {
  const calculator = <Client lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  for (const [label, text, unit] of [
    [m.length, "8", "ft"],
    [m.width, "4", "ft"],
    [m.plant, "12", "in"],
  ] as const) {
    fireEvent.change(screen.getByLabelText(label), { target: { value: text } })
    fireEvent.change(screen.getByLabelText(label + " · " + m.unit), {
      target: { value: unit },
    })
  }
  render(calculator, { container, hydrate: true })
  screen.getByText("32")
  fireEvent.change(screen.getByLabelText(m.row), { target: { value: "60.96" } })
  screen.getByText("16")
  fireEvent.click(screen.getByText(m.clear))
  expect(
    Array.from(container.querySelectorAll("select"), (el) => el.value)
  ).toEqual(["ft", "ft", "in", "cm"])
  expect(
    Array.from(container.querySelectorAll("input"), (el) => el.value)
  ).toEqual(["", "", "", ""])
})
