import { expect, it } from "vitest"
import { analyze, example, formatResult } from "./paired"

function valid(text: string, lang = "en") {
  const r = analyze(text, lang)
  if (r.error) throw Error(r.error)
  return r
}

it("matches the worked example and preserves inference when columns reverse", () => {
  const r = valid(example)
  expect(r).toMatchObject({ mean: 2, sd: 2, df: 7, pairs: 8 })
  expect(r.t).toBeCloseTo(Math.sqrt(8), 12)
  expect(r.p).toBeCloseTo(0.025463561683239266, 12)
  expect(r.low).toBeCloseTo(0.3279581567405774, 10)
  expect(r.high).toBeCloseTo(3.6720418432594224, 10)
  const reversed = valid(
    example
      .split("\n")
      .map((row) => row.split("\t").reverse().join(" "))
      .join("\r\n")
  )
  expect(reversed).toMatchObject({
    mean: -r.mean,
    t: -r.t,
    low: -r.high,
    high: -r.low,
    p: r.p,
  })
})

it("retains small changes at high offsets and supports local decimal notation", () => {
  const r = valid(
    "9007199254740992.02 9007199254740992.03\n9007199254740992.06 9007199254740992.05"
  )
  expect(r.mean).toBe(0)
  expect(r.p).toBe(1)
  expect(r.sd).toBeCloseTo(Math.SQRT2 / 100, 15)
  expect(valid("−1,01;-1\n0,02;0,01", "de")).toEqual(r)
  expect(valid("１．００　１．０１\r２；１．９９", "ja")).toEqual(r)
  expect(valid("٠؛٠٫٠١\n٠ −٠٫٠١", "ar")).toEqual(r)
})

it("identifies broken pairs without silently shifting observations", () => {
  for (const row of [
    "\t2",
    "3\t",
    "3\t\t1",
    "3;1;",
    "3 1 2",
    "3",
    "\t",
    "NaN 2",
    "3e2 2",
    "2,300 2",
  ]) {
    expect(analyze("1 2\n\n" + row + "\n2 3", "en")).toEqual({
      error: "invalid",
      row: 3,
    })
  }
  expect(analyze(" \n", "en").error).toBe("empty")
  expect(analyze("1 2", "en").error).toBe("few")
  expect(analyze("1.1 1.2\n2.3 2.4", "en").error).toBe("constant")
  expect(analyze("0 1\n0 1.00000000000000000001", "en").error).toBe("precision")
  for (const text of [
    "1 2\n".repeat(5001),
    "1".repeat(33) + " 0",
    " ".repeat(256001),
  ])
    expect(analyze(text, "en").error).toBe("limit")
})

it("keeps small probabilities and close thresholds distinguishable", () => {
  const r = valid("0 1\n0 2\n".repeat(2500))
  expect(formatResult(r, "en").p).toBe("< 1E-12")
  expect(formatResult({ ...r, p: 0.050000001 }, "en").p).toBe("0.050000001")
  expect(formatResult(valid("0 -1\n0 1"), "en").mean).toBe("0")
  expect(
    formatResult(valid("0 1000000000000\n0 1100000000000"), "en").mean
  ).toBe("1.05E12")
})
