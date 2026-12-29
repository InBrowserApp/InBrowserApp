import { expect, it } from "vitest"
import { calculate, defaults } from "./friction"

it("uses the same contact load in all three mixed-unit calculations", () => {
  // A pound-force is exactly 0.45359237 kilogram-force.
  const units = { friction: "lbf", normal: "kgf" } as const
  const values = { friction: "2", normal: "0.45359237", coefficient: "2" }
  for (const target of ["friction", "normal", "coefficient"] as const) {
    const input = { ...values, [target]: "" }
    expect(calculate(target, input, units, "en").result).toBe(values[target])
  }
})

it("rounds once, after converting to the selected output unit", () => {
  const input = { friction: "1", normal: "", coefficient: "3" }
  const units = { friction: "lbf", normal: "mN" } as const
  expect(calculate("normal", input, units, "en").result).toBe("1482.740538")
})

it("preserves small positive forces without displaying them as zero", () => {
  const input = { friction: "", normal: "0.0000000001", coefficient: "0.025" }
  expect(calculate("friction", input, defaults, "en").result).toBe(
    "0.0000000000025"
  )
})
