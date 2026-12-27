import { it, expect } from "vitest"
import { range } from "./counts"
import { analyze, fisher } from "./fisher"

it("includes tables tied with the observed weight and both inclusive tails", () => {
  expect(fisher(1, 9, 11, 3)).toEqual({
    two: 7462n,
    less: 3731n,
    greater: 2704065n,
    sum: 2704156n,
    odds: 1 / 33,
    total: 24,
  })
  expect(fisher(0, 2, 2, 0)).toEqual({
    two: 2n,
    less: 1n,
    greater: 6n,
    sum: 6n,
    odds: 0,
    total: 4,
  })
})
it("swapping rows exchanges tails and inverts the odds ratio", () => {
  const a = fisher(6, 2, 1, 4)
  const b = fisher(1, 4, 6, 2)
  expect(a.two).toBe(b.two)
  expect(a.less).toBe(b.greater)
  expect(a.odds * b.odds).toBe(1)
  expect(a.two).not.toBe(2n * a.greater)
})
it("recognizes local digits and rejects fractional or grouped counts and zero margins", () => {
  expect(analyze([" ١ ", "９", "۱۱", "३"]).result).toEqual(fisher(1, 9, 11, 3))
  for (const n of ["1.0", "-1", "1,5", "1e2", "1 000"])
    expect(analyze(["1", n, "0", "3"])).toEqual({
      error: "invalid",
      invalid: 1,
    })
  for (const cells of [
    ["0", "0", "1", "1"],
    ["0", "1", "0", "1"],
  ])
    expect(analyze(cells).error).toBe("margin")
  expect(analyze(["9999", "2", "", ""]).error).toBe("limit")
  for (const n of ["9999", "10001"])
    expect(analyze([n, "1", "1", "1"]).error).toBe("limit")
})
it("keeps missing cells distinct from zero when parsing spreadsheets", () => {
  expect(range("1\t\r\n0\t3\r\n")).toEqual(["1", "", "0", "3"])
  expect(range(" 1  9\n11 3 ")).toEqual(["1", "9", "11", "3"])
  expect(range("1\t2\t3\n1\t2")).toBeUndefined()
  expect(range("1\t2")).toBeUndefined()
})
