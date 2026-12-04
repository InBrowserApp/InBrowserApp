import { fileTypes, tensorTypes } from "./types"

const blockSize = 64 * 1024
const metadataKeyLimit = 65_535
const tensorNameLimit = 64
const valuePreview = 512
const arrayPreview = 6

const layouts = [
  ["UINT8", 1],
  ["INT8", 1],
  ["UINT16", 2],
  ["INT16", 2],
  ["UINT32", 4],
  ["INT32", 4],
  ["FLOAT32", 4],
  ["BOOL", 1],
  ["STRING", 0],
  ["ARRAY", 0],
  ["UINT64", 8],
  ["INT64", 8],
  ["FLOAT64", 8],
] as const
const stringType = 8
const arrayType = 9

type Scalar = number | string | boolean | bigint
type Value =
  | { scalar: Scalar }
  | { preview: Scalar[]; count: number; itemType: string }

class Cursor {
  position = 0
  little = true
  private start = 0
  private block = new Uint8Array(0)

  constructor(private readonly file: Blob) {}

  get remaining() {
    return this.file.size - this.position
  }

  skip(length: number) {
    if (
      !Number.isSafeInteger(length) ||
      length < 0 ||
      length > this.remaining
    ) {
      throw new Error("Truncated GGUF data")
    }
    this.position += length
  }

  async bytes(length: number) {
    const position = this.position
    this.skip(length)
    if (position + length > this.start + this.block.length) {
      this.start = position
      const source = this.file.slice(
        position,
        position + Math.max(blockSize, length)
      )
      this.block = new Uint8Array(await source.arrayBuffer())
    }
    const offset = position - this.start
    return this.block.subarray(offset, offset + length)
  }

  async view(length: number) {
    const data = await this.bytes(length)
    return new DataView(data.buffer, data.byteOffset, data.byteLength)
  }

  async u32() {
    return (await this.view(4)).getUint32(0, this.little)
  }

  async u64() {
    return (await this.view(8)).getBigUint64(0, this.little)
  }

  async count(minimumBytes: number, limit = Number.MAX_SAFE_INTEGER) {
    const count = await this.u64()
    if (
      count > BigInt(limit) ||
      count > BigInt(Math.floor(this.remaining / minimumBytes))
    ) {
      throw new Error("Invalid GGUF length or count")
    }
    return Number(count)
  }

  async text(maxBytes: number, exact = false) {
    const length = await this.count(
      1,
      exact ? maxBytes : Number.MAX_SAFE_INTEGER
    )
    const bytes = await this.bytes(Math.min(maxBytes, length))
    const clipped = length > bytes.length
    this.skip(length - bytes.length)
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes, {
      stream: clipped,
    })
    return clipped ? `${text}…` : text
  }
}

async function readScalar(cursor: Cursor, type: number): Promise<Scalar> {
  const layout = layouts[type]
  if (!layout || type === arrayType) throw new Error("Invalid GGUF scalar type")
  if (type === stringType) return cursor.text(valuePreview)
  const view = await cursor.view(layout[1])
  const { little } = cursor
  switch (type) {
    case 0:
      return view.getUint8(0)
    case 1:
      return view.getInt8(0)
    case 2:
      return view.getUint16(0, little)
    case 3:
      return view.getInt16(0, little)
    case 4:
      return view.getUint32(0, little)
    case 5:
      return view.getInt32(0, little)
    case 6:
      return view.getFloat32(0, little)
    case 7: {
      const value = view.getUint8(0)
      if (value > 1) throw new Error("Invalid GGUF boolean")
      return value === 1
    }
    case 10:
      return view.getBigUint64(0, little)
    case 11:
      return view.getBigInt64(0, little)
    case 12:
      return view.getFloat64(0, little)
    default:
      throw new Error("Invalid GGUF value type")
  }
}

async function readArray(cursor: Cursor, depth = 0): Promise<Value> {
  if (depth >= 8) throw new Error("GGUF arrays nest too deeply")
  const item = await cursor.u32()
  const layout = layouts[item]
  if (!layout) throw new Error("Invalid GGUF array element type")
  const count = await cursor.count(layout[1] || (item === stringType ? 8 : 12))
  const sampled = depth === 0 ? Math.min(count, arrayPreview) : 0
  const preview: Scalar[] = []

  for (let i = 0; i < sampled && item !== arrayType; i++) {
    preview.push(await readScalar(cursor, item))
  }

  if (layout[1]) {
    cursor.skip((count - sampled) * layout[1])
  } else if (item === stringType) {
    for (let i = sampled; i < count; i++) cursor.skip(await cursor.count(1))
  } else {
    for (let i = 0; i < count; i++) await readArray(cursor, depth + 1)
  }

  return { preview, count, itemType: layout[0] }
}

export async function readGgufHeader(file: Blob) {
  const cursor = new Cursor(file)
  const signature = await cursor.bytes(4)
  if (String.fromCharCode(...signature) !== "GGUF")
    throw new Error("Invalid GGUF signature")
  const versionBytes = await cursor.view(4)
  const leVersion = versionBytes.getUint32(0, true)
  const version =
    leVersion === 2 || leVersion === 3
      ? leVersion
      : versionBytes.getUint32(0, false)
  cursor.little = version === leVersion
  if (version !== 3 && !(version === 2 && cursor.little)) {
    throw new Error("Unsupported GGUF version")
  }

  const tensorCount = await cursor.count(24, 200_000)
  const metadataCount = await cursor.count(13, 100_000)
  const values = new Map<string, Value>()
  const metadata: { key: string; type: string; value: Value }[] = []
  for (let i = 0; i < metadataCount; i++) {
    const key = await cursor.text(metadataKeyLimit, true)
    const type = await cursor.u32()
    const layout = layouts[type]
    if (!key || !layout || values.has(key))
      throw new Error("Invalid GGUF metadata")
    const value: Value =
      type === arrayType
        ? await readArray(cursor)
        : { scalar: await readScalar(cursor, type) }
    metadata.push({ key, type: layout[0], value })
    values.set(key, value)
  }

  function scalar(key: string) {
    const value = values.get(key)
    return value && "scalar" in value ? value.scalar : undefined
  }

  const alignment = scalar("general.alignment") ?? 32
  if (
    typeof alignment !== "number" ||
    !Number.isInteger(alignment) ||
    alignment < 8 ||
    alignment % 8
  ) {
    throw new Error("Invalid GGUF alignment")
  }

  const tensors: { name: string; shape: bigint[]; type: string }[] = []
  const names = new Set<string>()
  const alignmentBytes = BigInt(alignment)
  let lastOffset = 0n
  let elements = 0n
  for (let i = 0; i < tensorCount; i++) {
    const name = await cursor.text(tensorNameLimit, true)
    const dimensions = await cursor.u32()
    if (!name || names.has(name) || dimensions > 4)
      throw new Error("Invalid GGUF tensor")
    names.add(name)
    const shape: bigint[] = []
    for (let axis = 0; axis < dimensions; axis++) shape.push(await cursor.u64())
    const type = await cursor.u32()
    const offset = await cursor.u64()
    if (offset % alignmentBytes !== 0n)
      throw new Error("Invalid GGUF tensor offset")
    if (offset > lastOffset) lastOffset = offset
    tensors.push({ name, shape, type: tensorTypes[type] ?? `#${type}` })
    elements += shape.reduce((size, dimension) => size * dimension, 1n)
  }
  const dataStart = BigInt(Math.ceil(cursor.position / alignment) * alignment)
  if (tensorCount && dataStart + lastOffset >= BigInt(file.size)) {
    throw new Error("Invalid GGUF tensor offset")
  }

  const name = scalar("general.name")
  const architecture = scalar("general.architecture")
  const fileType = scalar("general.file_type")
  return {
    version,
    little: cursor.little,
    name: typeof name === "string" ? name : "",
    architecture: typeof architecture === "string" ? architecture : "",
    fileType:
      typeof fileType === "number"
        ? (fileTypes[fileType] ?? `#${fileType}`)
        : "",
    elements,
    tensors,
    metadata,
  }
}
