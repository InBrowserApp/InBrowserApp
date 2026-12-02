import { checkRange, dataView, DiscError, SECTOR_SIZE, utf16be } from "./source"

import type { DiscEntry, DiscFolder, DiscSource, DiscVolume } from "./source"

type Address = { block: number; partition: number }
type Partition = { start: number; length: number }
type Extent = { offset: number | null; size: number }

function address(view: DataView, offset: number): Address {
  return {
    block: view.getUint32(offset + 4, true),
    partition: view.getUint16(offset + 8, true),
  }
}

function decodeName(bytes: Uint8Array) {
  if (bytes[0] === 16) return utf16be.decode(bytes.subarray(1))
  return Array.from(bytes.subarray(1), (byte) =>
    String.fromCharCode(byte)
  ).join("")
}

export async function openUdf(
  source: DiscSource
): Promise<DiscVolume | undefined> {
  const totalBlocks = Math.floor(source.size / SECTOR_SIZE)
  const anchors = [256, totalBlocks - 257, totalBlocks - 1]
  for (const block of anchors) {
    if (block < 256 || block >= totalBlocks) continue
    const candidate = dataView(
      await source.read(block * SECTOR_SIZE, SECTOR_SIZE)
    )
    if (
      candidate.getUint16(0, true) !== 2 ||
      candidate.getUint32(12, true) !== block
    )
      continue
    const main = await readVolume(
      source,
      candidate.getUint32(20, true),
      candidate.getUint32(16, true)
    )
    if (main) return main
    return readVolume(
      source,
      candidate.getUint32(28, true),
      candidate.getUint32(24, true)
    )
  }
  return undefined
}

async function readVolume(source: DiscSource, start: number, length: number) {
  const partitions = new Map<number, Partition>()
  let volume: Uint8Array | undefined
  checkRange(source.size, start * SECTOR_SIZE, length)
  for (let offset = 0; offset + SECTOR_SIZE <= length; offset += SECTOR_SIZE) {
    const bytes = await source.read(start * SECTOR_SIZE + offset, SECTOR_SIZE)
    const descriptor = dataView(bytes)
    const type = descriptor.getUint16(0, true)
    if (type === 8) break
    if (type === 5) {
      partitions.set(descriptor.getUint16(22, true), {
        start: descriptor.getUint32(188, true),
        length: descriptor.getUint32(192, true),
      })
    }
    if (type === 6) volume = bytes
  }
  if (!volume) return undefined
  const logical = dataView(volume)
  if (logical.getUint32(212, true) !== SECTOR_SIZE) return undefined

  const maps: (Partition | undefined)[] = []
  const tableEnd = 440 + logical.getUint32(264, true)
  if (tableEnd > volume.length) throw new DiscError("invalidImage")
  for (let offset = 440; offset + 2 <= tableEnd;) {
    const type = volume[offset]
    const size = volume[offset + 1]!
    if (size < 2 || offset + size > tableEnd)
      throw new DiscError("invalidImage")
    maps.push(
      type === 1 && size === 6
        ? partitions.get(logical.getUint16(offset + 4, true))
        : undefined
    )
    offset += size
  }

  function position({ block, partition }: Address, length: number) {
    const map = maps[partition]
    if (!map) throw new DiscError("unsupportedFilesystem")
    checkRange(map.length * SECTOR_SIZE, block * SECTOR_SIZE, length)
    return (map.start + block) * SECTOR_SIZE
  }

  async function readBlock(target: Address) {
    return source.read(position(target, SECTOR_SIZE), SECTOR_SIZE)
  }

  const set = dataView(await readBlock(address(logical, 248)))
  if (set.getUint16(0, true) !== 256) return undefined

  async function fileInfo(target: Address) {
    const bytes = await readBlock(target)
    const view = dataView(bytes)
    const tag = view.getUint16(0, true)
    if (tag !== 261 && tag !== 266) throw new DiscError("invalidImage")
    const size = Number(view.getBigUint64(56, true))
    const lengthOffset = tag === 261 ? 168 : 208
    const dataOffset = lengthOffset + 8 + view.getUint32(lengthOffset, true)
    const dataLength = view.getUint32(lengthOffset + 4, true)
    checkRange(bytes.length, dataOffset, dataLength)
    const allocation = view.getUint16(34, true) & 7
    const payload = bytes.subarray(dataOffset, dataOffset + dataLength)
    if (allocation === 3) {
      checkRange(payload.length, 0, size)
      return {
        size,
        contents: async () => new Blob([payload.subarray(0, size)]),
      }
    }

    const extents: Extent[] = []
    const seen = new Set<number>()
    let remaining = size
    if (allocation !== 0 && allocation !== 1)
      throw new DiscError("unsupportedFilesystem")
    const step = allocation === 0 ? 8 : 16
    let descriptors = dataView(payload)
    for (
      let cursor = 0;
      remaining > 0 && cursor + step <= descriptors.byteLength;
    ) {
      const lengthAndType = descriptors.getUint32(cursor, true)
      const kind = lengthAndType >>> 30
      const length = lengthAndType & 0x3fffffff
      const extent =
        allocation === 0
          ? {
              block: descriptors.getUint32(cursor + 4, true),
              partition: target.partition,
            }
          : address(descriptors, cursor)
      if (kind === 3) {
        const offset = position(extent, length)
        if (seen.has(offset)) throw new DiscError("invalidImage")
        seen.add(offset)
        const extra = dataView(await source.read(offset, length))
        if (extra.byteLength < 24 || extra.getUint16(0, true) !== 258)
          throw new DiscError("invalidImage")
        const size = extra.getUint32(20, true)
        checkRange(extra.byteLength, 24, size)
        descriptors = new DataView(extra.buffer, extra.byteOffset + 24, size)
        cursor = 0
        continue
      }
      cursor += step
      const size = Math.min(remaining, length)
      extents.push({ offset: kind === 0 ? position(extent, size) : null, size })
      remaining -= size
    }
    if (remaining !== 0) throw new DiscError("invalidImage")
    return {
      size,
      async contents() {
        const chunks = []
        for (const { offset, size } of extents) {
          chunks.push(
            offset === null
              ? new Blob([new Uint8Array(size)])
              : await source.blob(offset, size)
          )
        }
        return chunks.length === 1 ? chunks[0]! : new Blob(chunks)
      },
    }
  }

  function folder(name: string, target: Address): DiscFolder {
    return {
      name,
      kind: "folder",
      async list() {
        const entries: DiscEntry[] = []
        const data = await (
          await (await fileInfo(target)).contents()
        ).arrayBuffer()
        const bytes = new Uint8Array(data)
        const view = new DataView(data)
        for (let cursor = 0; cursor + 38 <= bytes.length;) {
          if (view.getUint16(cursor, true) !== 257)
            throw new DiscError("invalidImage")
          const flags = bytes[cursor + 18]!
          const nameLength = bytes[cursor + 19]!
          const entry = address(view, cursor + 20)
          const nameOffset = cursor + 38 + view.getUint16(cursor + 36, true)
          checkRange(bytes.length, nameOffset, nameLength)
          cursor = Math.ceil((nameOffset + nameLength) / 4) * 4
          if (!nameLength || flags & 0xc) continue
          const name = decodeName(
            bytes.subarray(nameOffset, nameOffset + nameLength)
          )
          if (flags & 2) entries.push(folder(name, entry))
          else {
            const file = await fileInfo(entry)
            entries.push({
              name,
              size: file.size,
              kind: "file",
              download: file.contents,
            })
          }
        }
        return entries
      },
    }
  }

  const labelLength = volume[211]!
  const label = decodeName(volume.subarray(84, 84 + Math.min(labelLength, 127)))
  return { label, root: folder("", address(set, 400)) }
}
