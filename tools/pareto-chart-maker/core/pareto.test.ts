import { expect, test } from "vitest"
import { analyze } from "./pareto"

test("ranks bars stably and finds the first cumulative point at 80%", () => {
  const chart = analyze("Other: 10\nSize: 45\nLate: 10\nDamage: 35", "", "en")
  if (chart.kind !== "valid") throw Error(chart.kind)
  expect(chart.threshold).toBe(2)
  expect(chart.total).toBe("100")
  expect(chart.rows.map((r) => r.label)).toEqual([
    "Size",
    "Damage",
    "Other",
    "Late",
  ])
  expect(chart.rows.map((r) => r.share)).toEqual(["45%", "80%", "90%", "100%"])
  expect(chart.rows[0]!.height).toBe(1)
})

test("checks the threshold before rounding and preserves tiny positive remainders", () => {
  const chart = analyze("A: 7999\nB: 2000\nC: 1\nD: 0", "", "en")
  if (chart.kind !== "valid") throw Error(chart.kind)
  expect(chart.threshold).toBe(2)
  expect(chart.rows.map((r) => r.share)).toEqual([
    "<80%",
    ">99.9%",
    "100%",
    "100%",
  ])
  expect(chart.rows[3]!.height).toBe(0)
  const near = analyze("A:7991\nB:2000\nC:9", "", "en")
  if (near.kind !== "valid") throw Error(near.kind)
  expect(near.rows.map((r) => r.share)).toEqual(["79.9%", "99.9%", "100%"])
})

test("accepts decimal commas in spreadsheet columns", () => {
  const chart = analyze("Nord\t0,4\n\nSud\t0,1", "", "fr")
  if (chart.kind !== "valid") throw Error(chart.kind)
  expect(chart.threshold).toBe(1)
  expect(chart.total).toBe("0,5")
  expect(chart.rows.map((r) => r.cumulative)).toEqual([0.8, 1])
})

test("rejects negative values, ambiguous columns, empty totals and unreadable charts", () => {
  expect(analyze(" ", "", "en").kind).toBe("empty")
  expect(analyze("A:0", "", "en").kind).toBe("zero")
  for (const bad of ["A: -1", ":1", "B:2:3", "C:abc", "D:0.12345"]) {
    expect(analyze("A:1\n" + bad, "", "en")).toEqual({
      kind: "invalid",
      line: 2,
    })
  }
  for (const text of [
    "x".repeat(5001),
    "x".repeat(31) + ":1",
    "a:2\n".repeat(13),
  ]) {
    expect(analyze(text, "", "en").kind).toBe("limit")
  }
  expect(analyze("a:1", "x".repeat(46), "en").kind).toBe("limit")
})
