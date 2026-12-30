/// <reference types="astro/client" />
import { expect, it } from "vitest"
import { calculate, defaults } from "./gravity"

const input = { first: "2", second: "3", distance: "2" }
it("attracts both masses equally while accelerating the lighter one more", () => {
  const { force, a1, a2 } = calculate(input, defaults, "en").result!
  expect(force.toString()).toBe("1.001145e-10")
  expect(a1.times(2).eq(force)).toBe(true)
  expect(a2.times(3).eq(force)).toBe(true)
  const swapped = calculate(
    { ...input, first: "3", second: "2" },
    defaults,
    "en"
  ).result!
  expect(swapped).toEqual({ force, a1: a2, a2: a1 })
  expect(
    calculate({ ...input, distance: "4" }, defaults, "en")
      .result!.force.times(4)
      .eq(force)
  ).toBe(true)
})
it("accepts localized and standard scientific notation with metric conversions", () => {
  for (const [lang, first] of [
    ["de", "5.972e24"],
    ["de", "5,972E+24"],
    ["ja", "５．９７２ｅ２４"],
    ["ar", "٥٫٩٧٢e٢٤"],
    ["hi", "५.९७२e२४"],
    ["fr", "5,972e24"],
    ["ja", "５．９７２Ｅ＋２４"],
  ] as const) {
    const { a2, force } = calculate(
      { first, second: "1", distance: "6771" },
      { ...defaults, second: "t", distance: "km" },
      lang
    ).result!
    expect(force.toFixed(3)).toBe("8694.005")
    expect(a2.toFixed(7)).toBe("8.6940052")
    expect(force.eq(a2.times(1000))).toBe(true)
  }
  expect(
    calculate(
      { first: "2000", second: "3", distance: "200" },
      { first: "g", second: "kg", distance: "cm" },
      "en"
    )
  ).toEqual(calculate(input, defaults, "en"))
})
it("waits for partial input and validates exponents before calculation", () => {
  const read = (first: string, editing = false) =>
    calculate(
      { ...input, first },
      defaults,
      "en",
      editing ? "first" : undefined
    )
  for (const raw of ["0", "-", ".", "1e", "1e−"]) {
    expect(read(raw, true)).toEqual({ errors: {} })
    expect(read(raw).errors.first).toBe("invalid")
  }
  for (const raw of ["1e101", "1e-101", "1".repeat(49)])
    expect(read(raw).errors.first).toBe("limit")
  for (const raw of ["-1", "1e2e3", "1,234", "1 000", "NaN"])
    expect(read(raw).errors.first).toBe("invalid")
  expect(read("1,2,3e+", true).errors.first).toBe("invalid")
  expect(read("")).toEqual({ errors: {} })
  expect(read("1e−100").result!.force.isPositive()).toBe(true)
  expect(read("1".repeat(48)).result).toBeDefined()
})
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

it("reads powers copied from a textbook, with the same exponent bounds", () => {
  const read = (first: string) =>
    calculate({ ...input, first }, defaults, "en", "first")
  expect(read("5.972 × 10²⁴")).toEqual(read("5.972e24"))
  expect(read("5.972 × 10^24")).toEqual(read("5.972e24"))
  expect(read("2 × 10⁻³")).toEqual(read("2e-3"))
  expect(read("10¹⁰¹").errors.first).toBe("limit")
  expect(read("2 × 10⁻").errors.first).toBe("invalid")
})

const examples = import.meta.glob<{ default: { hint: string } }>(
  "../messages/*.json"
)
it.each(Object.entries(examples))(
  "accepts each prefix of the mass example in %s",
  async (path, load) => {
    const { hint } = (await load()).default
    const lang = path.split("/").pop()!.replace(".json", "")
    const example = hint.match(/5[.,]972e24/)![0]
    for (let i = 1; i <= example.length; i++) {
      const first = example.slice(0, i)
      expect(
        calculate({ ...input, first }, defaults, lang, "first").errors
      ).toEqual({})
    }
    expect(
      calculate({ ...input, first: example }, defaults, lang).result
    ).toEqual(calculate({ ...input, first: "5.972e24" }, defaults, "en").result)
  }
)
