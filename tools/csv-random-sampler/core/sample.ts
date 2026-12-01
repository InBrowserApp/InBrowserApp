import { parseDecimalText } from "@workspace/localized-number"
import {
  encodeCsv,
  parseCsv,
  readCsv,
  serializeCsv,
} from "@workspace/record-csv/table"
import type { CsvDocument } from "@workspace/record-csv/table"

type SampleMode = "rows" | "percentage"

type SampleOptions = {
  header: boolean
  lang: string
  mode: SampleMode
  seed: string
  separator?: string
  size: string
}

type Sample = {
  kind: "sample"
  blob: Blob
  csv: string
  delimiter: string
  preview: string
  seed: string
  selected: number
  total: number
}

type SampleOutcome =
  | Sample
  | { kind: "noRows" | "invalidCsv" | "invalidPercent" | "failed" }
  | { kind: "invalidRows"; total: number }

function getSampleSize(total: number, options: SampleOptions) {
  const parsed = parseDecimalText(options.size, options.lang, {
    allowOutOfRange: true,
  })
  if (parsed.kind !== "valid") return 0

  if (options.mode === "rows") {
    const count = /^\+?\d+$/.test(parsed.value) ? Number(parsed.value) : 0
    return count <= total ? count : 0
  }

  const match = /^\+?(\d+)(?:\.(\d*))?$/.exec(parsed.value)
  if (!match) return 0
  const fraction = match[2] ?? ""
  const numerator = BigInt(match[1] + fraction)
  const denominator = 100n * 10n ** BigInt(fraction.length)
  if (numerator > denominator) return 0
  return Number((BigInt(total) * numerator + denominator - 1n) / denominator)
}

function seededRandom(seed: string) {
  let state = 2166136261
  for (const char of seed) {
    state = Math.imul(state ^ char.codePointAt(0)!, 16777619)
  }
  return () => {
    // Mulberry32 returns the same 32-bit values for a given seed.
    state = (state + 0x6d2b79f5) | 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return (value ^ (value >>> 14)) >>> 0
  }
}

function sampleIndices(total: number, count: number, seed: string) {
  const next = seededRandom(seed)
  const choice = new Set<number>()
  const randomRange = 2 ** 32
  // Floyd's algorithm samples distinct positions without shuffling the source.
  for (let index = total - count; index < total; index++) {
    const range = index + 1
    const limit = randomRange - (randomRange % range)
    let random = next()
    while (random >= limit) random = next()
    const candidate = random % range
    choice.add(choice.has(candidate) ? index : candidate)
  }
  return [...choice].sort((a, b) => a - b)
}

function sampleCsv(
  source: string | Uint8Array,
  options: SampleOptions,
  name = ""
): SampleOutcome {
  let parsed: CsvDocument
  try {
    if (typeof source === "string") {
      if (!source.trim()) return { kind: "noRows" }
      parsed = parseCsv(source, name, undefined, options.separator)
    } else {
      parsed = readCsv(source, name, options.separator)
    }
  } catch (error) {
    const message = (error as Error).message
    const kind =
      message === "empty"
        ? "noRows"
        : message === "invalid"
          ? "invalidCsv"
          : "failed"
    return { kind }
  }

  const { rows, format } = parsed
  const start = Number(options.header)
  const total = rows.length - start
  if (total < 1) return { kind: "noRows" }
  const selected = getSampleSize(total, options)
  if (selected === 0) {
    return options.mode === "rows"
      ? { kind: "invalidRows", total }
      : { kind: "invalidPercent" }
  }

  const seed =
    options.seed.trim() ||
    crypto.getRandomValues(new Uint32Array(1))[0]!.toString(36)
  const sample =
    selected === total
      ? rows
      : sampleIndices(total, selected, seed).map(
          (index) => rows[index + start]!
        )
  if (options.header && sample !== rows) sample.unshift(rows[0]!)
  const csv = serializeCsv(sample, undefined, format)
  const preview =
    sample.length > 8
      ? serializeCsv(sample.slice(0, 8), undefined, format)
      : csv
  const mime =
    format.delimiter === "\t" ? "text/tab-separated-values" : "text/csv"
  return {
    kind: "sample",
    blob: new Blob([encodeCsv(csv, format)], {
      type: `${mime};charset=${format.encoding}`,
    }),
    csv,
    delimiter: format.delimiter,
    preview: preview.slice(0, 6000),
    seed,
    selected,
    total,
  }
}

export { sampleCsv }
export type { Sample, SampleMode, SampleOptions, SampleOutcome }
