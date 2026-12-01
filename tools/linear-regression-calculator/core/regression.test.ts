import { describe, expect, it } from "vitest"

import { fitLine, parsePairs, parseValue, predict } from "./regression"

function fit(text: string, lang = "en") {
  const parsed = parsePairs(text, lang)
  if (parsed.kind !== "valid") throw new Error("Invalid test pairs")
  return fitLine(parsed.points)
}

describe("paired data input", () => {
  it("accepts spreadsheet cells, whitespace, commas, signs, and exponents", () => {
    const parsed = parsePairs("\n1\t3\r\n2 5\n3, 7\n4;−8\n5,1e1\n", "en")
    expect(
      parsed.kind === "valid" &&
        parsed.points.map(({ x, y }) => [x.toNumber(), y.toNumber()])
    ).toEqual([
      [1, 3],
      [2, 5],
      [3, 7],
      [4, -8],
      [5, 10],
    ])
  })

  it("preserves decimal commas, grouping spaces, and other locale punctuation", () => {
    const french = parsePairs("1 234,5;2 345,5\n3 456,5 4 567,5", "fr")
    expect(
      french.kind === "valid" &&
        french.points.map(({ x, y }) => [x.toNumber(), y.toNumber()])
    ).toEqual([
      [1234.5, 2345.5],
      [3456.5, 4567.5],
    ])
    const arabic = parsePairs("١٫٥؛٢\n٢،٣", "ar")
    expect(
      arabic.kind === "valid" &&
        arabic.points.map(({ x, y }) => [x.toNumber(), y.toNumber()])
    ).toEqual([
      [1.5, 2],
      [2, 3],
    ])
  })

  it("reports the first malformed line, including blank lines when counting", () => {
    expect(parsePairs("1,2\n\n3;bad", "en")).toEqual({
      kind: "invalid",
      line: 3,
    })
    expect(parsePairs("a;1", "en")).toEqual({ kind: "invalid", line: 1 })
    expect(parsePairs("1,2,3", "en")).toEqual({ kind: "invalid", line: 1 })
    expect(parsePairs("1,2", "de")).toEqual({ kind: "invalid", line: 1 })
    expect(parsePairs("1;2;3", "en")).toEqual({ kind: "invalid", line: 1 })
  })
})

describe("ordinary least squares", () => {
  it("fits slope, intercept, R squared, and prediction", () => {
    const result = fit("4 8\n2 5\n1 3\n3 7")
    expect(result.kind).toBe("fit")
    if (result.kind !== "fit") return
    expect(result.slope.toString()).toBe("1.7")
    expect(result.intercept.toString()).toBe("1.5")
    expect(result.rSquared?.toFixed(6)).toBe("0.979661")
    expect(result.minX.toString()).toBe("1")
    expect(result.maxX.toString()).toBe("4")
    expect(predict(result, parseValue("4", "en")!).toString()).toBe("8.3")
  })

  it("distinguishes insufficient data, constant X and constant Y", () => {
    expect(fit("")).toEqual({ kind: "needPairs" })
    expect(fit("1 2")).toEqual({ kind: "needPairs" })
    expect(fit("5 1\n5 2")).toEqual({ kind: "constantX" })
    const result = fit("1 5\n2 5")
    expect(result.kind === "fit" && result.slope.isZero()).toBe(true)
    expect(result.kind === "fit" && result.rSquared).toBeNull()
  })

  it("retains a small spread around large coordinates and works for an exact fit", () => {
    const first = `1${"0".repeat(100)}`
    const second = `1${"0".repeat(99)}1`
    const result = fit(`${first} 2\n${second} 5`)
    expect(result.kind).toBe("fit")
    if (result.kind !== "fit") return
    expect(result.slope.toString()).toBe("3")
    expect(result.rSquared?.toString()).toBe("1")
    expect(predict(result, parseValue(second, "en")!).toString()).toBe("5")
  })

  it("keeps the slope and R squared consistent when covariance cancels", () => {
    const rows = ["1e50 1e50", "-1e50 1e50", "1 1", "-1 -1"]
    const results = [
      rows,
      [...rows].reverse(),
      [rows[2], rows[0], rows[3], rows[1]],
    ].map((order) => fit(order.join("\n")))
    for (const result of results) {
      expect(result.kind).toBe("fit")
      if (result.kind !== "fit") continue
      expect(result.slope.toSignificantDigits(8).toString()).toBe("1e-100")
      expect(result.rSquared?.toSignificantDigits(8).toString()).toBe("2e-200")
    }
  })
})
