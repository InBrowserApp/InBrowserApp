import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, type Mode } from "./core/starter"
import m from "./messages/en.json"

function build(
  input: Partial<typeof example>,
  mode: Mode = "target",
  lang = "en"
) {
  return calculate({ ...example, ...input }, mode, lang)
}

test("divides the recipe and reserve together, matching the inverse calculation", () => {
  const target = build({}).result
  expect(target).toEqual({
    weights: { starter: "24 g", flour: "48 g", water: "48 g", total: "120 g" },
    ratio: "1:2:2",
    rounded: false,
  })
  expect(
    build({ available: "24", reserve: "-3", recipe: "0" }, "seed").result
  ).toEqual(target)
  expect(build({ reserve: "" }).result).toEqual(build({ reserve: "0" }).result)
})
test("permits unequal and fractional parts, including a starter part other than one", () => {
  expect(
    build({ available: "20", starter: "2", flour: "3.5", water: "1" }, "seed")
      .result?.weights
  ).toEqual({ starter: "20 g", flour: "35 g", water: "10 g", total: "65 g" })
  expect(
    build(
      {
        recipe: "100,5",
        reserve: "０",
        starter: "0,5",
        flour: "1",
        water: "1",
      },
      "target",
      "de"
    ).result?.ratio
  ).toBe("0,5:1:1")
  expect(build({ available: "๒๔" }, "seed", "th").result).toBeTruthy()
})
test("marks rounding without summing rounded ingredients or hiding tiny weights", () => {
  expect(
    build({ recipe: "100", reserve: "", flour: "1", water: "1" }).result
  ).toMatchObject({
    rounded: true,
    weights: { starter: "≈ 33.33 g", total: "100 g" },
  })
  expect(
    build({ available: "1", starter: "3", flour: "1", water: "1" }, "seed")
      .result?.weights.total
  ).toBe("≈ 1.67 g")
  expect(build({ recipe: "0.01", reserve: "" }).result?.weights.starter).toBe(
    "0.002 g"
  )
})
test("waits on missing values and reports each invalid field", () => {
  for (const key of ["starter", "flour", "water", "recipe"])
    expect(build({ [key]: "" }).result).toBeUndefined()
  const invalid = build({
    recipe: "0",
    reserve: "-5",
    starter: "1e3",
    water: "1.005",
    flour: "1000000000000",
  })
  expect(Object.fromEntries(invalid.errors)).toEqual({
    recipe: "positive",
    reserve: "nonnegative",
    starter: "positive",
    water: "positive",
    flour: "tooLong",
  })
  expect(invalid.result).toBeUndefined()
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("switches modes without losing recipe edits, applies presets, copies and resets", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const click = (s: string) => fireEvent.click(screen.getByText(s))
  const fill = (s: string, value: string) =>
    fireEvent.change(screen.getByLabelText(s), { target: { value } })
  fill(m.recipe, "130")
  click(m.seed)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fill(m.available, "12.5")
  click("1:3:3")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    "Feeding ratio by weight: 1:3:3\nStarter: 12.5 g\nFlour: 37.5 g\nWater: 37.5 g\nTotal after mixing: 87.5 g"
  )
  click(m.target)
  expect(screen.getByText("150 g")).toBeTruthy()
  expect(screen.getByText(m.rounded)).toBeTruthy()
  fill(m.reserve, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.nonnegative)
  expect(screen.queryByRole("status")).toBeNull()
  click(m.reset)
  expect(screen.getByText("120 g")).toBeTruthy()
})
test("isolates the ratio when copying into RTL text", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20661:2:2\u2069")
  )
})

test("keeps the numeral visible for exact and rounded single grams in Arabic", () => {
  const one = new Intl.NumberFormat("ar").format(1)
  expect(
    build({ available: "١" }, "seed", "ar").result?.weights.starter
  ).toContain(one)
  expect(
    build({ recipe: "5.01", reserve: "" }, "target", "ar").result?.weights
      .starter
  ).toContain("≈ " + one)
})
