import { expect, test } from "vitest"
import { calculate, type Input } from "./triangle"

const run = (data: Partial<Input>, lang = "en") =>
  calculate({ a: "", b: "", c: "", alpha: "", beta: "", ...data }, lang)
const a = "3",
  b = "4",
  c = "5",
  alpha = "36.869897645844",
  beta = "53.130102354156"
test.each([
  { a, b },
  { a, c },
  { b, c },
  { a, alpha },
  { a, beta },
  { b, alpha },
  { b, beta },
  { c, alpha },
  { c, beta },
])("solves a 3-4-5 triangle from %j", (data) => {
  const { result } = run(data)
  const expected = {
    a: 3,
    b: 4,
    c: 5,
    alpha: Number(alpha),
    beta: Number(beta),
    area: 6,
    perimeter: 12,
  }
  for (const [key, n] of Object.entries(expected))
    expect(result![key as keyof typeof expected].toNumber()).toBeCloseTo(n, 10)
})

test("preserves small differences and very small angles", () => {
  const narrow = run({ a: "9999999999999998", c: "9999999999999999" }).result!
  expect(narrow.b.toNumber()).toBeCloseTo(141421356.2373095, 6)
  expect(
    run({ b: "1", alpha: "89.9999999999999" })
      .result!.a.toSignificantDigits(8)
      .toString()
  ).toBe("572957800000000")
  expect(
    run({ a: "0.00000000000001", b: "1000000000000000" }).result!.alpha.gt(0)
  ).toBe(true)
})
test("reads localized decimals, native digits and decimal points", () => {
  for (const [v, lang] of [
    ["3,5", "de"],
    ["3.5", "de"],
    ["٣٫٥", "ar"],
  ] as const)
    expect(run({ a: v, b }, lang).result!.area.eq(7)).toBe(true)
})
test.each([
  [{}, undefined],
  [{ a }, undefined],
  [{ a, b, c }, "excess"],
  [{ alpha, beta }, "needSide"],
  [{ a, c: "3" }, "longest"],
  [{ b, c: "1" }, "longest"],
  [{ a: "-1" }, "invalid"],
  [{ b: "0" }, "invalid"],
  [{ c: "1e2" }, "invalid"],
  [{ a: "12345678901234567" }, "invalid"],
  [{ a: "1,234" }, "invalid"],
  [{ a: "abc" }, "invalid"],
  [{ alpha: "90" }, "angle"],
  [{ beta: "0" }, "angle"],
] as const)("rejects or waits for %j", (data, error) =>
  expect(run(data).error).toBe(error)
)
