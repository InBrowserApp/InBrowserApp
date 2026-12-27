import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { calculate, example } from "./order"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function run(input: Partial<typeof example> = {}, lang = "en") {
  return calculate({ ...example, ...input }, lang)
}

test("orders whole pizzas and prices the entire order", () => {
  const r = run().result!
  expect(r.people.toString()).toBe("16")
  expect(r.needed.toString()).toBe("42")
  expect(r.pizzas.toString()).toBe("6")
  expect(r.ordered.toString()).toBe("48")
  expect(r.spare.toString()).toBe("6")
  expect(r.total?.toString()).toBe("96")
  expect(r.average?.toString()).toBe("6")
})
test("combines fractional averages before rounding to whole slices", () => {
  const r = run({
    adults: "3",
    adultSlices: "2.5",
    kids: "3",
    kidSlices: "1.5",
    cut: "6",
  }).result!
  expect(r.needed.toString()).toBe("12")
  expect(r.pizzas.toString()).toBe("2")
  expect(r.spare.isZero()).toBe(true)
  expect(
    run({
      adults: "1",
      kids: "",
      adultSlices: "8.01",
    }).result?.pizzas.toString()
  ).toBe("2")
})
test("allows either group alone and ignores unused portions", () => {
  expect(
    run({
      adults: "",
      adultSlices: "",
      kids: "4",
      price: "",
    }).result?.pizzas.toString()
  ).toBe("1")
  expect(
    run({
      adults: "1",
      kids: "0",
      kidSlices: "0",
      price: "0",
    }).result?.average?.isZero()
  ).toBe(true)
  expect(run({ adults: "0", kids: "" }).result).toBeUndefined()
})
test("handles local digits, decimal separators and invalid prices", () => {
  expect(run({ adultSlices: "2,5" }, "fr").result?.needed.toString()).toBe("37")
  expect(run({ adultSlices: "٢٫٥" }, "ar").result?.needed.toString()).toBe("37")
  expect(run({ adultSlices: "２．５" }, "ja").result?.needed.toString()).toBe(
    "37"
  )
  const r = run({ price: "-1" })
  expect(r.errors.price).toBe("nonnegative")
  expect(r.result?.total).toBeUndefined()
  expect(r.result?.pizzas.toString()).toBe("6")
})
test("prevents misleading results for incomplete or invalid servings and cuts", () => {
  expect(run({ cut: "", adultSlices: "", kidSlices: "0" }).errors).toEqual({
    cut: "missing",
    adultSlices: "portions",
    kidSlices: "positive",
  })
  expect(
    run({ adults: "1.5", kids: "-1", cut: "0", price: "1e2" }).errors
  ).toEqual({ adults: "count", kids: "count", cut: "whole", price: "number" })
  expect(run({ cut: "2.5" }).result).toBeUndefined()
  expect(run({ adults: "1".repeat(13) }).errors.adults).toBe("tooLong")
})
test("copies the order, drops obsolete pricing and restores serving defaults", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getByText(m.prompt)).toBeDefined()
  click(m.example)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Pizzas to order: 6")
  )
  fireEvent.change(screen.getByLabelText(m.price), { target: { value: "" } })
  expect(screen.queryByText(m.total)).toBeNull()
  expect(screen.getByText("42")).toBeDefined()
  click(m.clear)
  expect(screen.queryByText(m.copy)).toBeNull()
  expect(screen.getByDisplayValue("8")).toBeDefined()
})
