type Rgb = [number, number, number]

export type CubeLut = {
  size: number
  min: Rgb
  max: Rgb
  values: Float32Array<ArrayBuffer>
}

export class CubeError extends Error {
  constructor(readonly code: "invalidLut" | "unsupportedLut") {
    super(code)
  }
}

const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i
const maxSize = 65

function readNumbers(parts: string[], count: number) {
  if (parts.length !== count) throw new CubeError("invalidLut")
  return parts.map((part) => {
    const value = Number(part)
    if (!decimal.test(part) || !Number.isFinite(value))
      throw new CubeError("invalidLut")
    return value
  })
}

export function parseCube(text: string): CubeLut {
  let size = 0
  let minimum: Rgb | undefined
  let maximum: Rgb | undefined
  let table: Float32Array<ArrayBuffer> | undefined
  let offset = 0

  for (const entry of text.matchAll(/[^\r\n]+/g)) {
    const line = entry[0].split("#", 1)[0]!.trim()
    if (!line) continue

    const tokens = line.split(/\s+/)
    const declaration = tokens[0]?.toUpperCase()
    if (declaration === "LUT_1D_SIZE" || declaration === "LUT_1D_INPUT_RANGE")
      throw new CubeError("unsupportedLut")
    if (declaration === "TITLE") continue

    if (declaration === "LUT_3D_SIZE") {
      if (table) throw new CubeError("invalidLut")
      size = readNumbers(tokens.slice(1), 1)[0]!
      if (!Number.isInteger(size)) throw new CubeError("invalidLut")
      if (size < 2 || size > maxSize) throw new CubeError("unsupportedLut")
      table = new Float32Array(size ** 3 * 3)
      continue
    }

    if (declaration === "DOMAIN_MIN" || declaration === "DOMAIN_MAX") {
      if (offset) throw new CubeError("invalidLut")
      const domain = readNumbers(tokens.slice(1), 3) as Rgb
      if (declaration === "DOMAIN_MIN" && !minimum) minimum = domain
      else if (declaration === "DOMAIN_MAX" && !maximum) maximum = domain
      else throw new CubeError("invalidLut")
      continue
    }

    if (declaration === "LUT_3D_INPUT_RANGE") {
      if (offset || minimum || maximum) throw new CubeError("invalidLut")
      const [low, high] = readNumbers(tokens.slice(1), 2) as [number, number]
      minimum = [low, low, low]
      maximum = [high, high, high]
      continue
    }

    if (!table || offset >= table.length) throw new CubeError("invalidLut")
    const rgb = readNumbers(tokens, 3)
    if (rgb.some((value) => !Number.isFinite(Math.fround(value))))
      throw new CubeError("invalidLut")
    table.set(rgb, offset)
    offset += 3
  }

  const min = minimum ?? [0, 0, 0]
  const max = maximum ?? [1, 1, 1]
  if (
    !table ||
    offset !== table.length ||
    min.some((low, channel) => {
      const span = max[channel]! - low
      return span <= 0 || !Number.isFinite(span)
    })
  )
    throw new CubeError("invalidLut")

  return { size, min, max, values: table }
}

function axisSamples(
  minimum: number,
  maximum: number,
  size: number,
  stride: number
) {
  const last = size - 1
  return Array.from({ length: 256 }, (_, input) => {
    const value = ((input / 255 - minimum) / (maximum - minimum)) * last
    const position = Math.max(0, Math.min(last, value))
    const low = Math.floor(position)
    return {
      low: low * stride,
      high: Math.min(last, low + 1) * stride,
      weight: position - low,
    }
  })
}

function mix(from: number, to: number, fraction: number) {
  return from + (to - from) * fraction
}

export function applyCube(input: Uint8ClampedArray, lut: CubeLut) {
  const { size, min, max, values } = lut
  const red = axisSamples(min[0], max[0], size, 3)
  const green = axisSamples(min[1], max[1], size, size * 3)
  const blue = axisSamples(min[2], max[2], size, size * size * 3)
  const output = new Float32Array((input.length / 4) * 3)

  // The red index changes fastest in a .cube file, then green, then blue.
  for (let p = 0, out = 0; p < input.length; p += 4, out += 3) {
    const r = red[input[p]!]!
    const g = green[input[p + 1]!]!
    const b = blue[input[p + 2]!]!
    for (let c = 0; c < 3; c++) {
      const g0b0 = mix(
        values[r.low + g.low + b.low + c]!,
        values[r.high + g.low + b.low + c]!,
        r.weight
      )
      const g1b0 = mix(
        values[r.low + g.high + b.low + c]!,
        values[r.high + g.high + b.low + c]!,
        r.weight
      )
      const g0b1 = mix(
        values[r.low + g.low + b.high + c]!,
        values[r.high + g.low + b.high + c]!,
        r.weight
      )
      const g1b1 = mix(
        values[r.low + g.high + b.high + c]!,
        values[r.high + g.high + b.high + c]!,
        r.weight
      )
      output[out + c] = mix(
        mix(g0b0, g1b0, g.weight),
        mix(g0b1, g1b1, g.weight),
        b.weight
      )
    }
  }

  return output
}

export function blendGrade(
  input: Uint8ClampedArray,
  graded: Float32Array,
  amount: number,
  output: Uint8ClampedArray
) {
  for (let p = 0, grade = 0; p < input.length; p += 4, grade += 3) {
    output[p] = mix(input[p]!, graded[grade]! * 255, amount)
    output[p + 1] = mix(input[p + 1]!, graded[grade + 1]! * 255, amount)
    output[p + 2] = mix(input[p + 2]!, graded[grade + 2]! * 255, amount)
    output[p + 3] = input[p + 3]!
  }
}

export function exampleCube(): CubeLut {
  const size = 17
  const values = new Float32Array(size ** 3 * 3)
  let index = 0
  const unit = (value: number) => Math.max(0, Math.min(1, value))

  for (let z = 0; z < size; z++) {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const r = x / (size - 1)
        const g = y / (size - 1)
        const b = z / (size - 1)
        const light = 0.2126 * r + 0.7152 * g + 0.0722 * b
        values[index++] = unit((r - 0.5) * 1.09 + 0.5 + 0.09 * light)
        values[index++] = unit((g - 0.5) * 1.05 + 0.5 + 0.03 * light)
        values[index++] = unit(
          (b - 0.5) * 1.04 + 0.5 + 0.065 * (1 - light) - 0.11 * light
        )
      }
    }
  }
  return { size, min: [0, 0, 0], max: [1, 1, 1], values }
}
