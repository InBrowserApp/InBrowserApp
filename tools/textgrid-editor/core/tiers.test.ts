import { describe, expect, it } from "vitest"
import { example, insertAt, makeTier, removeAt } from "./tiers"

const [interval, point] = [example.tiers[0]!, example.tiers[1]!]

describe("TextGrid tier edits", () => {
  it("makes an empty interval covering the grid or an empty point tier", () => {
    expect(makeTier(example, "interval", "Words")).toEqual({
      kind: "interval",
      name: "Words",
      start: example.start,
      end: example.end,
      entries: [{ start: 0, end: 2.4, label: "" }],
    })
    expect(makeTier(example, "point", "Clicks").entries).toEqual([])
    expect(
      makeTier({ ...example, end: 0 }, "interval", "Words").entries
    ).toEqual([])
  })

  it("splits an interval and keeps the earlier label without mutating the input", () => {
    const split = insertAt(interval, 0.5)
    expect(split.entries.slice(1, 3)).toEqual([
      { start: 0.25, end: 0.5, label: "Hello" },
      { start: 0.5, end: 0.92, label: "" },
    ])
    expect(removeAt(split, 1)).toEqual(interval)
    expect(removeAt(interval, 0).entries[0]).toEqual({
      start: 0,
      end: 0.92,
      label: "Hello",
    })
    expect(insertAt(interval, 0.25)).toBe(interval)
    expect(insertAt(interval, 3)).toBe(interval)
    expect(insertAt(interval, NaN)).toBe(interval)
  })

  it("inserts ordered points, including at tier edges, and removes a chosen point", () => {
    const atEnd = insertAt(point, point.end)
    const atStart = insertAt(atEnd, point.start)
    expect(atStart.entries.map(({ start }) => start)).toEqual([0, 0.25, 2.4])
    expect(removeAt(atStart, 0)).toEqual(atEnd)
    expect(insertAt(point, -1)).toBe(point)
    expect(insertAt(point, 3)).toBe(point)
    expect(insertAt(point, 0.25)).toBe(point)
  })
})
