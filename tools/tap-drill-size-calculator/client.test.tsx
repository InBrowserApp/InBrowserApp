import { afterEach, expect, test } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { threads, calculate, type Series } from "./core/drills"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const solve = (series: Series, name: string, target = "75") =>
  calculate(series, name, target, "en").result!
test("compares the calculated and available drill diameters", () => {
  const m8 = solve("metric", "M8 × 1.25")
  expect(m8.diameter).toBeCloseTo(6.782152, 6)
  expect(m8.nearby.map((bit) => bit.size)).toEqual([6.8, 6.7, 6.9])
  expect(m8.nearby[0]!.height).toBeCloseTo(73.90083, 4)
  expect(solve("metric", "M8 × 1").nearby[0]!.size).toBe(7)
  expect(solve("metric", "M6 × 1").nearby[0]!.size).toBe(5)
  expect(
    solve("metric", "M3 × 0.5", "0.1").nearby.map((bit) => bit.size)
  ).toEqual([2.95, 2.9, 2.85])
})
test("uses finer metric drills below 3 mm and quarter steps above 14 mm", () => {
  const small = solve("metric", "M2.5 × 0.45")
  expect(small.nearby[0]!.size).toBe(2.05)
  expect(small.nearby[0]!.height).toBeCloseTo(76.98, 2)
  expect(solve("metric", "M16 × 2").nearby.map((bit) => bit.size)).toEqual([
    14, 13.9, 14.25,
  ])
  expect(solve("metric", "M20 × 2.5").nearby.map((bit) => bit.size)).toEqual([
    17.5, 17.75, 17.25,
  ])
})
test("distinguishes inch series and reduces fractional drill labels", () => {
  const unc = solve("UNC", "1/4-20")
  expect(unc.diameter).toBeCloseTo(0.201286, 6)
  expect(unc.nearby.map((bit) => bit.name)).toEqual(["#7", "13/64", "#8"])
  expect(solve("UNF", "1/4-28").nearby[0]!.name).toBe("#3")
  expect(solve("UNC", "5/16-18").nearby[0]!.name).toBe("F")
  expect(solve("UNC", "#10-24").nearby[0]!.name).toBe("#25")
})
test("orders unique in-range drills by distance for each preset", () => {
  for (const s of ["metric", "UNC", "UNF"] as const) {
    const names = threads[s].map((t) => t.name)
    expect(new Set(names).size).toBe(names.length)
    for (const name of names)
      for (const target of [1, 65, 100]) {
        const { nearby, diameter } = solve(s, name, String(target))
        expect(nearby.length).toBeGreaterThan(0)
        expect(new Set(nearby.map((bit) => bit.size)).size).toBe(nearby.length)
        for (const bit of nearby)
          expect(bit.height > 0 && bit.height <= 100).toBe(true)
        const distances = nearby.map((bit) => Math.abs(bit.size - diameter))
        expect(distances).toEqual([...distances].sort((a, b) => a - b))
      }
  }
})
test("accepts localized percentages and rejects invalid targets", () => {
  expect(calculate("UNC", "#4-40", "６５，５", "de").result).toEqual(
    solve("UNC", "#4-40", "65.5")
  )
  for (const text of ["0", "101", "-5", "?", "1e400"])
    expect(calculate("UNC", "#4-40", text, "en").error).toBe(true)
})
test("remembers the size for each series and hides stale results", () => {
  render(<Client lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (role: string, value: string) =>
    fireEvent.change(screen.getByRole(role), { target: { value } })
  const result = () => screen.getByRole("status").textContent
  expect(result()).toContain("6.782 mm")
  click("UNC")
  expect(result()).toContain("#7")
  change("combobox", "5/16-18")
  click("UNF")
  expect(result()).toContain("#3")
  click("UNC")
  expect(result()).toContain("0.257")
  change("textbox", "")
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.queryByRole("alert")).toBeNull()
  change("textbox", "105")
  expect(screen.getByRole("alert").textContent).toBe(m.range)
  expect(screen.queryByText(m.copy)).toBeNull()
  click("65%")
  expect(screen.getByRole("table")).toBeTruthy()
})
