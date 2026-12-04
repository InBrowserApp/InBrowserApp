import type { Frame, Unit } from "./types"

const blockSize = 2880
const cardSize = 80
const decoder = new TextDecoder("ascii")
const bitDepths = new Set([8, 16, 32, 64, -32, -64])

type ImageLayout = {
  width: number
  height: number
  offset: number
  bitpix: number
  scale: number
  zero: number
  blank: number | bigint | undefined
}
type Entry = { info: Unit; image: ImageLayout | null }

function cardValue(card: string) {
  const field = card.slice(10).trimStart()
  if (field.startsWith("'")) {
    return (
      field
        .match(/^'((?:[^']|'')*)'/)?.[1]
        ?.replaceAll("''", "'")
        .trimEnd() ?? ""
    )
  }
  return field.split("/", 1)[0]!.trim()
}

function integer(value: string | undefined, fallback?: number) {
  if (value === undefined && fallback !== undefined) return fallback
  if (!value || !/^[+-]?\d+$/.test(value))
    throw new Error("Invalid FITS integer")
  const number = Number(value)
  if (!Number.isSafeInteger(number))
    throw new Error("FITS integer is out of range")
  return number
}

function real(value: string | undefined, fallback: number) {
  if (value === undefined) return fallback
  const number = Number(value.replace(/[Dd]/, "E"))
  if (!value || !Number.isFinite(number)) throw new Error("Invalid FITS number")
  return number
}

function padded(length: number) {
  return Math.ceil(length / blockSize) * blockSize
}

async function readHeader(file: Blob, start: number) {
  const cards: string[] = []
  const fields = new Map<string, string>()
  for (
    let offset = start;
    offset + blockSize <= file.size;
    offset += blockSize
  ) {
    const bytes = new Uint8Array(
      await file.slice(offset, offset + blockSize).arrayBuffer()
    )
    if (offset === start && bytes.every((byte) => byte === 0 || byte === 32))
      return null
    const block = decoder.decode(bytes)
    for (let index = 0; index < blockSize; index += cardSize) {
      const card = block.slice(index, index + cardSize)
      const key = card.slice(0, 8).trimEnd()
      cards.push(card.trimEnd())
      if (key === "END") return { cards, fields, offset: offset + blockSize }
      if (card.slice(8, 10) === "= " && !fields.has(key))
        fields.set(key, cardValue(card))
    }
    if (cards.length >= 100_000) break
  }
  throw new Error("Missing FITS END card")
}

export async function openFits(file: Blob) {
  const entries: Entry[] = []
  let start = 0
  while (start < file.size) {
    const header = await readHeader(file, start)
    if (!header) break
    const { cards, fields, offset } = header
    const primary = entries.length === 0
    const kind = primary ? "PRIMARY" : fields.get("XTENSION")
    if (
      (primary && !cards[0]?.startsWith("SIMPLE  = ")) ||
      (!primary && !cards[0]?.startsWith("XTENSION= ")) ||
      !kind
    ) {
      throw new Error("Invalid FITS HDU")
    }
    const bitpix = integer(fields.get("BITPIX"))
    const axisCount = integer(fields.get("NAXIS"))
    if (!bitDepths.has(bitpix) || axisCount < 0 || axisCount > 999)
      throw new Error("Invalid FITS image layout")
    const axes = Array.from({ length: axisCount }, (_, i) =>
      integer(fields.get(`NAXIS${i + 1}`))
    )
    const groups = primary && fields.get("GROUPS") === "T"
    const elementAxes = groups ? axes.slice(1) : axes
    const parameters = integer(fields.get("PCOUNT"), 0)
    const groupCount = integer(fields.get("GCOUNT"), 1)
    if (axes.some((size) => size < 0) || parameters < 0 || groupCount < 1)
      throw new Error("Invalid FITS data size")
    const elements = elementAxes.length
      ? elementAxes.reduce((a, b) => a * b, 1)
      : 0
    const size = (Math.abs(bitpix) / 8) * groupCount * (parameters + elements)
    if (!Number.isSafeInteger(size) || size > file.size - offset)
      throw new Error("FITS data is incomplete")
    const previewable =
      (primary || kind === "IMAGE") &&
      !groups &&
      groupCount === 1 &&
      parameters === 0 &&
      (axisCount === 2 || axisCount === 3) &&
      elements > 0
    const width = axes[0] ?? 0
    const height = axes[1] ?? 0
    const rawBlank = fields.get("BLANK")
    const blank =
      bitpix < 0 || rawBlank === undefined
        ? undefined
        : bitpix === 64
          ? BigInt(rawBlank)
          : integer(rawBlank)
    entries.push({
      info: {
        name: fields.get("EXTNAME") ?? "",
        kind,
        axes,
        cards,
        previewable,
      },
      image: previewable
        ? {
            width,
            height,
            offset,
            bitpix,
            blank,
            scale: real(fields.get("BSCALE"), 1),
            zero: real(fields.get("BZERO"), 0),
          }
        : null,
    })
    start = offset + padded(size)
  }
  if (!entries.length) throw new Error("Empty FITS file")
  return entries
}

function pixelReader({ bitpix, blank, scale, zero }: ImageLayout) {
  if (bitpix === 64 && Number.isInteger(scale) && Number.isInteger(zero)) {
    const multiplier = BigInt(scale)
    const shift = BigInt(zero)
    return (view: DataView, offset: number) => {
      const value = view.getBigInt64(offset)
      return value === blank ? Number.NaN : Number(value * multiplier + shift)
    }
  }
  const read: (this: DataView, offset: number) => number | bigint =
    bitpix === 8
      ? DataView.prototype.getUint8
      : bitpix === 16
        ? DataView.prototype.getInt16
        : bitpix === 32
          ? DataView.prototype.getInt32
          : bitpix === 64
            ? DataView.prototype.getBigInt64
            : bitpix === -32
              ? DataView.prototype.getFloat32
              : DataView.prototype.getFloat64
  return (view: DataView, offset: number) => {
    const value = read.call(view, offset)
    if (value === blank) return Number.NaN
    return Number(value) * scale + zero
  }
}

export async function readPlane(
  file: Blob,
  entry: Entry,
  plane: number
): Promise<Frame> {
  const image = entry.image
  if (
    !image ||
    !Number.isInteger(plane) ||
    plane < 0 ||
    plane >= (entry.info.axes[2] ?? 1)
  )
    throw new Error("Unknown FITS image plane")
  const { width, height, offset, bitpix } = image
  const step = Math.max(1, Math.ceil(Math.max(width, height) / 2048))
  const outputWidth = Math.ceil(width / step)
  const outputHeight = Math.ceil(height / step)
  const values = new Float64Array(outputWidth * outputHeight)
  const byteSize = Math.abs(bitpix) / 8
  const rowBytes = width * byteSize
  const imageStart = offset + plane * height * rowBytes
  const read = pixelReader(image)
  const sample: number[] = []
  const sampleStep = Math.max(1, Math.floor(values.length / 20_000))
  let low = Infinity
  let high = -Infinity
  let view = new DataView(new ArrayBuffer(0))
  let start = imageStart
  const maxRead = 4 * 1024 ** 2
  const end = imageStart + height * rowBytes
  for (let y = 0; y < outputHeight; y++) {
    // FITS arrays begin at the lower left. The canvas begins at the upper left.
    const rowStart = imageStart + (height - 1 - y * step) * rowBytes
    for (let x = 0; x < outputWidth; x++) {
      const position = rowStart + x * step * byteSize
      if (position < start || position + byteSize > start + view.byteLength) {
        start =
          rowBytes <= maxRead
            ? Math.max(imageStart, rowStart - maxRead + rowBytes)
            : position
        view = new DataView(
          await file.slice(start, Math.min(start + maxRead, end)).arrayBuffer()
        )
      }
      const index = y * outputWidth + x
      const value = read(view, position - start)
      values[index] = value
      if (!Number.isFinite(value)) continue
      low = Math.min(low, value)
      high = Math.max(high, value)
      if (index % sampleStep === 0) sample.push(value)
    }
  }
  const full: [number, number] = low === Infinity ? [0, 1] : [low, high]
  sample.sort((a, b) => a - b)
  const autoLow = sample[Math.floor((sample.length - 1) * 0.01)]
  const autoHigh = sample[Math.ceil((sample.length - 1) * 0.99)]
  return {
    width: outputWidth,
    height: outputHeight,
    values,
    full,
    auto:
      autoLow !== undefined && autoHigh !== undefined && autoLow < autoHigh
        ? [autoLow, autoHigh]
        : full,
  }
}
