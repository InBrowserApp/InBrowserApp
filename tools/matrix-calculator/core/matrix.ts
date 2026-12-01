import {
  addFractions,
  divideFractions,
  formatFraction,
  multiplyFractions,
  parseFraction,
  reduceFraction,
  subtractFractions,
} from "@workspace/fraction-math"
import type { Fraction } from "@workspace/fraction-math"
import { parseDecimalText } from "@workspace/localized-number"

type Matrix = Fraction[][]
type BinaryOperation = "multiply" | "add" | "subtract"
type UnaryOperation = "transpose" | "determinant" | "inverse" | "rank" | "rref"
type Operation = BinaryOperation | UnaryOperation
type MatrixProblem =
  | { kind: "missingMatrix" | "ragged" | "sizeLimit" }
  | { kind: "invalidCell"; row: number; column: number }

const operations: readonly Operation[] = [
  "multiply",
  "add",
  "subtract",
  "transpose",
  "determinant",
  "inverse",
  "rank",
  "rref",
]
const zero: Fraction = { numerator: 0n, denominator: 1n }
const one: Fraction = { numerator: 1n, denominator: 1n }
const dimensionLimit = 20

function usesTwoMatrices(operation: Operation): operation is BinaryOperation {
  return (
    operation === "multiply" || operation === "add" || operation === "subtract"
  )
}

function readMatrix(
  raw: string,
  lang: string
): MatrixProblem | { kind: "matrix"; value: Matrix } {
  const lines = raw
    .split(/\r\n?|\n/)
    .map((line, index) => ({ line, row: index + 1 }))
    .filter(({ line }) => line.trim() || line.includes("\t"))
  if (!lines.length) return { kind: "missingMatrix" }
  if (lines.length > dimensionLimit) return { kind: "sizeLimit" }

  const cells = lines.map(({ line }) =>
    line.includes("\t")
      ? line.split("\t")
      : line.trim().split(/[^\S\u00a0\u202f]+/u)
  )
  const width = cells[0]!.length
  if (cells.some((row) => row.length > dimensionLimit))
    return { kind: "sizeLimit" }
  if (cells.some((row) => row.length !== width)) return { kind: "ragged" }

  const value: Matrix = []
  for (const [rowIndex, cellsInRow] of cells.entries()) {
    const row: Fraction[] = []
    for (const [columnIndex, cell] of cellsInRow.entries()) {
      const decimal = parseDecimalText(cell.replaceAll("−", "-"), lang, {
        allowOutOfRange: true,
      })
      const result = parseFraction(
        decimal.kind === "valid" ? decimal.value : cell,
        lang
      )
      if (result.kind !== "valid") {
        return {
          kind: "invalidCell",
          row: lines[rowIndex]!.row,
          column: columnIndex + 1,
        }
      }
      row.push(reduceFraction(result.value))
    }
    value.push(row)
  }
  return { kind: "matrix", value }
}

function transpose(matrix: Matrix): Matrix {
  return matrix[0]!.map((_, column) => matrix.map((row) => row[column]!))
}

function displayMatrix(matrix: Matrix) {
  return {
    kind: "matrix" as const,
    values: matrix.map((row) => row.map(formatFraction)),
  }
}

function eliminate(matrix: Matrix, augment: boolean) {
  const width = matrix[0]!.length
  const rows = augment
    ? matrix.map((row, index) => [
        ...row,
        ...matrix.map((_, column) => (index === column ? one : zero)),
      ])
    : [...matrix]
  let rank = 0
  let determinant = one

  for (let column = 0; column < width && rank < rows.length; column++) {
    const pivot = rows.findIndex(
      (row, index) => index >= rank && row[column]!.numerator !== 0n
    )
    if (pivot === -1) continue
    if (pivot !== rank) {
      const displaced = rows[rank]!
      rows[rank] = rows[pivot]!
      rows[pivot] = displaced
      determinant = { ...determinant, numerator: -determinant.numerator }
    }
    const sourceRow = rows[rank]!
    const pivotValue = sourceRow[column]!
    determinant = multiplyFractions(determinant, pivotValue)
    // Earlier columns are already reduced, so only entries past the pivot need arithmetic.
    const nextColumn = column + 1
    const pivotRow = [
      ...sourceRow.slice(0, column),
      one,
      ...sourceRow
        .slice(nextColumn)
        .map((value) => divideFractions(value, pivotValue)),
    ]
    rows[rank] = pivotRow
    for (const [index, row] of rows.entries()) {
      const factor = row[column]!
      if (index === rank || factor.numerator === 0n) continue
      rows[index] = [
        ...row.slice(0, column),
        zero,
        ...row
          .slice(nextColumn)
          .map((value, offset) =>
            subtractFractions(
              value,
              multiplyFractions(factor, pivotRow[nextColumn + offset]!)
            )
          ),
      ]
    }
    rank++
  }
  return { determinant, rank, rows }
}

function calculateMatrix(
  left: Matrix,
  ...[operation, right]:
    | [operation: BinaryOperation, right: Matrix]
    | [operation: UnaryOperation]
) {
  const width = left[0]!.length
  if (operation === "multiply") {
    if (width !== right.length) return { kind: "innerSize" as const }
    const columns = transpose(right)
    return displayMatrix(
      left.map((row) =>
        columns.map((column) =>
          row.reduce(
            (sum, value, index) =>
              addFractions(sum, multiplyFractions(value, column[index]!)),
            zero
          )
        )
      )
    )
  }

  if (operation === "add" || operation === "subtract") {
    if (left.length !== right.length || width !== right[0]!.length)
      return { kind: "equalSize" as const }
    const combine = operation === "add" ? addFractions : subtractFractions
    return displayMatrix(
      left.map((row, index) =>
        row.map((entry, column) => combine(entry, right[index]![column]!))
      )
    )
  }

  if (operation === "transpose") return displayMatrix(transpose(left))
  if (
    (operation === "determinant" || operation === "inverse") &&
    width !== left.length
  ) {
    return { kind: "square" as const }
  }
  const reduced = eliminate(left, operation === "inverse")
  if (operation === "rank")
    return { kind: "scalar" as const, value: String(reduced.rank) }
  if (operation === "determinant") {
    return {
      kind: "scalar" as const,
      value: formatFraction(
        reduced.rank === width ? reduced.determinant : zero
      ),
    }
  }
  if (operation === "inverse") {
    if (reduced.rank !== width) return { kind: "singular" as const }
    return displayMatrix(reduced.rows.map((row) => row.slice(width)))
  }
  return displayMatrix(reduced.rows)
}

export { calculateMatrix, operations, readMatrix, usesTwoMatrices }
export type { MatrixProblem, Operation }
