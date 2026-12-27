import { expect, it } from "vitest"
import { analyze, example } from "./friedman"

it("matches SciPy for complete blocks with ties", () => {
  expect(analyze(example, "en")).toMatchObject({
    sums: [13.5, 25, 33.5],
    n: 12,
    df: 2,
    q: expect.closeTo(17.52173913043477, 12),
    p: expect.closeTo(0.00015674824648421548, 14),
    w: expect.closeTo(0.7300724637681154, 13),
    small: true,
  })
})
it("preserves precise within-row order and average ranks", () => {
  const a = "100000000000000000000000000000"
  expect(
    analyze(`１,５；2,5；2,5\r\n\n${a}1\t${a}2\t${a}2`, "de")
  ).toMatchObject({ q: 4, w: 1, sums: [2, 5, 5] })
  expect(analyze("1 2 3\n3 2 1", "en")).toMatchObject({ q: 0, w: 0, p: 1 })
  expect(analyze("0 0 0\n".repeat(3332) + "1 2 3", "en")).toMatchObject({
    q: 2,
    w: 1 / 3333,
  })
})
it("keeps incomplete rows from silently changing matches", () => {
  for (const row of ["1;2", "1;;3", "1;2;3;4", "\t\t", "\t2\t3", "1\t2\t"])
    expect(analyze("1 2 3\n\n" + row, "en")).toEqual({
      error: "incomplete",
      row: 3,
    })
  expect(analyze("1 2 3\n4 5 1e2", "en")).toEqual({
    error: "invalid",
    row: 2,
    column: 3,
  })
})
it("bounds work and warns for either small dimension", () => {
  for (const s of [
    " ".repeat(256001),
    "1 ".repeat(21),
    "1 2 3\n".repeat(3334),
    "1".repeat(33),
  ])
    expect(analyze(s, "en").error).toBe("limit")
  const line = "1 2 3 4 5 6 7\n"
  expect(analyze(line.repeat(10), "en")).toMatchObject({ small: true })
  expect(analyze(line.repeat(11), "en")).toMatchObject({ small: false })
})

it("counts fully tied rows for W but excludes them from the sample size warning", () => {
  const varied = "1 2 3 4 5 6 7\n"
  const tied = "0 0 0 0 0 0 0\n"
  expect(analyze(tied.repeat(10) + varied, "en")).toMatchObject({
    n: 11,
    q: 6,
    w: 1 / 11,
    small: true,
  })
  expect(analyze(varied.repeat(10) + tied, "en")).toMatchObject({ small: true })
  expect(analyze(varied.repeat(11) + tied, "en")).toMatchObject({
    small: false,
  })
})
