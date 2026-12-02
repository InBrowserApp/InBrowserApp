import { parseCsv } from "@workspace/record-csv/table"

export type Point = { angle: number; intensity: number }
export type Annotation = { index: number; text: string }

export const maxBytes = 8_000_000
export const maxPoints = 200_000
export const maxLabelLength = 60

type ParseResult =
  | { kind: "ok"; points: Point[] }
  | { kind: "invalidRow"; line: number }
  | { kind: "invalidData" | "tooLarge" }

const numeric = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i
const angleHeader =
  /^(?:(?:2[\s_-]*)?(?:theta|θ)|angle|two[\s_-]*theta)(?:[\s_(-]|$)/i
const metadata = /^(?:#|\/\/|!|(?:XYDATA|INTER|TEMP)(?:[=\s]|$))/i

function readValue(value: string, decimalComma: boolean): number {
  const input = decimalComma ? value.trim().replace(",", ".") : value.trim()
  return numeric.test(input) ? Number(input) : Number.NaN
}

function separator(line: string): string | undefined {
  const unquoted = line.replace(/"(?:[^"]|"")*"/g, "")
  if (unquoted.includes("\t")) return "\t"
  if (unquoted.includes(";")) return ";"
  if (unquoted.includes(",")) return ","
  return undefined
}

export function parsePattern(text: string): ParseResult {
  if (text.length >= maxBytes) return { kind: "tooLarge" }

  // TOPAS headers may use C-style comments. Keep the original row numbers.
  const lines = text
    .replace(/^\uFEFF/, "")
    .replace(/^[ \t]*(?:#[ \t]*)?\/\*[\s\S]*?\*\//gm, (block) =>
      block.replace(/[^\r\n]/g, " ")
    )
    .split(/\r\n|\n|\r/)
    .map((text, index) => ({ text: text.trim(), line: index + 1 }))
    .filter(({ text }) => text !== "" && !metadata.test(text))
  if (lines.length < 2) return { kind: "invalidData" }
  if (lines.length > maxPoints + 1) return { kind: "tooLarge" }

  const delimiter = separator(lines[0]!.text)
  let rows: string[][]
  try {
    rows = delimiter
      ? parseCsv(
          lines.map(({ text }) => text).join("\n"),
          "",
          "utf-8",
          delimiter
        ).rows
      : lines.map(({ text }) => text.split(/\s+/))
  } catch {
    return { kind: "invalidData" }
  }
  if (rows.length !== lines.length) return { kind: "invalidData" }

  const points: Point[] = []
  for (const [index, row] of rows.entries()) {
    const first = row[0]!.trim()
    if (index === 0 && angleHeader.test(first)) continue
    const angle = readValue(first, delimiter !== ",")
    const intensity = readValue(row[1] ?? "", delimiter !== ",")
    if (
      !Number.isFinite(angle) ||
      !Number.isFinite(intensity) ||
      row.length > 3
    ) {
      return { kind: "invalidRow", line: lines[index]!.line }
    }
    points.push({ angle, intensity })
  }
  if (points.length > maxPoints) return { kind: "tooLarge" }
  points.sort((a, b) => a.angle - b.angle)
  const width = points.at(-1)!.angle - points[0]!.angle
  if (width <= 0 || !Number.isFinite(width)) return { kind: "invalidData" }
  return { kind: "ok", points }
}

export function nearestIndex(points: readonly Point[], angle: number): number {
  let low = 0
  let high = points.length - 1
  while (low < high) {
    const mid = Math.floor((low + high) / 2)
    if (points[mid]!.angle < angle) low = mid + 1
    else high = mid
  }
  if (low === 0) return 0
  return angle - points[low - 1]!.angle <= points[low]!.angle - angle
    ? low - 1
    : low
}

// Keep extrema in order within each consecutive group of measured points.
export function plotPoints(
  points: readonly Point[],
  groups: number
): readonly Point[] {
  if (points.length <= groups * 2 + 2) return points
  const output = [points[0]!]
  const last = points.length - 1
  const stride = Math.ceil((last - 1) / groups)
  for (let start = 1; start < last; start += stride) {
    let min = start
    let max = start
    for (
      let index = start + 1;
      index < Math.min(start + stride, last);
      index++
    ) {
      const value = points[index]!.intensity
      if (value < points[min]!.intensity) min = index
      if (value > points[max]!.intensity) max = index
    }
    output.push(points[Math.min(min, max)]!)
    if (min !== max) output.push(points[Math.max(min, max)]!)
  }
  output.push(points[last]!)
  return output
}
