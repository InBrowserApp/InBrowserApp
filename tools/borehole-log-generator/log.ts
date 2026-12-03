import { CsvRowError, readCsvRows } from "@workspace/record-csv"

export type Layer = { top: number; bottom: number; description: string }
export type Sample = { depth: number; label: string }
export type Log = { layers: Layer[]; samples: Sample[]; depth: number }
type Problem = {
  key: "columns" | "invalidRow" | "overlap" | "outside" | "missingLayers"
  table: "layers" | "samples"
  row?: number
}
type Result = { log: Log; problem?: never } | { log?: never; problem: Problem }

function depth(value: string) {
  if (!/^\+?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(value)) return NaN
  const number = Number(value.replace(",", "."))
  return Number.isFinite(number) ? number : NaN
}

function rows(source: string, columns: string[], table: Problem["table"]) {
  let parsed: string[][]
  try {
    parsed = readCsvRows(source)
  } catch (error) {
    if (!(error instanceof CsvRowError)) throw error
    return {
      problem: { key: "invalidRow", table, row: error.row } satisfies Problem,
    }
  }
  const [header = [], ...body] = parsed
  const normalized = header.map((field) => field.trim().toLowerCase())
  const indexes = columns.map((name) => normalized.indexOf(name))
  if (
    indexes.some(
      (index, position) =>
        index === -1 || normalized.lastIndexOf(columns[position]!) !== index
    )
  ) {
    return { problem: { key: "columns", table } satisfies Problem }
  }
  const extra = body.findIndex((record) =>
    record.slice(header.length).some((field) => field.trim())
  )
  if (extra >= 0) {
    return {
      problem: { key: "invalidRow", table, row: extra + 2 } satisfies Problem,
    }
  }
  return {
    values: body.flatMap((record, index) =>
      record.some((cell) => cell.trim())
        ? [
            {
              row: index + 2,
              fields: indexes.map((column) => record[column]?.trim() ?? ""),
            },
          ]
        : []
    ),
  }
}

export function readLog(layerText: string, sampleText: string): Result {
  if (!layerText.trim())
    return { problem: { key: "missingLayers", table: "layers" } }
  const layersInput = rows(
    layerText,
    ["top", "bottom", "description"],
    "layers"
  )
  if (layersInput.problem) return { problem: layersInput.problem }
  const layers: (Layer & { row: number })[] = []
  for (const { row, fields } of layersInput.values) {
    const [first, last, description] = fields as [string, string, string]
    const top = depth(first)
    const bottom = depth(last)
    if (!(bottom > top) || !description) {
      return { problem: { key: "invalidRow", table: "layers", row } }
    }
    layers.push({ row, top, bottom, description })
  }
  if (!layers.length)
    return { problem: { key: "missingLayers", table: "layers" } }
  layers.sort((a, b) => a.top - b.top)
  for (let index = 1; index < layers.length; index++) {
    if (layers[index]!.top < layers[index - 1]!.bottom) {
      return {
        problem: { key: "overlap", table: "layers", row: layers[index]!.row },
      }
    }
  }

  const total = layers.at(-1)!.bottom
  const samples: Sample[] = []
  if (sampleText.trim()) {
    const samplesInput = rows(sampleText, ["depth", "label"], "samples")
    if (samplesInput.problem) return { problem: samplesInput.problem }
    for (const { row, fields } of samplesInput.values) {
      const value = depth(fields[0]!)
      const label = fields[1]!
      if (!Number.isFinite(value) || !label) {
        return { problem: { key: "invalidRow", table: "samples", row } }
      }
      if (value > total)
        return { problem: { key: "outside", table: "samples", row } }
      samples.push({ depth: value, label })
    }
    samples.sort((a, b) => a.depth - b.depth)
  }

  return { log: { layers, samples, depth: total } }
}
