export type Trace = "S11" | "S21" | "S12" | "S22"
export type Complex = readonly [real: number, imaginary: number]
type Point = { hz: number; values: Complex[] }

export type Network = {
  ports: 1 | 2
  traces: Trace[]
  reference: number[]
  points: Point[]
}

export type ParseResult =
  | { network: Network }
  | { error: "invalid" | "unsupported"; line: number }

const multipliers = { HZ: 1, KHZ: 1e3, MHZ: 1e6, GHZ: 1e9 }
type FrequencyUnit = keyof typeof multipliers
type DataFormat = "RI" | "MA" | "DB"
type Matrix = "FULL" | "UPPER" | "LOWER"
type FileOptions = {
  unit: FrequencyUnit
  format: DataFormat
  reference: number[]
}
const defaults: FileOptions = { unit: "GHZ", format: "MA", reference: [50] }

function tokens(text: string) {
  return text ? text.split(/\s+/) : []
}

function number(word: string) {
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[ed][+-]?\d+)?$/i.test(word)
    ? Number(word.replace(/[dD]/, "e"))
    : NaN
}

function positive(words: string[]) {
  const values = words.map(number)
  return values.every((x) => Number.isFinite(x) && x > 0) ? values : null
}

function parseOptionLine(
  text: string
): FileOptions | { error: "invalid" | "unsupported" } {
  const options = { ...defaults }
  const fields = tokens(text.slice(1).trim().toUpperCase())
  for (let i = 0; i < fields.length; i++) {
    const field = fields[i]!
    if (field in multipliers) options.unit = field as FrequencyUnit
    else if (field === "RI" || field === "MA" || field === "DB")
      options.format = field
    else if (field === "R") {
      const reference: number[] = []
      while (i + 1 < fields.length) {
        const value = number(fields[i + 1]!)
        if (Number.isNaN(value)) break
        if (!Number.isFinite(value) || value <= 0) return { error: "invalid" }
        reference.push(value)
        i++
      }
      if (!reference.length) return { error: "invalid" }
      options.reference = reference
    } else if (field !== "S") {
      return { error: /^[YZGH]$/.test(field) ? "unsupported" : "invalid" }
    }
  }
  return options
}

function complex(a: number, b: number, format: DataFormat): Complex {
  if (format === "RI") return [a, b]
  const magnitude = format === "DB" ? 10 ** (a / 20) : a
  const phase = b * (Math.PI / 180)
  return [magnitude * Math.cos(phase), magnitude * Math.sin(phase)]
}

export function parseTouchstone(text: string, filename: string): ParseResult {
  const extension = /\.s(\d+)p$/i.exec(filename)
  const filePorts = extension ? Number(extension[1]) : undefined
  let ports = filePorts
  let options: FileOptions | undefined
  let references: number[] | undefined
  let matrix: Matrix = "FULL"
  let reversed = false
  let expectedPoints: number | undefined
  let information = false
  let version2 = false
  let networkData = false

  const points: Point[] = []
  const pending: number[] = []
  let line = 0
  const invalid = (): ParseResult => ({ error: "invalid", line })
  const unsupported = (): ParseResult => ({ error: "unsupported", line })

  for (const source of text.split(/\r\n?|\n/)) {
    line++
    const data = source.split("!", 1)[0]!.trim()
    if (!data) continue
    const keyword = /^\[([^\]]+)\]\s*(.*)$/.exec(data)
    if (keyword) {
      const key = keyword[1]!.toUpperCase()
      const value = keyword[2]!.trim().toUpperCase()
      if (key === "END INFORMATION") information = false
      if (information) continue
      switch (key) {
        case "VERSION":
          if (!/^[12]\.[01]$/.test(value)) return unsupported()
          version2 = value.startsWith("2.")
          break
        case "NUMBER OF PORTS":
          ports = number(value)
          if (ports !== 1 && ports !== 2) return unsupported()
          break
        case "NUMBER OF FREQUENCIES":
          expectedPoints = number(value)
          if (!Number.isSafeInteger(expectedPoints) || expectedPoints < 1)
            return invalid()
          break
        case "TWO-PORT DATA ORDER":
          if (value !== "21_12" && value !== "12_21") return invalid()
          reversed = value === "12_21"
          break
        case "MATRIX FORMAT":
          if (value !== "FULL" && value !== "LOWER" && value !== "UPPER")
            return invalid()
          matrix = value
          break
        case "REFERENCE": {
          const next = positive(tokens(value))
          if (!next) return invalid()
          references = next
          break
        }
        case "MIXED-MODE ORDER":
          return unsupported()
        case "BEGIN INFORMATION":
          information = true
          break
        case "NETWORK DATA":
          networkData = true
          break
        case "NOISE DATA":
        case "END":
          if (!points.length || pending.length) return invalid()
          break
      }
      if (key === "NOISE DATA" || key === "END") break
      continue
    }
    if (information) continue
    if (data.startsWith("#")) {
      if (options) continue
      const settings = parseOptionLine(data)
      if ("error" in settings) return { error: settings.error, line }
      options = settings
      continue
    }

    if (ports !== 1 && ports !== 2) return unsupported()
    if (version2 && !networkData) {
      if (!references) return invalid()
      const additional = positive(tokens(data))
      if (!additional) return invalid()
      references = references.concat(additional)
      continue
    }
    const values = tokens(data).map(number)
    if (values.some((x) => !Number.isFinite(x))) return invalid()
    const count = ports === 1 ? 1 : matrix === "FULL" ? 4 : 3
    const recordLength = 1 + count * 2
    const lastFrequency = points.at(-1)?.hz ?? -1
    const { unit, format } = options ?? defaults
    if (
      !version2 &&
      ports === 2 &&
      !pending.length &&
      values.length === 5 &&
      values[0]! * multipliers[unit] <= lastFrequency
    ) {
      // Version 1 two-port files can end in a separate five-column noise sweep.
      break
    }
    for (const value of values) pending.push(value)
    let offset = 0
    while (pending.length - offset >= recordLength) {
      const hz = pending[offset]! * multipliers[unit]
      if (!Number.isFinite(hz) || hz < (points.at(-1)?.hz ?? 0))
        return invalid()
      const samples: Complex[] = []
      for (let i = 0; i < count; i++) {
        const a = pending[offset + 1 + 2 * i]!
        if (format === "MA" && a < 0) return invalid()
        const pair = complex(a, pending[offset + 2 + 2 * i]!, format)
        if (!Number.isFinite(Math.hypot(...pair))) return invalid()
        samples.push(pair)
      }
      const values =
        count === 3
          ? [samples[0]!, samples[1]!, samples[1]!, samples[2]!]
          : samples
      points.push({ hz, values })
      offset += recordLength
    }
    pending.splice(0, offset)
  }

  if (ports !== 1 && ports !== 2) return unsupported()
  if (
    !points.length ||
    pending.length ||
    (expectedPoints !== undefined && points.length !== expectedPoints)
  )
    return invalid()
  const fileReference = references ?? (options ?? defaults).reference
  if (
    fileReference.length !== ports &&
    (references || fileReference.length !== 1)
  )
    return invalid()
  const reference =
    ports === 2 && fileReference.length === 1
      ? [fileReference[0]!, fileReference[0]!]
      : fileReference
  const traces: Trace[] =
    ports === 1
      ? ["S11"]
      : reversed && matrix === "FULL"
        ? ["S11", "S12", "S21", "S22"]
        : ["S11", "S21", "S12", "S22"]
  return { network: { ports, traces, reference, points } }
}
