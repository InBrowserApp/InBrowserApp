import { expect, test } from "vitest"
import { analyze, example } from "./agreement"

function valid(text: string, reverse = false, lang = "en") {
  const result = analyze(text, lang, reverse)
  if (result.error) throw Error(result.error)
  return result
}
test("estimates sample SD and agreement limits, preserving source lines in both directions", () => {
  const r = valid("\n" + example)
  expect(r).toMatchObject({ bias: 1, sd: 2, lower: -2.92, upper: 4.92 })
  expect(r.points[0]).toMatchObject({ mean: 20.5, difference: 1, line: 2 })
  expect(r.outside).toEqual([
    { a: 74, b: 68, line: 11, mean: 71, difference: 6, outside: true },
  ])
  const reversed = valid(example, true)
  expect(reversed).toMatchObject({ bias: -1, sd: 2, lower: -4.92, upper: 2.92 })
  expect(reversed.outside[0]).toMatchObject({
    line: 10,
    mean: 71,
    difference: -6,
    a: 74,
    b: 68,
  })
})
test("keeps exact boundary values inside and resolves tiny changes on a large offset", () => {
  const sample = (last: number) =>
    [-24, -24, -12, 1, 4, 6, last]
      .map((v) => ((90000000000 + v) / 10000).toFixed(4) + " 0")
      .join("\n")
  for (const reverse of [true, false]) {
    const r = valid(sample(49), reverse)
    expect(r.sd).toBe(0.0025)
    expect(r.outside).toHaveLength(0)
    expect(valid(sample(50), reverse).outside[0]!.line).toBe(7)
  }
})
test("supports localized cells, repeated differences and full-width characters", () => {
  for (const [lang, text] of [
    ["de", "−0,2;0,3\r0,5 1"],
    ["ja", "－０．２；０．３\n０．５　１"],
    ["ar", "−٠٫٢؛٠٫٣\n٠٫٥ ١"],
  ] as const) {
    const r = valid(text, false, lang)
    expect(r).toMatchObject({
      bias: -0.5,
      lower: -0.5,
      upper: -0.5,
      sd: 0,
      outside: [],
    })
    expect(r.points[0]!.mean).toBe(0.05)
  }
})
test("does not shift incomplete rows or split thousands separators", () => {
  for (const row of [
    "\t3",
    "2\t",
    " \t ",
    "1\t\t2",
    "3 4 5",
    "1;",
    "1",
    "A B",
    "1e3 2",
    "1 0.00001",
    "10000000 2",
    "1\u202f234,5 2",
    "1\u00a0234,5",
  ]) {
    expect(analyze("1 2\r\n\r\n" + row + "\n3 4", "fr", false)).toEqual({
      error: "invalid",
      row: 3,
    })
  }
  expect(analyze("  \n", "en", false).error).toBe("empty")
  expect(analyze("1 2", "en", false).error).toBe("few")
  expect(valid("1 2\n".repeat(2000)).points).toHaveLength(2000)
  for (const text of [" ".repeat(100001), "1 2\n".repeat(2001)])
    expect(analyze(text, "en", false).error).toBe("limit")
})
