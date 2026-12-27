import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Tool from "./client"
import m from "./messages/en.json"
import { calculate, type Inputs } from "./core/shingles"
afterEach(cleanup)
const input = {
  area: "1500",
  waste: "10",
  perSquare: "3",
  perPack: "3.1",
  starter: "160",
  starterPack: "109",
  cap: "48",
  capPack: "29.53",
}
const estimate = (overrides: Partial<Inputs> = {}) =>
  calculate({ ...input, ...overrides }, "ft", "perSquare", "en")
test("orders three separate products and applies waste once", () => {
  const r = estimate().result!
  expect(
    [r.target, r.squares, r.field, r.strips, r.caps].map((n) => n!.toNumber())
  ).toEqual([1650, 16.5, 50, 2, 2])
  expect(
    estimate({
      area: "100",
      waste: "0",
      starter: "218",
      cap: "59.06",
    }).result?.field.toNumber()
  ).toBe(3)
  expect(
    estimate({
      area: "100.00000001",
      waste: "0",
      cap: "59.0600001",
    }).result?.caps?.toNumber()
  ).toBe(3)
  expect(
    estimate({ area: "100.00000001", waste: "0" }).result?.field.toNumber()
  ).toBe(4)
  expect(estimate({ area: "100", waste: "100" }).result?.field.toNumber()).toBe(
    6
  )
})
test("uses installed area, localized decimals and exact square conversion", () => {
  const plan = {
    ...input,
    starter: "",
    cap: "",
    area: "9,290304",
    waste: "0",
    perPack: "3,096768",
  }
  const result = calculate(plan, "m", "perPack", "de").result!
  expect(result.squares.toString()).toBe("1")
  expect(result.field.toString()).toBe("3")
  expect(result.strips).toBeUndefined()
  expect(result.caps).toBeUndefined()
  expect(
    calculate(
      { ...plan, area: "９．３", perPack: "３．１" },
      "m",
      "perPack",
      "ja"
    ).result?.field.toNumber()
  ).toBe(3)
  expect(
    calculate(
      { ...plan, area: "٩٫٣", perPack: "٣.١" },
      "m",
      "perPack",
      "ar"
    ).result?.field.toNumber()
  ).toBe(3)
})
test("omits unused runs and blocks incomplete or invalid orders", () => {
  for (const area of ["1,234", "1e2", "test", "1234567890123"])
    expect(estimate({ area }).errors.area).toBe("invalid")
  for (const waste of ["-1", "100.001"])
    expect(estimate({ waste }).errors.waste).toBe("percent")
  expect(estimate({ starterPack: "0" }).errors.starterPack).toBe("positive")
  expect(
    estimate({ starter: "", starterPack: "-1" }).result?.field.toNumber()
  ).toBe(50)
  for (const key of ["area", "waste", "perSquare", "starterPack", "capPack"])
    expect(estimate({ [key]: "" }).result).toBeUndefined()
})
test("keeps independent unit inputs, switches coverage and restores an example", () => {
  const { container } = render(<Tool lang="en" messages={m} />)
  const change = (key: string, value: string) =>
    fireEvent.change(container.querySelector('[name="' + key + '"]')!, {
      target: { value },
    })
  const order = () =>
    Array.from(container.querySelectorAll("dd"), (node) => node.textContent)
  expect(order()).toEqual(["50", "1,650 ft²", "16.5"])
  expect(
    screen.getByLabelText("Hips and ridges · Length per bundle (ft)")
  ).toBeTruthy()
  expect(
    screen.getByLabelText("Starter strip length · Length per bundle (ft)")
  ).toBeTruthy()
  change("area", "100")
  change("waste", "0")
  fireEvent.click(screen.getByText(m.perPack))
  change("perPack", "33.3")
  expect(order()[0]).toBe("4")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "m" } })
  expect(order()[0]).toBe("50")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "ft" } })
  expect(order()[0]).toBe("4")
  change("cap", "48")
  expect(screen.getByText(m.missing)).toBeTruthy()
  change("capPack", "abc")
  expect(screen.queryByText(m.missing)).toBeNull()
  expect(screen.queryByText(m.empty)).toBeNull()
  change("capPack", "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(order().slice(0, 3)).toEqual(["52", "2", "2"])
})
test("displays only field shingles for a roof without accessory runs in RTL", () => {
  const { container } = render(<Tool lang="ar" messages={m} />)
  expect(container.querySelectorAll("dd")).toHaveLength(3)
})
