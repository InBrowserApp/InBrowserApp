import { expect, test } from "vitest"
import { number, table, interpolate } from "./interpolate"

function lookup(raw: string, x: string, lang = "en") {
  const parsed = table(raw, lang)
  if (parsed.kind !== "valid") throw Error(parsed.kind)
  const r = interpolate(parsed.points, number(x, lang)!)
  return [r.kind, r.value.toString()]
}

test("uses only the surrounding entries and returns measured rows exactly", () => {
  const data = "30 60\n0 5\n\n10 20\n14 4"
  expect(lookup(data, "11")).toEqual(["estimate", "16"])
  expect(lookup(data, "0")).toEqual(["exact", "5"])
  expect(lookup(data, "14")).toEqual(["exact", "4"])
  expect(lookup(data, "30")).toEqual(["exact", "60"])
  expect(lookup(data, "-2")).toEqual(["outside", "2"])
  expect(lookup(data, "32")).toEqual(["outside", "67"])
})
test("reads spreadsheet columns, local signs and decimal separators", () => {
  expect(lookup("−1,2; 0,4\r\n0,2\t2,4", "-0,5", "de")).toEqual([
    "estimate",
    "1.4",
  ])
  expect(lookup("٠؛٢\n٢؛٦", "١", "ar")).toEqual(["estimate", "4"])
})
test("reports the original line number for duplicate X or bad rows", () => {
  expect(table("1 0\n\n1e0 5", "en")).toEqual({ kind: "duplicate", line: 3 })
  for (const row of ["2", "x 3", "2 3 4", "2\t\t3", "1e500 2"]) {
    expect(table("1 2\n" + row, "en")).toEqual({ kind: "invalidRow", line: 2 })
  }
  expect(table("4 0", "en").kind).toBe("needPairs")
})
test("preserves tiny differences and avoids cancellation and floating point overflow", () => {
  expect(
    lookup("1 0\n1.000000000000000000002 10", "1.000000000000000000001")
  ).toEqual(["estimate", "5"])
  expect(lookup("-1e308 -1e308\n1e308 1e308", "1")).toEqual(["estimate", "1"])
  expect(lookup("0 0\n3 1", "1")).toEqual(["estimate", "0.3333333333333333"])
})
test("keeps the plotted and copied midpoint between close readings", () => {
  const data = table("0 1.0000000000000001\n2 1.0000000000000003", "en")
  if (data.kind !== "valid") throw Error(data.kind)
  const r = interpolate(data.points, number("1", "en")!)
  expect(r.y.toString()).toBe("1.0000000000000002")
  expect(r.value.eq(r.y)).toBe(true)
})
test("rejects large tables and overly long cells without truncating", () => {
  expect(table("1".repeat(129) + " 2", "en").kind).toBe("limit")
  expect(table(" ".repeat(1000001), "en").kind).toBe("limit")
  const rows = Array.from({ length: 5000 }, (_, i) => i + " 10").join("\n")
  expect(table(rows, "en").kind).toBe("valid")
  expect(table(rows + "\n5000 11", "en").kind).toBe("limit")
})
