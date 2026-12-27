import { expect, test } from "vitest"
import { fraction, recipeQuantityLimit } from "@workspace/fraction-math"
import { calculate, dimensions, example } from "./size"

test("subtracts one center gap before splitting the finished span", () => {
  const { width, height } = calculate(
    { ...example.inch, width: "14", height: "26" },
    true,
    false,
    "en"
  )
  expect(width).toEqual(fraction(119n, 16n))
  expect(dimensions(width!, height!, "inch", "en")).toEqual({
    size: "7 7/16 × 27 in",
    other: "≈ 188.9125 × 685.8 mm",
  })
  expect(calculate({ ...example.mm, gap: "" }, false, true, "en")).toEqual({
    width: fraction(596n, 1n),
    height: fraction(716n, 1n),
  })
})
test("handles mixed numbers and localized decimals exactly", () => {
  const { width, height } = calculate(
    { ...example.mm, width: "600,5", height: "720 1/3" },
    true,
    true,
    "de"
  )
  expect(dimensions(width!, height!, "mm", "de").size).toBe(
    "297,25 × 716 1/3 mm"
  )
  expect(
    calculate({ ...example.inch, width: "24⅜" }, false, false, "en").width
  ).toEqual(fraction(203n, 8n))
  expect(
    dimensions(fraction(1n, 100000n), fraction(1n, 1n), "mm", "en").other
  ).toContain("3.937e-7")
})
test("rejects missing measurements, zero gaps and unusable clearances", () => {
  for (const patch of [
    { width: "1".repeat(recipeQuantityLimit + 1) },
    { height: "" },
    { clearance: "-1" },
    { gap: "0" },
    { width: "1/0" },
  ]) {
    expect(calculate({ ...example.mm, ...patch }, true, true, "en").error).toBe(
      "invalid"
    )
  }
  for (const patch of [{ width: "6" }, { height: "4" }, { gap: "600" }]) {
    expect(calculate({ ...example.mm, ...patch }, true, true, "en").error).toBe(
      "tooSmall"
    )
  }
})

test("associates errors only with the dimensions that do not fit", () => {
  const narrow = calculate({ ...example.inch, gap: "25" }, true, false, "en")
  expect(narrow.invalid?.filter(Boolean)).toEqual(["width", "gap"])
  const short = calculate({ ...example.mm, height: "4" }, false, true, "en")
  expect(short.invalid?.filter(Boolean)).toEqual(["height", "clearance"])
})
