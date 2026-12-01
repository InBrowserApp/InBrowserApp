import { expect, test } from "vitest"

import { calculateChange } from "./change"

test.each([
  ["100", "125", "25", "0.25", "increase", false],
  ["125", "100", "-25", "-0.2", "decrease", false],
  ["-20", "-10", "10", "0.5", "increase", true],
  ["-20", "-30", "-10", "-0.5", "decrease", true],
  ["-20", "10", "30", "1.5", "increase", true],
  ["-20", "-20", "0", "0", "unchanged", true],
  ["20", "20", "0", "0", "unchanged", false],
  ["0", "10", "10", undefined, "increase", false],
  ["-0", "0", "0", undefined, "unchanged", false],
])(
  "%s to %s has a signed difference and relative change",
  (start, end, difference, ratio, direction, negativeBase) => {
    const result = calculateChange(start, end)
    expect(result.difference.toString()).toBe(difference)
    expect(result.ratio?.toString()).toBe(ratio)
    expect(result.direction).toBe(direction)
    expect(result.negativeBase).toBe(negativeBase)
  }
)

test("subtracts precisely on either side of binary floating-point spacing", () => {
  const result = calculateChange(
    "9007199254740992.00000001",
    "9007199254740992"
  )
  expect(result.difference.toString()).toBe("-1e-8")
  expect(result.direction).toBe("decrease")
  expect(calculateChange("1e-300", "1e308").ratio?.isFinite()).toBe(true)
})
