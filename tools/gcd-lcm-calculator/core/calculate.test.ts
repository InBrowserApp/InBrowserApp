import { expect, test } from "vitest"
import { calculate } from "./calculate"

test("uses the factor of the running multiple for each new LCM", () => {
  const result = calculate("12, 18, 24")
  expect(result).toMatchObject({
    gcd: 6n,
    lcm: 72n,
    steps: [
      {
        previousGcd: 12n,
        previousLcm: 12n,
        next: 18n,
        gcd: 6n,
        divisor: 6n,
        lcm: 36n,
      },
      {
        previousGcd: 6n,
        previousLcm: 36n,
        next: 24n,
        gcd: 6n,
        divisor: 12n,
        lcm: 72n,
      },
    ],
  })
})

test.each([
  ["0,0", 0n, 0n],
  ["-18\t0\n−12", 6n, 0n],
  ["0 +18", 18n, 0n],
  ["\u061c-١٢،۱۸; ३६\n๖", 6n, 36n],
  ["＋０７、－７，7；7", 7n, 7n],
  ["23 31 7", 1n, 4991n],
  ["9007199254740993 2", 1n, 18014398509481986n],
])("finds exact results for %s", (text, gcd, lcm) => {
  expect(calculate(text)).toMatchObject({ kind: "valid", gcd, lcm })
})

test("preserves the position of the first non-integer and never drops data silently", () => {
  for (const text of ["", "1,", "\t,،;\n"])
    expect(calculate(text).kind).toBe("incomplete")
  for (const text of ["1.5", "4e2", "-", "3/4", "0x20", "2²", "2a"])
    expect(calculate("12,  18\n" + text + ",24")).toEqual({
      kind: "invalid",
      index: 3,
    })
  const long = "1 " + "9".repeat(2046)
  expect(calculate(long)).toMatchObject({ lcm: BigInt("9".repeat(2046)) })
  expect(calculate(long + "9").kind).toBe("tooLong")
})
