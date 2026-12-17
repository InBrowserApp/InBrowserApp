import {
  abs,
  divideFractions,
  formatFraction,
  fraction,
  multiplyFractions,
  parseFraction,
  reduceFraction,
  subtractFractions,
  type Fraction,
} from "@workspace/fraction-math"

export function read(value: string, lang: string) {
  if (value.length > 20) return "invalid"
  const parsed = parseFraction(value, lang)
  if (parsed.kind === "empty") return null
  return parsed.kind === "valid" ? reduceFraction(parsed.value) : "invalid"
}

function magnitude(value: Fraction) {
  return formatFraction(fraction(abs(value.numerator), value.denominator))
}

function expression(row: Fraction[], parameters: string[]) {
  const constant = row.at(-1)!
  let text = constant.numerator ? formatFraction(constant) : ""
  parameters.forEach((name, i) => {
    const coefficient = row[i]!
    if (!name || !coefficient.numerator) return
    // Moving a free variable to the right reverses its sign.
    if (coefficient.numerator > 0n) text += text ? " - " : "-"
    else if (text) text += " + "
    const factor = magnitude(coefficient)
    text += (factor === "1" ? "" : factor + " × ") + name
  })
  return text || "0"
}

export function solve(input: Fraction[][]) {
  const n = input.length
  const rows = input.slice()
  const snapshot = () => rows.map((row) => row.map(formatFraction))
  const steps = [{ operation: "", matrix: snapshot() }]
  const record = (operation: string) =>
    steps.push({ operation, matrix: snapshot() })
  const pivots = new Map<number, number>()
  for (let col = 0; col < n; col++) {
    const r = pivots.size
    const pivot = rows.findIndex(
      (row, i) => i >= r && row[col]!.numerator !== 0n
    )
    if (pivot < 0) continue
    pivots.set(col, r)
    const name = "R" + (r + 1)
    if (pivot !== r) {
      ;[rows[r], rows[pivot]] = [rows[pivot]!, rows[r]!]
      record(name + " ↔ R" + (pivot + 1))
    }
    const divisor = rows[r]![col]!
    if (divisor.numerator !== divisor.denominator) {
      rows[r] = rows[r]!.map((cell) => divideFractions(cell, divisor))
      record(name + " ← " + name + " ÷ (" + formatFraction(divisor) + ")")
    }
    rows.forEach((row, i) => {
      const factor = row[col]!
      if (i === r || !factor.numerator) return
      rows[i] = row.map((cell, j) =>
        subtractFractions(cell, multiplyFractions(factor, rows[r]![j]!))
      )
      const target = "R" + (i + 1)
      const amount = magnitude(factor)
      record(
        target +
          " ← " +
          target +
          (factor.numerator < 0n ? " + " : " − ") +
          (amount === "1" ? "" : amount + " × ") +
          name
      )
    })
  }
  const conflict = rows.slice(pivots.size).find((row) => row[n]!.numerator)
  if (conflict)
    return {
      kind: "none",
      lines: ["0 = " + formatFraction(conflict[n]!)],
      steps,
    } as const
  const variables = ["x", "y", "z"].slice(0, n)
  let free = 0
  const parameters = variables.map((_, i) =>
    pivots.has(i) ? "" : "tuv"[free++]!
  )
  const lines = variables.map((name, i) => {
    const r = pivots.get(i)
    return (
      name +
      " = " +
      (r === undefined ? parameters[i] : expression(rows[r]!, parameters))
    )
  })
  return { kind: free ? "infinite" : "unique", lines, steps } as const
}
