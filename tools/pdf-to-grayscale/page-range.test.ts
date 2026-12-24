import { expect, it } from "vitest"
import { parseRange } from "./page-range"

it("keeps the blank range as the default for all pages", () => {
  expect(parseRange("  ", 10, "en")).toEqual([])
})

it("normalizes width, separators and overlap", () => {
  expect(parseRange("３–５，2、5", 6, "ja")).toEqual([2, 3, 4, 5])
})

it("accepts Arabic and Devanagari page numbers", () => {
  expect(parseRange("١–٣، ٥", 7, "ar")).toEqual([1, 2, 3, 5])
  expect(parseRange("२, ४–५", 5, "hi")).toEqual([2, 4, 5])
})

it.each(["0–2", "4–2", "1e3", "1.5", ",1", "1,", "2–8"])(
  "rejects invalid or out-of-range pages in %s",
  (value) => expect(parseRange(value, 7, "en")).toBeNull()
)

it("bounds work by distinct pages only when a limit is requested", () => {
  expect(parseRange("1-100,2-100", 1000, "en", 100)).toHaveLength(100)
  expect(parseRange("1-10000000", 10000000, "en", 100)).toBe("tooMany")
  expect(parseRange("1-101", 101, "en")).toHaveLength(101)
})
