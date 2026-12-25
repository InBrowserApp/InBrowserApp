import { test, expect } from "vitest"
import { layout } from "./layout"

function solve(lengths: string[], max = "2.5", closed = false, lang = "en") {
  return layout(
    { runs: lengths.map((length, id) => ({ id, length })), max, closed },
    lang
  )
}
test("counts shared corners once and joins the ends only in a loop", () => {
  expect(solve(["10", "6"]).result).toMatchObject({
    total: 16,
    posts: 8,
    spans: 7,
    runs: [
      { spacing: 2.5, marks: [0, 2.5, 5, 7.5, 10] },
      { spacing: 2, marks: [0, 2, 4, 6] },
    ],
  })
  expect(solve(["10", "6", "10", "6"], "2.5", true).result).toMatchObject({
    posts: 14,
    spans: 14,
    total: 32,
  })
  expect(solve(["1", "1"]).result?.posts).toBe(3)
})
test("requires a nondegenerate closed boundary", () => {
  for (const lengths of [["1"], ["1", "1"], ["5", "3", "2"], ["1", "1", "4"]])
    expect(solve(lengths, "2", true).loopError).toBe(true)
})
test("handles decimal boundaries without cumulative rounding", () => {
  expect(solve(["0.14", "0.141"], "0.01").result?.spans).toBe(29)
  expect(solve(["1"], "0.4").result?.runs[0]?.marks).toEqual([
    0, 0.3333, 0.6667, 1,
  ])
  expect(solve(["0.009"], "0.004").result?.runs[0]?.spacing).toBe(0.003)
  expect(solve(["0.025"], "0.0035").result).toBeUndefined()
})
test("reads localized lengths and distinguishes empty from invalid", () => {
  expect(solve(["٦"], "٢٫٥", false, "ar").result?.posts).toBe(4)
  expect(solve(["2,5"], "1,25", false, "de").result?.posts).toBe(3)
  expect(solve([""])).toEqual({ invalid: new Set() })
  expect(
    solve(["0", "-1", "1e2", "1,000", "1000001", "2.0001"], "bad").invalid
  ).toEqual(new Set(["max", "0", "1", "2", "3", "4", "5"]))
})
test("bounds the position list without truncating counts", () => {
  const r = solve(["0.1", "1000000"], "0.001").result!
  expect(r.runs[0]?.marks).toHaveLength(101)
  expect(r.runs[1]?.marks).toBeUndefined()
  expect(r.posts).toBe(1000000101)
})
