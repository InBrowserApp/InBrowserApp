import { expect, test } from "vitest"
import { calculate, examples } from "./core/seed"

test("combines new lawn and overseeding before rounding up", () => {
  const result = calculate(examples.metric, "rate", "en").result!
  expect(
    [result.fresh, result.over, result.total, result.bags, result.left].map(
      String
    )
  ).toEqual(["3", "0.75", "3.75", "2", "0.25"])
  for (const method of ["coverage", "rate"] as const) {
    const us = calculate(examples.us, method, "en").result!
    expect([us.total, us.bags, us.left].map(String)).toEqual(["2.4", "1", "0"])
  }
})
test("combines recurring fractions without buying an extra bag", () => {
  const input = {
    ...examples.metric,
    fresh: "1",
    over: "4",
    freshCover: "3",
    overCover: "6",
  }
  expect(calculate(input, "coverage", "en").result?.bags.toString()).toBe("1")
  expect(
    calculate(
      { ...input, over: "4.000001" },
      "coverage",
      "en"
    ).result?.bags.toString()
  ).toBe("2")
})
test("ignores unused areas and parses localized decimals", () => {
  const input = {
    ...examples.metric,
    bag: "２，５",
    fresh: "",
    freshRate: "x",
    over: "１００",
  }
  expect(calculate(input, "rate", "de").result?.left.toString()).toBe("1")
  expect(
    calculate(
      { ...examples.us, over: "", overCover: "" },
      "coverage",
      "en"
    ).result?.total.toString()
  ).toBe("1.2")
})
test("rejects missing inputs and malformed quantities", () => {
  for (const key of ["bag", "freshRate", "overRate"]) {
    expect(
      calculate({ ...examples.metric, [key]: "" }, "rate", "en").result
    ).toBeUndefined()
  }
  for (const key of [
    "fresh",
    "over",
    "bag",
    "freshRate",
    "overRate",
  ] as const) {
    for (const text of [
      "0",
      "-2",
      "1e2",
      "x",
      "1".repeat(26),
      "1000000000",
      "1.0000001",
    ]) {
      const r = calculate({ ...examples.metric, [key]: text }, "rate", "en")
      expect(r.invalid[key]).toBe(true)
      expect(r.result).toBeUndefined()
    }
  }
  expect(
    calculate({ ...examples.metric, fresh: "", over: "" }, "rate", "en").result
  ).toBeUndefined()
})
test("validates digit grouping using the label locale", () => {
  for (const [lang, fresh] of [
    ["en", "1,000"],
    ["de", "1.000"],
  ] as const) {
    expect(
      calculate(
        { ...examples.metric, fresh },
        "rate",
        lang
      ).result?.fresh.toString()
    ).toBe("30")
  }
  expect(
    calculate({ ...examples.metric, fresh: "1,00" }, "rate", "en").invalid.fresh
  ).toBe(true)
})
