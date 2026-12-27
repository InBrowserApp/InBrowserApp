import { expect, it } from "vitest"
import { analyze, example } from "./kruskal"

it("uses pooled midranks and the tie-corrected chi-square upper tail", () => {
  expect(analyze(example, "en")).toMatchObject({
    h: expect.closeTo(10.505072463768112, 12),
    df: 2,
    p: expect.closeTo(0.00523422633870407, 13),
    small: false,
    summary: [
      { count: 5, mean: 3.4, sum: 17 },
      { count: 5, mean: 8.1, sum: 40.5 },
      { count: 5, mean: 12.5, sum: 62.5 },
    ],
  })
})
it("leaves gaps in their columns and warns for small unequal samples", () => {
  expect(
    analyze("１,５\t2,5\t\r\n\t4,5\t7,5\n3,5\t3,5\t9,5", "de")
  ).toMatchObject({
    h: expect.closeTo(4.227272727272725, 12),
    p: expect.closeTo(0.12079790170350721, 12),
    small: true,
    summary: [
      { count: 2, sum: 4.5 },
      { count: 3, sum: 10.5 },
      { count: 2, sum: 13 },
    ],
  })
})
it("distinguishes very close values and equal rank sums from identical observations", () => {
  const base = 10n ** 30n
  expect(
    analyze(
      example.replace(/\d/g, (d) => String(base + BigInt(d))),
      "en"
    )
  ).toEqual(analyze(example, "en"))
  expect(analyze("1 2\n2 1", "en")).toMatchObject({ h: 0, p: 1 })
  expect(analyze("-1;−1\n-1.0;-1.00", "en").error).toBe("constant")
  expect(analyze("1 1\n".repeat(4999) + "1 2", "en")).toMatchObject({
    h: expect.closeTo(1, 12),
    df: 1,
  })
})
