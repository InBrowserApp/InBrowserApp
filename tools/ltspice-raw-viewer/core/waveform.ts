import type { Samples } from "./raw"

export type Range = { start: number; end: number }
export type Mode = "magnitude" | "phase"

export function runs(data: Samples): Range[] {
  if (!data.stepped || !data.axis) return [{ start: 0, end: data.points }]
  const results: Range[] = []
  let start = 0
  let direction = 0
  let previous = data.x(0)
  for (let i = 1; i < data.points; i++) {
    const next = data.x(i)
    const increment = Math.sign(next - previous)
    if (increment && direction && direction !== increment) {
      results.push({ start, end: i })
      start = i
      direction = 0
    } else if (increment) direction = increment
    previous = next
  }
  // A stepped .ac list with one frequency stores one sample per run.
  if (!direction && !results.length) {
    return Array.from({ length: data.points }, (_, i) => ({
      start: i,
      end: i + 1,
    }))
  }
  results.push({ start, end: data.points })
  return results
}

export function sample(
  data: Samples,
  point: number,
  signal: number,
  mode: Mode
) {
  const real = data.real(point, signal)
  if (!data.complex) return real
  const imaginary = data.imaginary(point, signal)
  return mode === "phase"
    ? Math.atan2(imaginary, real) * (180 / Math.PI)
    : Math.hypot(real, imaginary)
}

function cell(text: string) {
  const safe = /^[\s]*[=+@-]/.test(text) ? "'" + text : text
  return '"' + safe.replaceAll('"', '""') + '"'
}

function numeric(value: number) {
  return Number.isFinite(value) ? String(value) : ""
}

export function exportCsv(
  data: Samples,
  signal: number,
  { start, end }: Range
) {
  const axis = cell(data.axis?.name ?? "sample")
  const name = data.variables[signal]!.name
  const labels = data.complex
    ? [cell(name + " (real)"), cell(name + " (imaginary)")]
    : [cell(name)]
  const parts = [axis + "," + labels.join(",") + "\r\n"]
  for (let offset = start; offset < end; offset += 4096) {
    const rows: string[] = []
    for (let i = offset; i < Math.min(offset + 4096, end); i++) {
      const line = numeric(data.x(i)) + "," + numeric(data.real(i, signal))
      rows.push(
        data.complex ? line + "," + numeric(data.imaginary(i, signal)) : line
      )
    }
    parts.push(rows.join("\r\n") + "\r\n")
  }
  return new Blob(parts, { type: "text/csv;charset=utf-8" })
}
