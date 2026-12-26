import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate, example, formatter, type Input } from "./core/asphalt"
import m from "./messages/en.json"

const us: Input = {
  ...example,
  mode: "area",
  area: "300",
  depth: "2",
  density: "145",
  price: "1",
  units: {
    ...example.units,
    area: "ft²",
    depth: "in",
    density: "lb/ft³",
    price: "ton",
  },
}

test("calculates compacted volume, application rate and material cost from dimensions", () => {
  const { result } = calculate({ ...example, price: "80" }, "en")
  expect(result?.area.toNumber()).toBe(100)
  expect(result?.volume.toNumber()).toBe(5)
  expect(result?.rate.toNumber()).toBe(120)
  expect(result?.tonnes.toNumber()).toBe(12)
  expect(result?.cost?.toNumber()).toBe(960)
})

test("keeps short tons distinct from metric tonnes and prices exact half cents", () => {
  const { result } = calculate(us, "en")
  expect(result?.tons.toNumber()).toBe(3.625)
  expect(result?.tonnes.toNumber()).toBeCloseTo(3.2885446825, 8)
  expect(result?.poundsPerYard.toNumber()).toBe(217.5)
  expect(result?.cubicYards.toNumber()).toBeCloseTo(50 / 27)
  expect(formatter("en")(result!.cost!, true)).toBe("3.63")
  expect(formatter("en")(result!.tons.div(1000))).toBe("0.003625")
})

test("finds coverage from net weight without requiring width and ignores inactive dimensions", () => {
  const input: Input = {
    ...us,
    mode: "mass",
    mass: "7250",
    area: "bad",
    units: { ...us.units, mass: "lb", strip: "ft" },
  }
  const { result, invalid } = calculate(input, "en")
  expect(invalid.size).toBe(0)
  expect(result?.distance).toBeUndefined()
  expect(result?.squareFeet.toNumber()).toBe(300)
  expect(result?.cost?.toNumber()).toBe(3.625)
  expect(
    calculate({ ...input, strip: "15" }, "en").result?.feet?.toNumber()
  ).toBe(20)
})

test("parses local decimal marks and rejects unsafe or ambiguous entries", () => {
  expect(
    calculate({ ...example, width: "2,5" }, "de").result?.tonnes.toNumber()
  ).toBe(6)
  expect(
    calculate({ ...example, width: "٢٫٥" }, "ar").result?.tonnes.toNumber()
  ).toBe(6)
  for (const width of ["0", "-1", "1,000", "1e99", "bad", "1234567890123"]) {
    const { result, invalid } = calculate({ ...example, width }, "en")
    expect(result).toBeNull()
    expect(invalid.has("width")).toBe(true)
  }
  const { result, invalid } = calculate({ ...example, price: "-5" }, "en")
  expect(invalid.has("price")).toBe(true)
  expect(result?.cost).toBeUndefined()
  expect(result?.tonnes.toNumber()).toBe(12)
})

test("changing layer thickness preserves load volume at a rounding boundary", () => {
  for (const depth of ["30", "50"]) {
    const { result } = calculate(
      { ...example, mode: "mass", mass: "10.005", depth },
      "en"
    )
    expect(result?.volume.toString()).toBe("4.16875")
    expect(formatter("en")(result!.volume)).toBe("4.1688")
  }
})

afterEach(cleanup)
const fill = (name: string, value: string) =>
  fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("radio", { name }))

test("retains inputs between modes, handles errors and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  expect(screen.getByText("12 t")).toBeTruthy()
  click(m.mass)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fill(m.mass, "6")
  expect(screen.getByText("50 m²")).toBeTruthy()
  fill(m.strip, "2.5")
  expect(screen.getByText("20 m")).toBeTruthy()
  fill(m.price, "80")
  expect(screen.getByText("480.00")).toBeTruthy()
  fill(m.strip, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText(m.distance)).toBeNull()
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  click(m.area)
  fill(m.area, "10")
  expect(screen.getByText("1.2 t")).toBeTruthy()
  fireEvent.change(
    screen.getByRole("combobox", { name: m.depth + " · " + m.unit }),
    { target: { value: "in" } }
  )
  expect(screen.getByText("30.48 t")).toBeTruthy()
  click(m.dimensions)
  expect(screen.getByRole("textbox", { name: m.width })).toHaveProperty(
    "value",
    "5"
  )
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("12 t")).toBeTruthy()
})
