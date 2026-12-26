import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Client from "./client"
import { calculate, example } from "./core/wiring"
import m from "./messages/en.json"

test("distinguishes both 4 ohm arrangements for two dual 4 ohm drivers", () => {
  const { layouts } = calculate(example, "en")
  expect(layouts.map((l) => [l.each, l.load, l.low])).toEqual([
    ["8 Ω", "4 Ω", false],
    ["8 Ω", "16 Ω", false],
    ["2 Ω", "1 Ω", true],
    ["2 Ω", "4 Ω", false],
  ])
})

test("uses every driver in equal strings, including two series pairs", () => {
  const { layouts } = calculate(
    { ...example, count: 4, dual: false, minimum: "" },
    "en"
  )
  expect(layouts.map((l) => [l.rows, l.columns, l.load, l.low])).toEqual([
    [4, 1, "1 Ω", false],
    [2, 2, "4 Ω", false],
    [1, 4, "16 Ω", false],
  ])
  expect(
    calculate({ ...example, count: 1 }, "en").layouts.map((l) => l.load)
  ).toEqual(["8 Ω", "2 Ω"])
})

test("compares the exact ratio even when both load displays round alike", () => {
  const parallel = (minimum: string) =>
    calculate({ ...example, count: 3, dual: false, minimum }, "en").layouts[0]
  expect(parallel("1.333333333")).toMatchObject({
    load: "≈ 1.3333333 Ω",
    low: false,
  })
  expect(parallel("1.333333334")).toMatchObject({
    load: "≈ 1.3333333 Ω",
    low: true,
  })
  expect(calculate({ ...example, minimum: "4" }, "en").layouts[0]?.low).toBe(
    false
  )
})

test("accepts localized coil ratings and rejects invalid numbers", () => {
  expect(calculate({ ...example, rating: "1,5" }, "de").layouts[0]?.load).toBe(
    "1,5 Ω"
  )
  expect(
    calculate({ ...example, rating: "١٫٥", minimum: "٢" }, "ar").layouts[0]?.low
  ).toBe(true)
  for (const rating of ["-1", "0", "1e6", "1,000", "1234567890123", "2Ω"]) {
    const { invalid, layouts } = calculate({ ...example, rating }, "en")
    expect(invalid.has("rating")).toBe(true)
    expect(layouts).toHaveLength(0)
  }
})

afterEach(cleanup)
function change(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}
test("shows the wiring and restores the selected arrangement after an invalid edit", () => {
  render(<Client messages={m} lang="en" />)
  const diagram = () => screen.getByRole("img", { name: new RegExp(m.diagram) })
  expect(diagram().querySelectorAll("circle[r='7']")).toHaveLength(10)
  fireEvent.click(
    screen.getByRole("radio", {
      name: /Coils in parallel.*Subs in parallel.*1 Ω.*Below minimum/,
    })
  )
  expect(screen.getByText(m.warning)).toBeTruthy()
  change(m.minimum, "invalid")
  expect(screen.queryByText(m.copy)).toBeNull()
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  change(m.minimum, "")
  expect(screen.queryByText(m.warning)).toBeNull()
  expect(
    screen.getByRole("radio", {
      name: /Coils in parallel.*Subs in parallel.*1 Ω/,
    })
  ).toHaveProperty("checked", true)
  change(m.rating, "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.rating, "8")
  change(m.count, "4")
  expect(screen.getAllByRole("radio")).toHaveLength(6)
  fireEvent.click(
    screen.getByRole("radio", {
      name: /Coils in series.*Two series pairs in parallel/,
    })
  )
  expect(diagram().getAttribute("aria-label")).toContain(m.pairs)
  expect(diagram().querySelectorAll("text")).toHaveLength(4)
  change(m.coils, "svc")
  expect(screen.getAllByRole("radio")).toHaveLength(3)
  expect(diagram().querySelectorAll("circle[r='7']")).toHaveLength(10)
  change(m.count, "1")
  expect(diagram().getAttribute("aria-label")).toContain(m.one)
  expect(diagram().querySelectorAll("circle[r='7']")).toHaveLength(4)
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByLabelText(m.rating)).toHaveProperty("value", "4")
  expect(screen.getAllByRole("radio")).toHaveLength(4)
})
