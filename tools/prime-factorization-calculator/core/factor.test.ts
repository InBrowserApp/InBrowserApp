import { expect, test } from "vitest"
import { factor } from "./factor"

test("returns exact powers, including multi-digit exponents, and avoids repeating square-free products", () => {
  expect(factor(" ٠۳६０ ")?.product).toBe("2³ × 3² × 5")
  expect(factor("๓๖๐")?.expanded).toBe("2 × 2 × 2 × 3 × 3 × 5")
  expect(factor("549755813888")?.product).toBe("2³⁹")
  expect(factor("77")).toEqual({
    kind: "composite",
    product: "7 × 11",
    expanded: "",
    divisors: [1, 7, 11, 77],
  })
  expect(factor("999999999989")?.kind).toBe("prime")
  expect(factor("1")).toEqual({
    kind: "one",
    product: "",
    expanded: "",
    divisors: [1],
  })
})

test("matches direct enumeration including perfect squares", () => {
  for (let n = 1; n <= 500; n++) {
    const expected = Array.from({ length: n }, (_, i) => i + 1).filter(
      (i) => n % i === 0
    )
    expect(factor(String(n))?.divisors).toEqual(expected)
  }
})

test("rejects unsupported input without rounding or interpreting notation", () => {
  for (const value of [
    "",
    "000",
    "-1",
    "1.2",
    "2³",
    "1e4",
    "1,000",
    "1000000000000",
  ])
    expect(factor(value)).toBeNull()
})
