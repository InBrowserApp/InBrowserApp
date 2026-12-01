import { normalizeSubscripts, parseFormula } from "@workspace/chemical-formula"

type Compound = {
  formula: string
  coefficient: bigint
  counts: NonNullable<ReturnType<typeof parseFormula>>
}

function parseSide(side: string) {
  const compounds: Compound[] = []
  for (const part of side.split("+")) {
    const term = part.trim()
    const prefix = term.match(/^[1-9][0-9]*/)
    const formula = term.slice(prefix?.[0].length ?? 0).trim()
    const counts = parseFormula(formula)
    if (!counts) return null
    compounds.push({
      formula,
      counts,
      coefficient: prefix ? BigInt(prefix[0]) : 1n,
    })
  }
  return compounds
}

function gcd(a: bigint, b: bigint): bigint {
  while (b !== 0n) [a, b] = [b, a % b]
  return a < 0n ? -a : a
}

function primitive(row: bigint[]): bigint[] {
  const divisor = row.reduce(gcd, 0n) || 1n
  return row.map((value) => value / divisor)
}

function solve(matrix: bigint[][], size: number) {
  const pivots: number[] = []
  for (let column = 0; column < size; column++) {
    const row = pivots.length
    const pivot = matrix.findIndex(
      (values, index) => index >= row && values[column] !== 0n
    )
    if (pivot === -1) continue
    ;[matrix[row], matrix[pivot]] = [matrix[pivot]!, matrix[row]!]
    const pivotRow = matrix[row]!
    pivots.push(column)
    for (let index = row + 1; index < matrix.length; index++) {
      const values = matrix[index]!
      if (values[column] === 0n) continue
      matrix[index] = primitive(
        values.map(
          (value, offset) =>
            value * pivotRow[column]! - pivotRow[offset]! * values[column]!
        )
      )
    }
  }

  if (pivots.length === size) return { status: "impossible" } as const
  if (pivots.length < size - 1) return { status: "ambiguous" } as const

  let coefficients: bigint[] = Array(size).fill(0n)
  coefficients[coefficients.findIndex((_, index) => !pivots.includes(index))] =
    1n
  for (let index = pivots.length - 1; index >= 0; index--) {
    const column = pivots[index]!
    const row = matrix[index]!
    const sum = row.reduce(
      (total, value, offset) => total + value * coefficients[offset]!,
      0n
    )
    coefficients = coefficients.map((value) => value * row[column]!)
    coefficients[column] = -sum
    coefficients = primitive(coefficients)
  }
  if (coefficients.every((value) => value < 0n)) {
    coefficients = coefficients.map((value) => -value)
  }
  if (coefficients.some((value) => value <= 0n))
    return { status: "impossible" } as const
  return { status: "ready", coefficients } as const
}

function atomTotals(
  side: Compound[],
  element: string,
  coefficients: readonly bigint[]
) {
  return side.reduce(
    (sum, compound, index) =>
      sum + (compound.counts.get(element) ?? 0n) * coefficients[index]!,
    0n
  )
}

function formatSide(side: Compound[], coefficients: readonly bigint[]) {
  return side
    .map(
      ({ formula }, index) =>
        `${coefficients[index] === 1n ? "" : coefficients[index]}${formula}`
    )
    .join(" + ")
}

export function balanceEquation(source: string) {
  if (!source.trim()) return { status: "empty" } as const
  const [left, arrow, right, extra] =
    normalizeSubscripts(source).split(/(<=>|⇌|->|→|=)/)
  if (!left || !right || extra !== undefined)
    return { status: "invalid" } as const
  const reactants = parseSide(left)
  const products = parseSide(right)
  if (!reactants || !products) return { status: "invalid" } as const

  const compounds = [...reactants, ...products]
  const elements = [
    ...new Set(compounds.flatMap((compound) => [...compound.counts.keys()])),
  ]
  const matrix = elements.map((element) =>
    compounds.map(
      (compound, index) =>
        (compound.counts.get(element) ?? 0n) *
        (index < reactants.length ? 1n : -1n)
    )
  )
  if (
    matrix.some(
      (row) =>
        !row.some((count) => count > 0n) || !row.some((count) => count < 0n)
    )
  ) {
    return { status: "impossible" } as const
  }
  const result = solve(matrix, compounds.length)
  if (result.status !== "ready") return result
  const leftCoefficients = result.coefficients.slice(0, reactants.length)
  const rightCoefficients = result.coefficients.slice(reactants.length)
  const leftOriginal = reactants.map(({ coefficient }) => coefficient)
  const rightOriginal = products.map(({ coefficient }) => coefficient)
  const outputArrow = arrow === "<=>" || arrow === "⇌" ? "<=>" : "->"

  return {
    status: "ready",
    equation: `${formatSide(reactants, leftCoefficients)} ${outputArrow} ${formatSide(products, rightCoefficients)}`,
    rows: elements.map((element) => ({
      element,
      before: [
        atomTotals(reactants, element, leftOriginal),
        atomTotals(products, element, rightOriginal),
      ],
      after: [
        atomTotals(reactants, element, leftCoefficients),
        atomTotals(products, element, rightCoefficients),
      ],
    })),
  } as const
}
