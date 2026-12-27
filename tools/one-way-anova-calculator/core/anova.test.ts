import { assert, expect, it } from "vitest"
import { analyze, example } from "./anova"

it("reproduces the worked example with the right tail of F(2, 6)", () => {
  expect(analyze(example, "en")).toMatchObject({
    f: 12,
    p: expect.closeTo(0.008, 13),
    between: 24,
    within: 6,
    msWithin: 1,
    msBetween: 12,
    df1: 2,
    df2: 6,
    eta: 0.8,
  })
})

it("preserves gaps and unequal group sizes when pasting from a localized spreadsheet", () => {
  const result = analyze("１,５\t2,5\t\r\n\n\t4,5\t7,5\n3,5\t3,5\t9,5", "de")
  expect(result).toMatchObject({
    summary: [
      { count: 2, mean: "2.5", sd: Math.SQRT2 },
      { count: 3, mean: "3.5", sd: 1 },
      { count: 2, mean: "8.5", sd: Math.SQRT2 },
    ],
    df1: 2,
    df2: 4,
    within: 6,
  })
  expect(analyze("−2；0\n0؛-2", "en")).toMatchObject({ f: 0, p: 1, eta: 0 })
})

it("retains variation under large translations and changes of scale", () => {
  const offset = 10n ** 30n
  const moved = example.replace(/\d/g, (d) => (offset + BigInt(d)).toString())
  expect(analyze(moved, "en")).toMatchObject({ f: 12, within: 6 })
  const scaled = example.replace(/\d/g, (d) => "0." + "0".repeat(29) + d)
  expect(analyze(scaled, "en")).toMatchObject({ f: expect.closeTo(12, 12) })
})

it("reports the original cell and rejects incomplete or constant samples", () => {
  for (const text of ["1,000", "inf", "1e4", "12px"])
    expect(analyze("1 2\n\n\t" + text, "en")).toEqual({
      error: "invalid",
      row: 3,
      column: 2,
    })
  for (const text of ["1\n2", "1 2\n3", "1;;2\n3;;4"])
    expect(analyze(text, "en").error).toBe("few")
  expect(analyze("1 2\n1 2", "en").error).toBe("constant")
  expect(analyze("1 2\n1 3", "en").error).toBeUndefined()
})
it("caps rows by total observations and bounds field and input sizes", () => {
  expect(analyze("1 2\n3 4\n".repeat(2500), "en")).toMatchObject({ df2: 9998 })
  for (const text of [
    " ".repeat(256001),
    "1".repeat(33),
    "1 ".repeat(21),
    "1 2\n".repeat(5001),
  ])
    expect(analyze(text, "en").error).toBe("limit")
})

it("uses the same rounding for equal means and preserves their order for close groups", () => {
  const equal = analyze("0\t0\n0\t0\n0\t0.5\n0\n0\n1", "en")
  assert(!equal.error)
  expect(equal.f).toBe(0)
  expect(equal.summary[0]!.mean).toBe(equal.summary[1]!.mean)
  const close = analyze("0\t0\n0\t0\n1\t0.999999999999999", "en")
  assert(!close.error)
  expect(Number(close.summary[0]!.mean)).toBeGreaterThan(
    Number(close.summary[1]!.mean)
  )
})
