import { expect, it } from "vitest"
import { analyze, example } from "./signed"

it("uses midranks after dropping zeros and includes as-extreme sign assignments", () => {
  const result = analyze(example, "en")
  expect(result).toEqual({
    pairs: 8,
    used: 7,
    zeros: 1,
    w: 1.5,
    positive: 26.5,
    negative: 1.5,
    p: 6 / 128,
    method: "exact",
  })
  const reversed = example
    .split("\n")
    .map((line) => line.split("\t").reverse().join(" "))
    .join("\n")
  expect(analyze(reversed, "en")).toEqual({
    ...result,
    positive: 1.5,
    negative: 26.5,
  })
})

it("preserves ties between decimal changes at very different offsets", () => {
  expect(
    analyze("0,2 0,3\n9007199254740992,1 9007199254740992", "de")
  ).toMatchObject({ positive: 1.5, negative: 1.5, p: 1 })
})

it("selects the method by nonzero count and corrects the variance for ties", () => {
  expect(analyze("0 0\n" + "0 1\n".repeat(50), "en")).toMatchObject({
    method: "exact",
    p: 2 ** -49,
  })
  const large = analyze("0 1\n".repeat(31) + "0 -1\n".repeat(20), "en")
  expect(large).toMatchObject({ method: "approx", w: 520 })
  expect(large).toMatchObject({ p: expect.closeTo(0.12480289058887789, 14) })
  expect(analyze("0 1\n0 -1\n".repeat(2500), "en")).toMatchObject({ p: 1 })
})
