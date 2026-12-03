import { parseNumber } from "@workspace/localized-number"
import { CsvRowError, readCsvRows } from "@workspace/record-csv"

export type Mode = "replicates" | "summary"
export type ErrorType = "sd" | "sem"
export type XSpacing = "categories" | "numeric"

export const examples: Record<Mode, string> = {
  replicates:
    "Group,Measurement\nA,8\nA,10\nA,12\nB,12\nB,14\nB,15\nC,16\nC,17\nC,21",
  summary: "Group,Center,Lower error,Upper error\nA,10,1,3\nB,14,2,2\nC,18,3,1",
}

export type Point = {
  x: string | number
  y: number
  error: { lower: number; upper: number } | null
}

type InputIssue = {
  kind: "badRow" | "badColumns" | "badCsv" | "badNumericX"
  row: number
}
type Result = { points: Point[] } | { issue: InputIssue }

function readNumber(value: string, lang: string) {
  const parsed = parseNumber(value, lang)
  return parsed.kind === "valid" ? parsed.value : null
}

function summarize(x: Point["x"], values: number[], type: ErrorType): Point {
  const scale =
    values.reduce((largest, value) => Math.max(largest, Math.abs(value)), 0) ||
    1
  let mean = 0
  let squared = 0
  for (const [index, value] of values.entries()) {
    const normalized = value / scale
    const delta = normalized - mean
    mean += delta / (index + 1)
    squared += delta * (normalized - mean)
  }
  if (values.length === 1) return { x, y: values[0]!, error: null }

  const sd = Math.sqrt(squared / (values.length - 1)) * scale
  const error = type === "sd" ? sd : sd / Math.sqrt(values.length)
  return { x, y: mean * scale, error: { lower: error, upper: error } }
}

function finiteBounds(point: Point) {
  return (
    Number.isFinite(point.y - (point.error?.lower ?? 0)) &&
    Number.isFinite(point.y + (point.error?.upper ?? 0))
  )
}

export function parseMeasurements(
  source: string,
  options: {
    mode: Mode
    header: boolean
    errorType: ErrorType
    spacing: XSpacing
    lang: string
  }
): Result {
  if (!source.trim()) return { points: [] }
  let rows: string[][]
  try {
    rows = readCsvRows(source)
  } catch (error) {
    if (error instanceof CsvRowError)
      return { issue: { kind: "badCsv", row: error.row } }
    throw error
  }

  const { mode, header, errorType, spacing, lang } = options
  const points: Point[] = []
  const groups = new Map<Point["x"], { row: number; values: number[] }>()
  for (const [index, cells] of rows.entries()) {
    if ((header && index === 0) || cells.every((cell) => cell.trim() === ""))
      continue
    const row = index + 1
    const isReplicate = mode === "replicates"
    if (
      isReplicate
        ? cells.length !== 2
        : cells.length !== 3 && cells.length !== 4
    ) {
      return { issue: { kind: "badColumns", row } }
    }

    const group = cells[0]!.trim()
    const value = readNumber(cells[1]!, lang)
    if (!group || value === null) return { issue: { kind: "badRow", row } }
    const x = spacing === "numeric" ? readNumber(group, lang) : group
    if (x === null) return { issue: { kind: "badNumericX", row } }

    if (isReplicate) {
      const known = groups.get(x)
      if (known) known.values.push(value)
      else groups.set(x, { row, values: [value] })
    } else {
      const lower = readNumber(cells[2]!, lang)
      const upper = cells.length === 4 ? readNumber(cells[3]!, lang) : lower
      if (lower === null || upper === null || lower < 0 || upper < 0) {
        return { issue: { kind: "badRow", row } }
      }
      const point = { x, y: value, error: { lower, upper } }
      if (!finiteBounds(point)) return { issue: { kind: "badRow", row } }
      points.push(point)
    }
  }

  for (const [x, { row, values }] of groups) {
    const point = summarize(x, values, errorType)
    if (!finiteBounds(point)) return { issue: { kind: "badRow", row } }
    points.push(point)
  }
  return { points }
}
