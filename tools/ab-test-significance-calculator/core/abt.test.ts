import { test, expect } from "vitest"
import { calculate, compare, example, blank } from "./abt"

test("tests both directions while keeping the baseline for relative change", () => {
  const r = compare(1000, 100, 1000, 120)
  expect(r.difference).toBe(0.02)
  expect(r.lift).toBe(0.2)
  expect(r.test?.p).toBeCloseTo(0.15291778186394606, 14)
  const reverse = compare(1000, 120, 1000, 100)
  expect(reverse.test?.z).toBe(-r.test!.z)
  expect(reverse.test?.p).toBe(r.test?.p)
  expect(reverse.lift).toBeCloseTo(-1 / 6)
  expect(compare(100, 10, 200, 20).test).toEqual({ p: 1, z: 0 })
})
test("requires 10 successes and failures per arm", () => {
  for (const x of [9, 91]) {
    expect(compare(100, x, 100, 50).test).toBeNull()
    expect(compare(100, 50, 100, x).test).toBeNull()
  }
  expect(compare(100, 10, 10000, 549).test).toBeNull()
  expect(compare(10000, 9451, 100, 90).test).toBeNull()
  expect(compare(100, 11, 10000, 999).test).not.toBeNull()
  expect(compare(20, 10, 20, 10).test?.p).toBe(1)
  expect(compare(10, 0, 10, 1).lift).toBeNull()
})
test("keeps integer counts and accepts localized digits", () => {
  for (const nA of ["-1", "1.5", "1,000", "1e3", "50000001", "abc"])
    expect(calculate({ ...example, nA }, "en").error).toBe("count")
  expect(calculate({ ...example, nA: "0" }, "en").error).toBe("positive")
  expect(calculate({ ...example, xB: "1001" }, "en").error).toBe("excess")
  expect(calculate({ ...example, nA: "١٠٠٠" }, "ar").result?.rateA).toBe(0.1)
  expect(calculate(blank, "en")).toEqual({})
  expect(calculate({ ...blank, xB: "1" }, "en")).toEqual({})
  expect(calculate({ ...example, nB: "50000000" }, "en").result?.rateB).toBe(
    120 / 50000000
  )
})
