import { checkRange, dataView, DiscError, utf8 } from "./source"

import type { DiscSource } from "./source"

const xorKey = [0xb6, 0x8c, 0xa5, 0xde]

type Chunk = { offset: number; length: number; type: number }

export async function openIsz(source: DiscSource): Promise<DiscSource> {
  const header = await source.read(0, 48)
  const view = dataView(header)
  if (utf8.decode(header.subarray(0, 4)) !== "IsZ!" || header[4]! < 48) {
    throw new DiscError("invalidImage")
  }
  if (header[16] || header[34]) throw new DiscError("unsupportedIsz")

  const sectorSize = view.getUint16(10, true)
  const size = sectorSize * view.getUint32(12, true)
  const chunkCount = view.getUint32(25, true)
  const blockSize = view.getUint32(29, true)
  const pointerSize = header[33]!
  const tableOffset = view.getUint32(35, true)
  const segmentTable = view.getUint32(39, true)
  let dataOffset = view.getUint32(43, true)

  if (
    !size ||
    !blockSize ||
    blockSize % sectorSize ||
    chunkCount !== Math.ceil(size / blockSize) ||
    dataOffset < header[4]!
  ) {
    throw new DiscError("invalidImage")
  }
  if (segmentTable) {
    const bytes = await source.read(segmentTable, 24)
    const segment = dataView(
      bytes.map((byte, index) => byte ^ xorKey[index % xorKey.length]!)
    )
    if (
      segment.getUint32(8, true) !== chunkCount ||
      segment.getUint32(20, true)
    ) {
      throw new DiscError("unsupportedIsz")
    }
    dataOffset = segment.getUint32(16, true)
  }
  if (!tableOffset) {
    checkRange(source.size, dataOffset, size)
    function position(offset: number, length: number) {
      checkRange(size, offset, length)
      return dataOffset + offset
    }
    return {
      size,
      read: (offset, length) => source.read(position(offset, length), length),
      blob: (offset, length) => source.blob(position(offset, length), length),
    }
  }
  if (pointerSize < 1 || pointerSize > 4) throw new DiscError("invalidImage")

  const table = await source.read(tableOffset, chunkCount * pointerSize)
  const typeBase = 2 ** (pointerSize * 8 - 2)
  const chunks: Chunk[] = []
  let offset = dataOffset
  for (let index = 0; index < table.length; index += pointerSize) {
    let pointer = 0
    for (let byte = 0; byte < pointerSize; byte++) {
      const position = index + byte
      pointer +=
        (table[position]! ^ xorKey[position % xorKey.length]!) * 256 ** byte
    }
    const type = Math.floor(pointer / typeBase)
    const length = type === 0 ? 0 : pointer % typeBase
    chunks.push({ offset, length, type })
    offset += length
  }
  checkRange(source.size, dataOffset, offset - dataOffset)

  let cached:
    | { index: number; data: Promise<Uint8Array<ArrayBuffer>> }
    | undefined
  function readBlock(index: number) {
    if (cached?.index === index) return cached.data
    const length = Math.min(blockSize, size - index * blockSize)
    const data = decodeBlock(source, chunks[index]!, length)
    cached = { index, data }
    return data
  }

  async function* pieces(offset: number, length: number) {
    while (length) {
      const inBlock = offset % blockSize
      const count = Math.min(length, blockSize - inBlock)
      const data = await readBlock(Math.floor(offset / blockSize))
      yield data.subarray(inBlock, inBlock + count)
      offset += count
      length -= count
    }
  }

  return {
    size,
    async read(offset, length) {
      checkRange(size, offset, length)
      const output = new Uint8Array(length)
      let cursor = 0
      for await (const part of pieces(offset, length)) {
        output.set(part, cursor)
        cursor += part.length
      }
      return output
    },
    async blob(offset, length) {
      checkRange(size, offset, length)
      const parts: BlobPart[] = []
      for await (const part of pieces(offset, length)) parts.push(part)
      return new Blob(parts)
    },
  }
}

async function decodeBlock(source: DiscSource, chunk: Chunk, size: number) {
  if (chunk.type === 0) return new Uint8Array(size)
  const bytes = await source.read(chunk.offset, chunk.length)
  if (chunk.type === 1) {
    if (bytes.length !== size) throw new DiscError("invalidImage")
    return bytes
  }
  if (chunk.type === 2) {
    const stream = new Blob([bytes])
      .stream()
      .pipeThrough(new DecompressionStream("deflate"))
    const reader = stream.getReader()
    const output = new Uint8Array(size)
    let offset = 0
    try {
      for (
        let part = await reader.read();
        !part.done;
        part = await reader.read()
      ) {
        output.set(part.value, offset)
        offset += part.value.length
      }
    } finally {
      reader.releaseLock()
    }
    if (offset !== size) throw new DiscError("invalidImage")
    return output
  }
  const { default: bzip } = await import("seek-bzip")
  // UltraISO overwrites the first three bzip2 signature bytes.
  bytes.set([0x42, 0x5a, 0x68])
  const output = new Uint8Array(size)
  let offset = 0
  bzip.decode(bytes, {
    writeByte(byte) {
      if (offset >= size) throw new DiscError("invalidImage")
      output[offset++] = byte
    },
  })
  if (offset !== size) throw new DiscError("invalidImage")
  return output
}
