import { describe, expect, it } from "vitest"

import { calculateMatrix, readMatrix, usesTwoMatrices } from "./matrix"

function matrix(text: string, lang = "en") {
  const result = readMatrix(text, lang)
  if (result.kind !== "matrix") throw new Error(`Expected matrix: ${text}`)
  return result.value
}

describe("matrix input", () => {
  it("honors grouped spreadsheet numbers before portable decimal syntax", () => {
    expect(
      calculateMatrix(matrix("1.234\n2.345,5\n+0.5", "de"), "transpose")
    ).toEqual({
      kind: "matrix",
      values: [["1234", "4691/2", "1/2"]],
    })
    expect(
      calculateMatrix(
        matrix("1\u202f234,5\t2\u202f345\n3\u202f456 4\u202f567", "fr"),
        "transpose"
      )
    ).toEqual({
      kind: "matrix",
      values: [
        ["2469/2", "3456"],
        ["2345", "4567"],
      ],
    })
    expect(calculateMatrix(matrix("1\u202f234", "fr"), "transpose")).toEqual({
      kind: "matrix",
      values: [["1234"]],
    })
  })

  it("reports the bad cell on its visible source line", () => {
    expect(readMatrix("1 2\n\n3 ?", "en")).toEqual({
      kind: "invalidCell",
      row: 3,
      column: 2,
    })
  })

  it("reads spreadsheet tabs, mixed line endings, fractions and local decimals", () => {
    const parsed = matrix(" 1,5\t-2\r\n3/9\t+0.5\r5\t６\n", "de")
    expect(calculateMatrix(parsed, "transpose")).toEqual({
      kind: "matrix",
      values: [
        ["3/2", "1/3", "5"],
        ["-2", "1/2", "6"],
      ],
    })
  })

  it("reports an empty matrix, uneven rows and excessive dimensions", () => {
    expect(readMatrix(" \n", "en")).toEqual({ kind: "missingMatrix" })
    expect(readMatrix("1 2\n3", "en")).toEqual({ kind: "ragged" })
    expect(readMatrix("1\n".repeat(21), "en")).toEqual({ kind: "sizeLimit" })
    expect(readMatrix("1 ".repeat(21), "en")).toEqual({ kind: "sizeLimit" })
  })

  it.each(["1 2\n3 nope", "1 2\n3 1/0", "1\t2\n3\t"])(
    "identifies the invalid cell in %j",
    (text) => {
      expect(readMatrix(text, "en")).toEqual({
        kind: "invalidCell",
        row: 2,
        column: 2,
      })
    }
  )
})

describe("operations", () => {
  it("identifies the operations that use B", () => {
    expect([
      usesTwoMatrices("add"),
      usesTwoMatrices("subtract"),
      usesTwoMatrices("multiply"),
      usesTwoMatrices("rank"),
    ]).toEqual([true, true, true, false])
  })

  it("adds and subtracts exactly", () => {
    const left = matrix("1/3 3\n0 -2")
    const right = matrix("0.1 2\n3 1/7")
    expect(calculateMatrix(left, "add", right)).toEqual({
      kind: "matrix",
      values: [
        ["13/30", "5"],
        ["3", "-13/7"],
      ],
    })
    expect(calculateMatrix(left, "subtract", right)).toEqual({
      kind: "matrix",
      values: [
        ["7/30", "1"],
        ["-3", "-15/7"],
      ],
    })
  })

  it("enforces dimensions for elementwise operations and rectangular multiplication", () => {
    const left = matrix("1 2 3\n4 5 6")
    const right = matrix("7 8\n9 10\n11 12")
    expect(calculateMatrix(left, "multiply", right)).toEqual({
      kind: "matrix",
      values: [
        ["58", "64"],
        ["139", "154"],
      ],
    })
    expect(calculateMatrix(left, "multiply", left)).toEqual({
      kind: "innerSize",
    })
    expect(calculateMatrix(left, "add", right)).toEqual({ kind: "equalSize" })
    expect(calculateMatrix(left, "subtract", matrix("1\n2"))).toEqual({
      kind: "equalSize",
    })
  })

  it("finds exact determinants including row swaps and singular matrices", () => {
    expect(calculateMatrix(matrix("0 1\n1 0"), "determinant")).toEqual({
      kind: "scalar",
      value: "-1",
    })
    expect(
      calculateMatrix(matrix("6 1 1\n4 -2 5\n2 8 7"), "determinant")
    ).toEqual({ kind: "scalar", value: "-306" })
    expect(calculateMatrix(matrix("1 2\n2 4"), "determinant")).toEqual({
      kind: "scalar",
      value: "0",
    })
    expect(calculateMatrix(matrix("1/2 0\n0 1/3"), "determinant")).toEqual({
      kind: "scalar",
      value: "1/6",
    })
  })

  it("inverts square matrices and reports when inversion is impossible", () => {
    expect(calculateMatrix(matrix("1 2\n3 4"), "inverse")).toEqual({
      kind: "matrix",
      values: [
        ["-2", "1"],
        ["3/2", "-1/2"],
      ],
    })
    expect(calculateMatrix(matrix("0 1\n1 0"), "inverse")).toEqual({
      kind: "matrix",
      values: [
        ["0", "1"],
        ["1", "0"],
      ],
    })
    expect(calculateMatrix(matrix("2"), "inverse")).toEqual({
      kind: "matrix",
      values: [["1/2"]],
    })
    expect(calculateMatrix(matrix("1 2\n2 4"), "inverse")).toEqual({
      kind: "singular",
    })
    expect(calculateMatrix(matrix("1 2 3"), "inverse")).toEqual({
      kind: "square",
    })
    expect(calculateMatrix(matrix("1 2 3"), "determinant")).toEqual({
      kind: "square",
    })
  })

  it("finds rank and reduced row echelon form with zero columns and dependent rows", () => {
    const left = matrix("0 1 3 2\n0 2 6 4\n0 1 4 1")
    expect(calculateMatrix(left, "rank")).toEqual({
      kind: "scalar",
      value: "2",
    })
    expect(calculateMatrix(left, "rref")).toEqual({
      kind: "matrix",
      values: [
        ["0", "1", "0", "5"],
        ["0", "0", "1", "-1"],
        ["0", "0", "0", "0"],
      ],
    })
    expect(calculateMatrix(matrix("0 0\n0 0\n0 0"), "rank")).toEqual({
      kind: "scalar",
      value: "0",
    })
  })
})
