import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, moneyFormatter, type Ingredient } from "./core/cost"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const base: Ingredient = {
  id: 1,
  name: "",
  price: "2.40",
  size: "1",
  sizeUnit: "kg",
  used: "250",
  usedUnit: "g",
}
const money = moneyFormatter("en")
function cost(changes: Partial<Ingredient>) {
  return money(calculate([{ ...base, ...changes }], "1", "en").total)
}
test("converts US measures, fractions, more than a pack and single items", () => {
  expect(cost({})).toBe("0.60")
  expect(cost({ sizeUnit: "lb", used: "8", usedUnit: "oz" })).toBe("1.20")
  expect(cost({ sizeUnit: "cup", usedUnit: "tsp", used: "48" })).toBe("2.40")
  expect(cost({ sizeUnit: "cup", usedUnit: "floz", used: "4" })).toBe("1.20")
  expect(cost({ sizeUnit: "tbsp", usedUnit: "tsp", used: "1½" })).toBe("1.20")
  expect(cost({ sizeUnit: "L", usedUnit: "mL", used: "1250" })).toBe("3.00")
  expect(cost({ sizeUnit: "piece", usedUnit: "piece", used: "1 1/2" })).toBe(
    "3.60"
  )
  expect(cost({ price: "0" })).toBe("0.00")
})
test("sums unrounded fractions and rounds half a cent up", () => {
  const third = {
    ...base,
    size: "3",
    usedUnit: "kg" as const,
    used: "1",
    price: "1",
  }
  const result = calculate([third, third, third], "8", "en")
  expect(money(result.total)).toBe("1.00")
  expect(money(result.perServing)).toBe("0.13")
  expect(cost({ price: "0.01" })).toBe("<0.01")
  const fr = calculate([{ ...base, price: "2,40", used: "５００" }], "2", "fr")
  expect(moneyFormatter("fr")(fr.perServing)).toBe("0,60")
})
test("a missing price or invalid quantity cannot produce a misleading total", () => {
  for (const price of ["", "-1", "x", "1".repeat(31)]) {
    const result = calculate([base, { ...base, price }], "2", "en")
    expect(money(result.lines[0]!.cost)).toBe("0.60")
    expect(money(result.total)).toBe("—")
    expect(result.perServing).toBeNull()
  }
  expect(cost({ price: "1,000" })).toBe("—")
  expect(cost({ size: "0" })).toBe("—")
  expect(cost({ used: "1/0" })).toBe("—")
  expect(calculate([base], "", "en").perServing).toBeNull()
  expect(calculate([base], "0.5", "en").servingsError).toBe(true)
})
test("edits and copies a recipe, then clears it and rebuilds from scratch", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getAllByLabelText(label)[0]!, { target: { value } })
  expect(screen.getByRole("status").textContent).toContain("1.60")
  expect(screen.getByRole("status").textContent).toContain("0.40")
  change(m.servings, "")
  expect(screen.getByRole("alert").textContent).toBe(m.servingsError)
  change(m.sizeUnit, "g")
  expect((screen.getAllByLabelText(m.used)[0] as HTMLInputElement).value).toBe(
    "250"
  )
  expect(
    (screen.getAllByLabelText(m.usedUnit)[0] as HTMLSelectElement).value
  ).toBe("g")
  change(m.sizeUnit, "kg")
  change(m.name, "")
  change(m.servings, "2")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Ingredient 1 · 250 g · 0.60")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Cost per serving · 0.80")
  )
  click(m.clear)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByLabelText(m.name))
  )
  expect(screen.getByText(m.incomplete)).toBeTruthy()
  change(m.price, "-2")
  change(m.size, "0")
  change(m.servings, "0")
  expect(screen.getAllByRole("alert")).toHaveLength(3)
  change(m.servings, "2")
  change(m.name, "Oil")
  change(m.price, "6")
  change(m.size, "1")
  change(m.used, "½")
  change(m.sizeUnit, "L")
  expect((screen.getByLabelText(m.used) as HTMLInputElement).value).toBe("")
  change(m.usedUnit, "mL")
  change(m.used, "250")
  expect(screen.getByText("0.75")).toBeTruthy()
  click(m.add)
  expect(screen.getByText(m.incomplete)).toBeTruthy()
  click("Remove ingredient 2")
  expect(screen.getByText("0.75")).toBeTruthy()
  click(m.example)
  click("Remove ingredient 1")
  expect(screen.getAllByLabelText(m.name)).toHaveLength(2)
})
