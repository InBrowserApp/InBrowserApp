import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, format } from "./core/emissions"
import m from "./messages/en.json"
afterEach(cleanup)
function solve(patch: Partial<typeof example> = {}, lang = "en") {
  return calculate({ ...example, ...patch }, lang).result!
}
test("matches EPA gasoline and diesel values without confusing imperial gallons", () => {
  const trip = {
    distance: "30",
    distanceUnit: "mi",
    economy: "30",
    economyUnit: "mpg (US)",
  } as const
  expect(solve(trip).total.toNumber()).toBe(8.887)
  expect(solve({ ...trip, fuel: "diesel" }).total.toNumber()).toBe(10.18)
  expect(
    solve({ ...trip, economyUnit: "mpg (UK)" }).total.toNumber()
  ).toBeCloseTo((8.887 * 4.54609) / 3.785411784, 11)
  expect(format(solve({ ...trip, distance: "150" }).total, "en")).toBe("44.435")
})
test("compares localized fuel readings and both directions of label conversion", () => {
  const r = solve({ distance: "１００", economy: "12,5" }, "de")
  expect(r.fuel?.amount.toNumber()).toBe(12.5)
  expect(
    solve({ distance: "100", economy: "8", economyUnit: "km/L" }).total.eq(
      r.total
    )
  ).toBe(true)
  expect(
    solve({
      mode: "rating",
      distance: "1.609344",
      rating: "100",
      ratingUnit: "g/mi",
    }).total.toNumber()
  ).toBe(0.1)
  expect(
    solve({
      mode: "rating",
      distanceUnit: "mi",
      distance: "1",
      rating: "100",
    }).total.toNumber()
  ).toBe(0.1609344)
  expect(
    format(
      solve({ mode: "rating", distance: "๑", rating: "0.0001" }, "th").total,
      "en"
    )
  ).toBe("1e-7")
})
test("accepts distances grouped for the active locale", () => {
  for (const [lang, distance] of [
    ["en", "1,200"],
    ["de", "1.200"],
    ["fr", "1 200"],
  ] as const) {
    expect(
      solve({ distance, rating: "120", mode: "rating" }, lang).total.toNumber()
    ).toBe(144)
  }
  expect(
    calculate({ ...example, distance: "1,20" }, "en").errors.distance
  ).toBe("positive")
})
test("switches sources, validates quantities and copies the trip scope", async () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const select = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("combobox", { name }), {
      target: { value },
    })
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  try {
    fill(m.distance, "100")
    fill(m.people, "3")
    click(m.rating)
    expect(screen.getByText(m.empty)).toBeTruthy()
    fill(m.rating, "-1")
    expect(screen.getByRole("alert").textContent).toBe(m.nonnegative)
    fill(m.rating, "0")
    expect(screen.getAllByText("0 kg")).toHaveLength(2)
    fill(m.rating, "120")
    expect(screen.getByText("12 kg")).toBeTruthy()
    expect(screen.getByText("4 kg")).toBeTruthy()
    expect(screen.queryByText(m.used)).toBeNull()
    click(m.copy)
    await screen.findByText(m.copied)
    expect(copy).toHaveBeenCalledWith(expect.stringContaining(m.scope))
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining(m.people + " · 3")
    )
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining(m.distance + " · 100 km")
    )
    fill(m.people, "1.5")
    expect(screen.getByRole("alert").textContent).toBe(m.whole)
    fill(m.people, "1")
    click(m.economy)
    expect(screen.getByDisplayValue("7")).toBeTruthy()
    select(m.fuel, "diesel")
    select(m.unit.replace("{field}", m.economy), "mpg (US)")
    select(m.unit.replace("{field}", m.distance), "mi")
    fill(m.economy, "25")
    expect(screen.getByText("4 US gal")).toBeTruthy()
    click(m.copy)
    await screen.findByText(m.copied)
    expect(copy).toHaveBeenLastCalledWith(
      expect.stringContaining("10.18 kg CO₂")
    )
    fill(m.economy, "0")
    expect(screen.getByRole("alert").textContent).toBe(m.positive)
    expect(screen.queryByText(m.copy)).toBeNull()
    click(m.clear)
    expect(document.activeElement).toBe(screen.getByLabelText(m.distance))
    click(m.example)
    expect(screen.getByText("21 L")).toBeTruthy()
  } finally {
    copy.mockRestore()
  }
})
