import { describe, expect, it } from "vitest"

import {
  readSignificantNumber,
  roundSignificantFigures,
} from "./significant-figures"
import type { RoundingRule } from "./significant-figures"

function round(raw: string, target: number, rule: RoundingRule = "halfUp") {
  const parsed = readSignificantNumber(raw, "en")
  if (parsed.kind !== "valid") throw new Error(`Expected a number: ${raw}`)
  return roundSignificantFigures(parsed.value, target, rule)
}

describe("counting significant figures", () => {
  it.each([
    ["0.0045600", "en", 5],
    ["0,0045600", "de", 5],
    ["\u061c−٠٫٠٠٤٥٦٠٠", "ar", 5],
    ["1,200", "en", 2],
    ["1200.", "en", 4],
    ["1.020e+400", "en", 4],
    ["1,020e-400", "fr", 4],
    ["1.020e-400", "fr", 4],
    ["1200e3", "en", 4],
    ["0", "en", 1],
    ["0.00", "en", 2],
  ])("counts %s in %s as %d", (raw, lang, count) => {
    expect(readSignificantNumber(raw, lang)).toMatchObject({
      kind: "valid",
      value: { count },
    })
  })

  it("distinguishes blank and invalid input", () => {
    expect(readSignificantNumber(" ", "en")).toEqual({ kind: "empty" })
    expect(readSignificantNumber("1.2e-", "en")).toEqual({ kind: "invalid" })
    expect(readSignificantNumber("3/4", "en")).toEqual({ kind: "invalid" })
  })
})

describe("rounding significant figures", () => {
  it("keeps enough digits to express the precision", () => {
    expect(round("0.0045600", 3)).toEqual({
      value: "0.00456",
      scientific: "4.56e-3",
    })
    expect(round("3", 3)).toEqual({ value: "3.00", scientific: "3.00e+0" })
    expect(round("999", 2)).toEqual({ value: "1.0e+3" })
    expect(round("1", 1)).toEqual({ value: "1", scientific: "1e+0" })
    expect(round("123", 2)).toEqual({ value: "120", scientific: "1.2e+2" })
  })

  it("rounds exact decimal ties under the selected rule", () => {
    expect(round("-1.25", 2).value).toBe("-1.3")
    expect(round("-1.25", 2, "halfEven").value).toBe("-1.2")
    expect(round("1.3500", 2, "halfEven").value).toBe("1.4")
    expect(round("1.25000000000000000001", 2, "halfEven").value).toBe("1.3")
    expect(round("−1.24999999999999999999", 2, "halfEven").value).toBe("-1.2")
    expect(round("1.26", 2, "halfEven").value).toBe("1.3")
  })

  it("keeps long numbers and huge exponents exact", () => {
    expect(round("-12345678889999999999999999999999.99", 33).value).toBe(
      "-1.23456788900000000000000000000000e+31"
    )
    expect(round("-9.995e-600", 3).value).toBe("-1.00e-599")
    expect(round("9.95e9999999999999999999", 2).value).toBe(
      "1.0e+10000000000000000000"
    )
  })

  it("formats zero with the requested count", () => {
    expect(round("-0.0", 1)).toEqual({ value: "0" })
    expect(round("0.0e80", 3)).toEqual({ value: "0.000" })
  })
})
