import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

type Point = Readonly<{ x: Decimal; y: Decimal }>
type Fit = Readonly<{
  kind: "fit"
  meanX: Decimal
  meanY: Decimal
  slope: Decimal
  intercept: Decimal
  rSquared: Decimal | null
  minX: Decimal
  maxX: Decimal
}>

function parseValue(text: string, lang: string): Decimal | null {
  const parsed = parseDecimalText(text.replaceAll("−", "-"), lang)
  return parsed.kind === "valid" ? new Decimal(parsed.value) : null
}

function readCells(cells: string[], lang: string): Point | null {
  if (cells.length !== 2) return null
  const x = parseValue(cells[0]!, lang)
  const y = parseValue(cells[1]!, lang)
  return x && y ? { x, y } : null
}

function parsePairs(text: string, lang: string) {
  const decimalComma = new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .some(({ type, value }) => type === "decimal" && value === ",")
  const points: Point[] = []

  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    const row = line.trim()
    if (!row) continue

    const cells = row.split(/[\t;؛；]/u)
    const point =
      cells.length > 1
        ? readCells(cells, lang)
        : (readCells(row.split(/[^\S\u00a0\u202f]+/u), lang) ??
          (decimalComma ? null : readCells(row.split(/[,،，]/u), lang)))
    if (!point) return { kind: "invalid", line: index + 1 } as const
    points.push(point)
  }
  return { kind: "valid", points } as const
}

function fitLine(points: readonly Point[]) {
  if (points.length < 2) return { kind: "needPairs" } as const

  let highest = -Infinity
  let lowest = Infinity
  let minX = points[0]!.x
  let maxX = minX
  for (const { x, y } of points) {
    highest = Math.max(highest, x.e, y.e)
    lowest = Math.min(lowest, x.e - x.precision() + 1, y.e - y.precision() + 1)
    if (x.lt(minX)) minX = x
    if (x.gt(maxX)) maxX = x
  }
  // Covariance and variance multiply differences before summing them.
  const Working = Decimal.clone({
    precision: Math.max(
      40,
      2 * (highest - lowest + String(points.length).length) + 30
    ),
  })
  const zero = new Working(0)
  const meanX = points
    .reduce((sum, { x }) => sum.plus(x), zero)
    .div(points.length)
  const meanY = points
    .reduce((sum, { y }) => sum.plus(y), zero)
    .div(points.length)
  let sxx = zero
  let sxy = zero
  let syy = zero

  for (const { x, y } of points) {
    const dx = new Working(x).minus(meanX)
    const dy = new Working(y).minus(meanY)
    sxx = sxx.plus(dx.pow(2))
    sxy = sxy.plus(dx.times(dy))
    syy = syy.plus(dy.pow(2))
  }
  if (sxx.isZero()) return { kind: "constantX" } as const

  const slope = sxy.div(sxx)
  const fit: Fit = {
    kind: "fit",
    meanX,
    meanY,
    slope,
    intercept: meanY.minus(slope.times(meanX)),
    rSquared: syy.isZero()
      ? null
      : Working.min(1, sxy.pow(2).div(sxx.times(syy))),
    minX: new Working(minX),
    maxX: new Working(maxX),
  }
  return fit
}

function predict(fit: Fit, x: Decimal): Decimal {
  return fit.meanY.plus(fit.slope.times(fit.meanX.neg().plus(x)))
}

export { fitLine, parsePairs, parseValue, predict }
export type { Fit, Point }
