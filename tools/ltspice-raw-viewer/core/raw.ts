type Variable = { name: string; kind: string }
export type Samples = {
  plot: string
  complex: boolean
  stepped: boolean
  logarithmic: boolean
  variables: Variable[]
  axis: Variable | undefined
  points: number
  x: (point: number) => number
  real: (point: number, variable: number) => number
  imaginary: (point: number, variable: number) => number
}
export type RawResult = { data: Samples } | { error: "invalid" | "unsupported" }

function header(bytes: Uint8Array) {
  const wide = (bytes[0] === 0xff && bytes[1] === 0xfe) || bytes[1] === 0
  const width = wide ? 2 : 1
  const decoder = new TextDecoder(wide ? "utf-16le" : "utf-8")
  let start = 0
  for (let end = 0; end < bytes.length; end += width) {
    if (bytes[end] !== 10) continue
    const lineEnd = bytes[end - width] === 13 ? end - width : end
    if (lineEnd - start === 7 * width) {
      const label = decoder.decode(bytes.subarray(start, lineEnd))
      if (label === "Binary:" || label === "Values:") {
        return {
          text: decoder.decode(bytes.subarray(0, start)),
          offset: end + width,
          binary: label === "Binary:",
          decoder,
        }
      }
    }
    start = end + width
  }
  return undefined
}

function readVariables(text: string, expected: number) {
  const rows = text.trim().split(/\r?\n/)
  if (rows.length !== expected) return
  const variables: Variable[] = []
  for (const [index, row] of rows.entries()) {
    const match = /^\s*(\d+)\s+(\S+)\s+(\S+)/.exec(row)
    if (!match || Number(match[1]) !== index) return
    variables.push({ name: match[2]!, kind: match[3]!.toLowerCase() })
  }
  return variables
}

type Readers = Pick<Samples, "real" | "imaginary">
const noImaginary = () => 0

function binaryReaders(
  buffer: ArrayBuffer,
  offset: number,
  points: number,
  variables: number,
  complex: boolean,
  fast: boolean,
  doubles: boolean
): Readers | undefined {
  const size = complex ? 16 : doubles ? 8 : 4
  // LTspice writes the first real variable as a double even in axisless plots.
  const firstSize = Math.max(8, size)
  const stride = firstSize + (variables - 1) * size
  const end = offset + stride * points
  if (!Number.isSafeInteger(end) || end > buffer.byteLength) return
  const data = new DataView(buffer)
  const position = (point: number, index: number) => {
    const before = index === 0 ? 0 : firstSize + (index - 1) * size
    if (fast) {
      const valueSize = index === 0 ? firstSize : size
      return offset + before * points + point * valueSize
    }
    return offset + point * stride + before
  }
  const real: Readers["real"] = (point, index) => {
    const byte = position(point, index)
    return index > 0 && size === 4
      ? data.getFloat32(byte, true)
      : data.getFloat64(byte, true)
  }
  const imaginary: Readers["imaginary"] = complex
    ? (point, index) => data.getFloat64(position(point, index) + 8, true)
    : noImaginary
  return { real, imaginary }
}

function textReaders(
  text: string,
  variables: number,
  points: number,
  complex: boolean
): Readers | undefined {
  const values = text
    .replace(/\(\s*/g, "")
    .replace(/\s*\)/g, "")
    .replace(/\s*,\s*/g, ",")
    .trim()
    .split(/\s+/)
  if (values.length < points * (1 + variables)) return
  const reals = new Float64Array(points * variables)
  const imaginaries = complex ? new Float64Array(points * variables) : undefined
  let start = 0
  const numeric =
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$|^[+-]?(?:inf(?:inity)?|nan)$/i
  for (let point = 0; point < points; point++) {
    if (Number(values[start++]) !== point) return
    for (let variable = 0; variable < variables; variable++) {
      const parts = values[start++]!.split(",")
      if (
        parts.length !== (complex ? 2 : 1) ||
        !parts.every((part) => numeric.test(part))
      )
        return
      const index = point * variables + variable
      reals[index] = Number(parts[0])
      if (imaginaries) imaginaries[index] = Number(parts[1])
    }
  }
  return {
    real: (point, variable) => reals[point * variables + variable]!,
    imaginary: imaginaries
      ? (point, variable) => imaginaries[point * variables + variable]!
      : noImaginary,
  }
}

export function parseRaw(buffer: ArrayBuffer): RawResult {
  const bytes = new Uint8Array(buffer)
  const section = header(bytes)
  if (!section) return { error: "invalid" }

  const [properties, variableText] = section.text.split(/^Variables:\s*$/m)
  if (!properties || !variableText) return { error: "invalid" }
  const fields = new Map(
    properties.split(/\r?\n/).flatMap((line) => {
      const separator = line.indexOf(":")
      return separator < 0
        ? []
        : [
            [
              line.slice(0, separator).trim(),
              line.slice(separator + 1).trim(),
            ] as const,
          ]
    })
  )
  const points = Number(fields.get("No. Points"))
  const count = Number(fields.get("No. Variables"))
  const plot = fields.get("Plotname") ?? ""
  if (
    !Number.isSafeInteger(points) ||
    points < 1 ||
    !Number.isSafeInteger(count) ||
    count < 1
  )
    return { error: "invalid" }

  const flags = new Set(fields.get("Flags")?.toLowerCase().split(/\s+/))
  const complex = flags.has("complex")
  const command = fields.get("Command") ?? ""
  if (flags.has("real") === complex || /ngspice|xyce|qspice/i.test(command))
    return { error: "unsupported" }

  const variables = readVariables(variableText, count)
  if (!variables) return { error: "invalid" }
  const first = variables[0]!
  const axis =
    flags.has("forward") || /^(?:time|frequency)$/.test(first.kind)
      ? first
      : undefined
  if (axis && variables.length === 1) return { error: "invalid" }
  const readers = section.binary
    ? binaryReaders(
        buffer,
        section.offset,
        points,
        count,
        complex,
        flags.has("fastaccess"),
        flags.has("double")
      )
    : textReaders(
        section.decoder.decode(bytes.subarray(section.offset)),
        count,
        points,
        complex
      )
  if (!readers) return { error: "invalid" }

  const x = !axis
    ? (point: number) => point + 1
    : axis.kind === "time"
      ? (point: number) => Math.abs(readers.real(point, 0))
      : (point: number) => readers.real(point, 0)
  return {
    data: {
      points,
      variables,
      plot,
      complex,
      stepped: flags.has("stepped"),
      logarithmic: flags.has("log"),
      axis,
      x,
      ...readers,
    },
  }
}
