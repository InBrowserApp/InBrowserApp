import { expect, it } from "vitest"
import { calculate, defaults } from "./gravity"

it.each([
  ["de", "5.972e24"],
  ["fr", "5,972e24"],
  ["ar", "٥٫٩٧٢e٢٤"],
  ["hi", "५.९७२e२४"],
  ["ja", "５．９７２Ｅ＋２４"],
])(
  "accepts the Earth example in %s without interpreting grouping",
  (lang, first) => {
    const input = { first, second: "1000", distance: "6771" }
    const r = calculate(input, { ...defaults, distance: "km" }, lang).result
    expect(r?.force.toFixed(3)).toBe("8694.005")
    expect(r?.a2.toFixed(6)).toBe("8.694005")
  }
)

it("rejects grouping and out-of-bounds exponents before evaluating the power", () => {
  const { errors } = calculate(
    { first: "1.234", second: "1e10000", distance: "1e-101" },
    defaults,
    "de"
  )
  expect(errors).toEqual({
    first: "invalid",
    second: "limit",
    distance: "limit",
  })
})

it("keeps a partial exponent quiet only while editing a valid mantissa", () => {
  const input = { first: "5.972e+", second: "1", distance: "1" }
  expect(calculate(input, defaults, "de", "first")).toEqual({ errors: {} })
  expect(calculate(input, defaults, "de").errors.first).toBe("invalid")
  expect(
    calculate({ ...input, first: "1,2,3e+" }, defaults, "en", "first").errors
      .first
  ).toBe("invalid")
})
