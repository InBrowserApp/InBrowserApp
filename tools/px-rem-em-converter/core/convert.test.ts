import { describe, expect, it } from "vitest"

import { convert, readFontSize } from "./convert"

describe("CSS length conversion", () => {
  it("uses separate root and em reference sizes in all three directions", () => {
    const expected = { px: "24", rem: "1.5", em: "1.2" }
    expect(convert({ unit: "px", text: "24" }, 16, 20).values).toEqual(expected)
    expect(convert({ unit: "rem", text: "1.5" }, 16, 20).values).toEqual(
      expected
    )
    expect(convert({ unit: "em", text: "1.2" }, 16, 20).values).toEqual(
      expected
    )
  })

  it("preserves the edited relative value when reference sizes change", () => {
    expect(convert({ unit: "rem", text: "2" }, 20, 10).values).toEqual({
      px: "40",
      rem: "2",
      em: "4",
    })
  })

  it("keeps negative, fractional, and zero values", () => {
    expect(convert({ unit: "em", text: "-0.25" }, 16, 20).values).toEqual({
      px: "-5",
      rem: "-0.3125",
      em: "-0.25",
    })
    expect(convert({ unit: "px", text: "0" }, 1, 16).values).toEqual({
      px: "0",
      rem: "0",
      em: "0",
    })
    expect(convert({ unit: "px", text: "1" }, 3, 8).values.rem).toBe(
      "0.333333333333"
    )
    expect(
      convert({ unit: "px", text: "0.123456789012345" }, 16, 20).values.px
    ).toBe("0.123456789012345")
  })

  it("accepts finite positive font sizes and leaves invalid values unavailable", () => {
    expect(readFontSize("16.5")).toBe(16.5)
    for (const invalid of ["", " ", "Infinity", "NaN", "0", "-1"]) {
      expect(readFontSize(invalid)).toBeUndefined()
    }
  })

  it("keeps independent results and the input when a reference is missing", () => {
    expect(convert({ unit: "px", text: "24" }, 16, undefined).values).toEqual({
      px: "24",
      rem: "1.5",
    })
    expect(convert({ unit: "px", text: "24" }, undefined, 20).values).toEqual({
      px: "24",
      em: "1.2",
    })
    expect(convert({ unit: "rem", text: "1.5" }, undefined, 20).values).toEqual(
      { rem: "1.5" }
    )
  })

  it("treats blank input as empty and reports non-finite input", () => {
    expect(convert({ unit: "px", text: "" }, 16, 16)).toEqual({ values: {} })
    expect(convert({ unit: "px", text: "1e309" }, 16, 16)).toEqual({
      values: {},
      error: "valueError",
    })
  })

  it("reports overflow while preserving the remaining results", () => {
    expect(convert({ unit: "px", text: "1e308" }, 1e-100, 2)).toEqual({
      values: { px: "1e+308", em: "5e+307" },
      error: "rangeError",
    })
  })

  it("retains a relative conversion when its pixel intermediate cannot be represented", () => {
    expect(convert({ unit: "rem", text: "2" }, 1e308, 1e308)).toEqual({
      values: { rem: "2", em: "2" },
      error: "rangeError",
    })
    expect(
      convert({ unit: "rem", text: "1e-308" }, 1e-100, 1e-100).values.em
    ).toBe("1e-308")
  })
})
