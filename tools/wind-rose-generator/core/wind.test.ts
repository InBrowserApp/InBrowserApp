import { expect, test } from "vitest"
import { summarize, example, defaults, frequency } from "./wind"

function valid(data: string, sectors = 8, limits = defaults, lang = "en") {
  const rose = summarize(data, lang, sectors, limits)
  if (rose.kind !== "valid") throw Error(rose.kind)
  return rose
}

test("counts speed bands independently while keeping calms in the denominator", () => {
  const rose = valid(example)
  expect(rose).toMatchObject({ count: 20, calm: 2, step: 5, totals: [7, 7, 4] })
  expect(rose.rows[6]).toEqual({
    name: "W",
    degrees: 270,
    bands: [1, 2, 2],
    count: 5,
  })
  expect(frequency("en")(rose.rows[6]!.count, rose.count)).toBe("25%")
  expect(frequency("en")(1, 32)).toBe("3.13%")
})

test("assigns each exact boundary clockwise and wraps around north", () => {
  for (const n of [8, 16]) {
    for (let i = 0; i < n; i++) {
      const edge = ((i + 0.5) * 360) / n
      const rose = valid(
        (edge - 0.001).toFixed(3) +
          ";1\n" +
          edge +
          ";3\n" +
          (edge + 0.001).toFixed(3) +
          ";6",
        n
      )
      expect(rose.rows[i]!.bands).toEqual([1, 0, 0])
      expect(rose.rows[(i + 1) % n]!.bands).toEqual([0, 1, 1])
    }
    expect(valid("0;1\n360;2\n359.999;6", n).rows[0]!.count).toBe(3)
  }
})

test("accepts localized decimals, empty directions only for calms and zero as a special cutoff", () => {
  const rose = valid(
    ";0,1\n22,5\t0,5\n360;1,2\n0;2,5",
    16,
    ["0,5", "1,2", "2,5"],
    "de"
  )
  expect(rose.calm).toBe(1)
  expect(rose.rows[1]!.bands).toEqual([1, 0, 0])
  expect(rose.ranges).toEqual(["0,5 ≤ v < 1,2", "1,2 ≤ v < 2,5", "v ≥ 2,5"])
  expect(valid(";0\n0;0.001\n30;9999", 8, ["0", "1", "3"])).toMatchObject({
    calm: 1,
    calmRange: "v = 0",
    totals: [1, 0, 1],
  })
  expect(valid(";0\n;0.999")).toMatchObject({ step: 20, calm: 2 })
})

test("reports the physical line and rejects invalid thresholds, missing components and excessive input", () => {
  for (const line of [
    "1;",
    ";1",
    "361;2",
    "-1;2",
    "270;-1",
    "1;9999.001",
    "1;2;3",
    "1,2",
    "0;1.0001",
    "0;1e2",
    "bad;0",
    "1,000;0",
  ]) {
    expect(summarize("0;2\r\n\n" + line, "en", 8, defaults)).toEqual({
      kind: "invalid",
      line: 3,
    })
  }
  for (const limits of [
    ["0", "0", "1"],
    ["1", "3", "3"],
    ["", "1", "3"],
    ["1", "", "6"],
    ["0", "1", "10000"],
  ]) {
    expect(summarize(example, "en", 8, limits).kind).toBe("order")
  }
  expect(summarize("\n ", "en", 8, defaults).kind).toBe("empty")
  expect(valid("120;2\n".repeat(10000)).count).toBe(10000)
  for (const input of [";0\n".repeat(10001), " ".repeat(300001)])
    expect(summarize(input, "en", 8, defaults).kind).toBe("limit")
})
