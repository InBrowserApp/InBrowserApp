import { expect, test } from "vitest"
import { analyze, examples, formatResult, units, type Mode } from "./gini"

function result(text: string, mode: Mode = "raw", lang = "en") {
  const r = analyze(text, mode, lang)
  if (r.kind !== "valid") throw Error(r.kind)
  return r
}

test("combines equal observations and interpolates deciles inside repeated values", () => {
  const data = result(examples.raw)
  expect(data).toEqual(result(examples.grouped, "grouped"))
  expect(data).toEqual(result("10;1\n60;1\n20;1\n10;1\n0;1\n9;0", "grouped"))
  expect(data.points.map((p) => [p.count, units(p.total)])).toEqual([
    [0n, "0"],
    [1n, "0"],
    [3n, "20"],
    [4n, "40"],
    [5n, "100"],
  ])
  const display = formatResult(data, "en")
  expect(display).toMatchObject({
    coefficient: "0.52",
    index: "52",
    count: "5",
    bottom: "15%",
    top: "30%",
  })
  expect(display.rows.map((d) => d.share)).toEqual([
    "0%",
    "0%",
    "5%",
    "5%",
    "5%",
    "5%",
    "10%",
    "10%",
    "30%",
    "30%",
  ])
  expect(display.rows.at(-1)?.cumulative).toBe("100%")
})
test("agrees with direct pairwise differences for all four-value lists from zero to three", () => {
  for (let code = 0; code < 256; code++) {
    const values = [0, 1, 2, 3].map((i) => (code >> (i * 2)) & 3)
    const r = analyze(values.join(";"), "raw", "en")
    if (!code) {
      expect(r.kind).toBe("zero")
      continue
    }
    if (r.kind !== "valid") throw Error(r.kind)
    const diff = values
      .flatMap((a) => values.map((b) => Math.abs(a - b)))
      .reduce((a, b) => a + b)
    expect(r.gap * 2n).toBe(BigInt(diff) * 1000000n)
  }
})
test("preserves scale and the finite population maximum", () => {
  expect(formatResult(result("0;0;0;0;1"), "en").coefficient).toBe("0.8")
  expect(formatResult(result("3"), "en").coefficient).toBe("0")
  expect(formatResult(result("0;1;1;2;6"), "en")).toEqual(
    formatResult(result(examples.raw), "en")
  )
  const de = result("0,01\t2\r\n\r\n0,025\t1", "grouped", "de")
  expect(units(de.total)).toBe("0.045")
  expect(formatResult(de, "de").coefficient).toBe("0,222222")
  expect(result("٠٫٥；٠٫٥", "raw", "ar").total).toBe(1000000n)
})
test("keeps tiny gaps and shares distinct from exact equality or complete concentration", () => {
  const close = result("999999999999.999999;999999999999.999998")
  expect(close.gap).toBe(1n)
  expect(formatResult(close, "en").coefficient).toBe("<0.000001")
  const unequal = result(".000001;1000000000\n999999999999;1", "grouped")
  expect(unequal.points).toHaveLength(3)
  expect(formatResult(unequal, "en")).toMatchObject({
    coefficient: ">0.999999",
    index: ">99.9999",
    bottom: "<0.01%",
    top: ">99.99%",
  })
})
test("rejects invalid observations, frequencies, missing cells and excess rows", () => {
  expect(analyze("  ", "raw", "en").kind).toBe("empty")
  expect(analyze("4;0", "grouped", "en").kind).toBe("empty")
  for (const x of [
    "-2",
    "0.0000001",
    "1e4",
    "1,000",
    "1000000000000",
    "4;",
    "5;;2",
  ])
    expect(analyze("\n" + x, "raw", "en")).toEqual({ kind: "invalid", line: 2 })
  for (const x of ["4", "3;2;1", "2;1.1", "1;1000000001", "3;", "1;-1"])
    expect(analyze(x, "grouped", "en")).toEqual({ kind: "pair", line: 1 })
  for (const x of ["1".repeat(250001), Array(10001).fill(1).join("\n")])
    expect(analyze(x, "raw", "en")).toEqual({ kind: "limit" })
})
