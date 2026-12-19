import { expect, test } from "vitest"
import { calculate, blank, type Input } from "./tria"
const solve = (data: Partial<Input>) => calculate({ ...blank, ...data }, "en")
test("rejects incomplete, overspecified and impossible measurements", () => {
  expect(solve({ a: "1" })).toEqual({})
  expect(solve({ a: "1e2" }).error).toBe("invalid")
  expect(solve({ a: "12345678901234567" }).error).toBe("invalid")
  expect(solve({ a: "0" }).error).toBe("invalid")
  expect(solve({ C: "180" }).error).toBe("angle")
  expect(solve({ A: "30", B: "60", C: "90" }).error).toBe("needSide")
  expect(solve({ a: "1", B: "60", C: "120" }).error).toBe("sum")
  expect(solve({ a: "3", b: "4", c: "5", C: "90" }).error).toBe("excess")
  expect(solve({ a: "3", b: "4", c: "7" }).error).toBe("inequality")
})
test.each([
  { a: "3", b: "4", c: "5" },
  { a: "3", b: "4", C: "90" },
  { a: "3", C: "90", c: "5" },
])("solves the 3-4-5 triangle %o", (data) => {
  const t = solve(data).results![0]!
  expect(t.C.toNumber()).toBeCloseTo(90)
  expect(t.perimeter.toNumber()).toBeCloseTo(12)
  expect(t.area.toNumber()).toBeCloseTo(6)
})
test("scales from either adjacent or opposite angles", () => {
  for (const data of [
    { A: "30", B: "60" },
    { B: "60", C: "90" },
  ]) {
    const t = calculate({ ...blank, ...data, a: "2,5" }, "de").results![0]!
    expect(t.c.toNumber()).toBeCloseTo(5)
  }
})
test("distinguishes the SSA tangent from its neighbors", () => {
  const count = (a: string, A = "30") =>
    solve({ a, b: "10", A }).results?.length ?? 0
  expect(count("4.99999999999999")).toBe(0)
  expect(count("5")).toBe(1)
  expect(count("5.00000000000001")).toBe(2)
  expect(count("10")).toBe(1)
  expect(count("10", "90")).toBe(0)
  expect(count("10", "120")).toBe(0)
  expect(count("11", "120")).toBe(1)
})
test("retains small positive areas near the input limits", () => {
  const t = solve({
    b: "9999999999999999",
    c: ".000000000000001",
    A: ".000000000000001",
  }).results![0]!
  expect(t.area.toNumber() / (Math.PI / 36e15)).toBeCloseTo(1, 10)
})
test("matches angle C to its opposite side for both solutions", () => {
  const triangles = solve({ b: "10", c: "7", C: "30" }).results!
  expect(triangles).toHaveLength(2)
  expect(triangles[0]!.a.toNumber()).toBeCloseTo(13.5592335, 6)
  expect(triangles[1]!.a.toNumber()).toBeCloseTo(3.76127455, 6)
})
