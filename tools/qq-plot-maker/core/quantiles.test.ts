import { expect, test } from "vitest"
import { compare, parse, example } from "./quantiles"

function sorted(values: string, lang = "en") {
  const result = parse(values, lang)
  if (result.kind !== "valid") throw Error(result.kind)
  return result.sorted
}
test("uses R plotting positions on both sides of the small-sample cutoff", () => {
  const normal = compare(sorted(example.a))
  expect(normal.points[0]!.x).toBeCloseTo(-1.4941549086209047, 12)
  expect(normal.points[4]).toEqual({
    x: 0,
    y: 6,
    reference: 6,
    probability: 0.5,
  })
  expect(normal.points.at(-1)!.reference).toBeCloseTo(10.430474764625, 10)
  expect(normal.line![0]).toBeCloseTo(-1.34897950039, 10)
  expect(normal.line![1]).toBe(2)
  for (const n of [10, 11]) {
    const plot = compare(
      sorted(Array.from({ length: n }, (_, i) => i).join(" "))
    )
    expect(plot.points[0]!.probability).toBeCloseTo(
      n === 10 ? 5 / 82 : 1 / 22,
      14
    )
  }
})
test("interpolates the longer series at the shorter ranks in either order and keeps the scales equal", () => {
  const a = sorted(example.a),
    b = sorted(example.b)
  const ab = compare(a, b)
  expect(ab.x).toEqual(ab.y)
  expect(ab.points[1]).toEqual({
    probability: 0.2,
    x: 3.6,
    y: 4,
    reference: 3.6,
  })
  expect(ab.points.at(-1)).toMatchObject({ x: 15, y: 10 })
  expect(compare(b, a).points.map((p) => [p.y, p.x])).toEqual(
    ab.points.map((p) => [p.x, p.y])
  )
  expect(compare(a, a).points.every((p) => p.x === p.y)).toBe(true)
})
test("handles ties, collapsed quartiles and very close values", () => {
  const a = sorted("1 1 1 1 10")
  expect(compare(a).line).toBeNull()
  const flat = sorted("1 1")
  expect(compare(flat).y).toEqual([0, 2])
  expect(compare(flat, flat).line).toEqual([0, 0, 2, 2])
  const close = sorted("9999999.9999;9999999.9997;9999999.9998")
  expect(compare(close).points[1]!.reference).toBeCloseTo(9999999.9998, 7)
})
test("does not split grouped numbers into extra observations on paste", () => {
  for (const [lang, space] of [
    ["fr", "\u202f"],
    ["ru", "\u00a0"],
  ] as const) {
    expect(
      parse("3,5\n1" + space + "234,56\n2" + space + "345,67", lang)
    ).toEqual({
      kind: "invalid",
      index: 2,
    })
    expect(sorted("3,5 1234,56\n2345,67", lang)).toEqual([
      35000, 12345600, 23456700,
    ])
  }
  expect(sorted("2\u30003；4")).toEqual([20000, 30000, 40000])
})
test("parses local decimals and reports invalid values by position", () => {
  expect(sorted("1,25;−0,5\n0\t2", "de")).toEqual([-5000, 0, 12500, 20000])
  expect(sorted("١٫٢٥؛٤", "ar")).toEqual([12500, 40000])
  for (const bad of ["1e2", "10000000", "-1.00001", "1,000", "NaN"]) {
    expect(parse("  0 ; 1 \n" + bad, "en")).toEqual({
      kind: "invalid",
      index: 3,
    })
  }
  expect(parse("1", "en").kind).toBe("empty")
  expect(sorted("1 ".repeat(2000))).toHaveLength(2000)
  for (const value of ["x".repeat(50001), "1 ".repeat(2001)])
    expect(parse(value, "en").kind).toBe("limit")
})
