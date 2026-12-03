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

function csvRows(text: string, lang: string) {
  const decimalComma = new Intl.NumberFormat(lang).format(1.5).includes(",")
  return readCsvRows(text, decimalComma ? ["\t", ";", ","] : undefined)
}

export function guessHeader(
  source: string,
  lang: string,
  namedColumns: readonly string[] = []
) {
  const firstLine = source.trim().split(/\r?\n/, 1)[0] ?? ""
  try {
    const [first] = csvRows(firstLine, lang)
    if (!first || first.length < 2 || readNumber(first[1]!, lang) !== null)
      return false
    const x = first[0]!.trim().toLowerCase()
    const y = first[1]!.trim().toLowerCase()
    return (
      /^(?:group|category|x|time|dose|sample|sample id)$/.test(x) ||
      /^(?:measurement|value|reading|center|centre|mean|y)$/.test(y) ||
      namedColumns.some(
        (column) => column.toLowerCase() === x || column.toLowerCase() === y
      )
    )
  } catch (error) {
    if (error instanceof CsvRowError) return false
    throw error
  }
}

function summarize(x: Point["x"], values: number[], type: ErrorType): Point {
  const origin = values[0]!
  if (values.length === 1) return { x, y: origin, error: null }

  // Work in differences to preserve small variation around a large baseline.
  const span = values.reduce(
    (largest, value) => Math.max(largest, Math.abs(value - origin)),
    0
  )
  const useOffsets = Number.isFinite(span)
  const scale = useOffsets
    ? span || 1
    : values.reduce((largest, value) => Math.max(largest, Math.abs(value)), 0)
  let mean = 0
  let squared = 0
  for (const [index, value] of values.entries()) {
    const normalized = useOffsets ? (value - origin) / scale : value / scale
    const delta = normalized - mean
    mean += delta / (index + 1)
    squared += delta * (normalized - mean)
  }
  const divisor = (values.length - 1) * (type === "sem" ? values.length : 1)
  const error = Math.sqrt(squared / divisor) * scale
  return {
    x,
    y: (useOffsets ? origin : 0) + mean * scale,
    error: { lower: error, upper: error },
  }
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
    rows = csvRows(source, options.lang)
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
