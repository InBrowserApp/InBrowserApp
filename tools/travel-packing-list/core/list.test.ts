import { it, expect } from "vitest"
import { checklist, initial, restore, daysOf, toggle, options } from "./list"
import m from "../messages/en.json"
it("sets quantities for the shorter of the trip or laundry interval", () => {
  const trip = {
    ...initial,
    wash: "3",
    personal: ["Map"],
    selected: options,
    removed: ["soap"],
  }
  const list = checklist(trip, m, "en").groups.flatMap((g) =>
    g.items.map((e) => e.label)
  )
  expect(list).toContain("Tops × 3")
  expect(list).toContain("Pants or shorts × 1")
  expect(list).toContain("Map")
  expect(list).not.toContain(m.soap)
  expect(new Set(list).size).toBe(27)
  expect(checklist({ ...trip, days: "0" }, m, "en").groups).toEqual([])
  expect(checklist({ ...initial, wash: "10" }, m, "en").groups).toEqual(
    checklist(initial, m, "en").groups
  )
})
it("handles localized whole days and rejects invalid intervals", () => {
  for (const s of ["๗", "७", "７", "٧", "۷"]) expect(daysOf(s)).toBe(7)
  for (const s of ["0", "5²", "366", "1e2", "-1", "", "1.2"])
    expect(daysOf(s)).toBe(0)
  expect(daysOf("365")).toBe(365)
  expect(toggle(toggle([], "sun"), "sun")).toEqual([])
})
it("restores only a complete draft", () => {
  for (const s of [
    null,
    "{}",
    '{"days":"1"}',
    JSON.stringify({ ...initial, personal: 1 }),
    JSON.stringify({ ...initial, done: [1] }),
  ])
    expect(restore(s)).toEqual(initial)
  const trip = { ...initial, done: ["wallet"] }
  expect(restore(JSON.stringify(trip))).toEqual(trip)
})
