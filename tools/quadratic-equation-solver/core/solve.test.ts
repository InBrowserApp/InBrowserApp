import { expect, test } from "vitest"
import { coefficient, solve } from "./solve"

function equation(a: string, b: string, c: string, lang = "en") {
  function read(text: string) {
    const n = coefficient(text, lang)
    if (!n || n === "invalid") throw Error(text)
    return n
  }
  return solve(read(a), read(b), read(c), lang)
}
test("distinguishes an empty field from unsupported input", () => {
  expect(coefficient("  ", "en")).toBeNull()
  for (const text of ["2x", "1e6", "12345678901234567"])
    expect(coefficient(text, "en")).toBe("invalid")
})
test("preserves a decimal double root and handles missing terms", () => {
  const answer = equation("0,1", "0,2", "0,1", "de")
  expect(answer.kind).toBe("double")
  expect(answer.roots).toEqual([{ value: "-1", approximate: false }])
  expect(answer.equation).toBe("0,1x² + 0,2x + 0,1 = 0")
  expect(equation("−1", "0", "9").equation).toBe("−x² + 9 = 0")
  expect(equation("1", "-5", "0").roots.map((r) => r.value)).toEqual(["5", "0"])
})
test("retains small roots and marks approximations", () => {
  expect(equation("1", "1000000000000000", "1").roots).toEqual([
    { value: "-1000000000000000", approximate: true },
    { value: "-0.000000000000001", approximate: true },
  ])
  expect(equation("1", "0", "-2").roots[0]!.approximate).toBe(true)
})
test("formats pure imaginary and conjugate roots", () => {
  expect(equation("1", "0", "1").roots.map((r) => r.value)).toEqual(["i", "-i"])
  expect(equation("-1", "2", "-5").roots.map((r) => r.value)).toEqual([
    "1 + 2i",
    "1 - 2i",
  ])
  expect(equation("1", "0", "2").roots[0]!.approximate).toBe(true)
  expect(equation("3", "1", "1").roots[0]!.approximate).toBe(true)
})

test("keeps nearly coincident roots distinct even after display rounding", () => {
  const answer = equation("10000000000000", "20000000000001", "10000000000001")
  expect(answer.kind).toBe("real")
  expect(answer.roots[0]!.value).toContain("+ √(1)")
  expect(answer.roots[1]!.value).toContain("− √(1)")
})
