import { expect, it } from "vitest"
import { compare, read, example } from "./ranks"
const data = (s: string) => read(s, "en").values!
it("counts all 252 assignments for the example", () => {
  const r = compare(data(example.a), data(example.b))!
  expect(r).toEqual({
    u: 24,
    other: 1,
    less: 251 / 252,
    greater: 2 / 252,
    p: 4 / 252,
    effect: 0.92,
    approximate: false,
  })
})
it("counts tied observations separately and includes the observed sum in both tails", () => {
  const r = compare(data("1 1"), data("1 2"))!
  expect(r.less).toBe(0.5)
  expect(r.greater).toBe(1)
  expect(r.p).toBe(1)
  expect(r.u).toBe(1)
  expect(r.effect).toBe(-0.5)
  expect(compare(data("2 2"), data("2 2"))).toBeUndefined()
})
it("stays exact at the boundary and corrects ties above it", () => {
  const a = data("1 ".repeat(20)),
    b = data("2 ".repeat(20))
  expect(compare(a, b)!.p).toBe(2 / 137846528820)
  const r = compare(a, [...b, a[0]!])!
  expect(r.approximate).toBe(true)
  expect(r.less).toBeCloseTo(9.372342252032633e-10, 18)
})
it("keeps distinct decimals, localized separators and full-width digits", () => {
  expect(
    compare(
      read("１,２； 1,3\n1,45;", "de").values!,
      data("1.2\t1.2000000000000000001")
    )!.u
  ).toBe(4.5)
})
it("locates invalid values without discarding other measurements", () => {
  expect(read("  ", "en")).toEqual({})
  expect(read("1", "en").error).toBe("size")
  expect(read("1 ".repeat(5001), "en").error).toBe("size")
  for (const s of ["1,000", "1\u202f000", "N/A", "1e3"])
    expect(read("5 " + s, "en").index).toBe(2)
})
