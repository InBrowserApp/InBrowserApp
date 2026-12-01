const prefixSize = 8
const maxHeaderSize = 100_000_000n

type Tensor = {
  name: string
  dtype: string
  shape: number[]
  start: number
  end: number
}

export type SafetensorsHeader = {
  tensors: Tensor[]
  metadata: Record<string, string>
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isDimension(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
}

function readTensor(name: string, value: unknown): Tensor {
  if (!isRecord(value)) throw new Error("Invalid tensor")
  const { dtype, shape, data_offsets: offsets } = value
  if (
    typeof dtype !== "string" ||
    !dtype ||
    !Array.isArray(shape) ||
    !shape.every(isDimension) ||
    !Array.isArray(offsets) ||
    offsets.length !== 2
  ) {
    throw new Error("Invalid tensor declaration")
  }
  const [start, end] = offsets
  if (!isDimension(start) || !isDimension(end) || end < start) {
    throw new Error("Invalid tensor range")
  }
  return { name, dtype, shape, start, end }
}

export async function readSafetensorsHeader(
  file: Blob
): Promise<SafetensorsHeader> {
  if (file.size < prefixSize) throw new Error("Missing header length")
  const prefix = await file.slice(0, prefixSize).arrayBuffer()
  const size = new DataView(prefix).getBigUint64(0, true)
  if (size < 2n || size > maxHeaderSize)
    throw new Error("Invalid header length")
  const headerEnd = prefixSize + Number(size)
  if (headerEnd > file.size) throw new Error("Truncated header")

  const bytes = await file.slice(prefixSize, headerEnd).arrayBuffer()
  const text = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(bytes)
  const header: unknown = JSON.parse(text)
  if (!isRecord(header)) throw new Error("Invalid header")

  const { __metadata__: metadata = {} } = header
  if (
    !isRecord(metadata) ||
    Object.values(metadata).some((value) => typeof value !== "string")
  ) {
    throw new Error("Invalid file metadata")
  }

  // The declared ranges cover the payload in storage order.
  const tensors: Tensor[] = []
  for (const [name, value] of Object.entries(header)) {
    if (name !== "__metadata__") tensors.push(readTensor(name, value))
  }
  tensors.sort((a, b) => a.start - b.start || a.end - b.end)
  let payloadSize = 0
  for (const tensor of tensors) {
    if (tensor.start !== payloadSize) throw new Error("Invalid tensor ranges")
    payloadSize = tensor.end
  }
  if (payloadSize !== file.size - headerEnd) {
    throw new Error("Incomplete tensor payload")
  }

  return { tensors, metadata: metadata as Record<string, string> }
}
