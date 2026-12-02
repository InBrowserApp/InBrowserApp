import { dataView, DiscError, SECTOR_SIZE, utf16be, utf8 } from "./source"

import type { DiscEntry, DiscFolder, DiscSource, DiscVolume } from "./source"

type RecordLocation = {
  sector: number
  size: number
  unit: number
  gap: number
}

export async function openIso9660(
  source: DiscSource,
  sessionSector = 0
): Promise<DiscVolume | undefined> {
  let primary: Uint8Array | undefined
  let joliet: Uint8Array | undefined

  for (
    let offset = (sessionSector + 16) * SECTOR_SIZE;
    offset + SECTOR_SIZE <= source.size;
    offset += SECTOR_SIZE
  ) {
    const descriptor = await source.read(offset, SECTOR_SIZE)
    if (
      utf8.decode(descriptor.subarray(1, 6)) !== "CD001" ||
      descriptor[6] !== 1
    )
      break
    if (descriptor[0] === 255) break
    if (descriptor[0] === 1) primary = descriptor
    if (
      descriptor[0] === 2 &&
      /^%\/[@CE]$/.test(utf8.decode(descriptor.subarray(88, 91)))
    ) {
      joliet = descriptor
    }
  }
  if (!primary) return undefined

  const blockSize = dataView(primary).getUint16(128, true)
  if (blockSize !== SECTOR_SIZE) return undefined
  const primaryRoot = location(primary.subarray(156))
  const first = await source.read(primaryRoot.sector * blockSize, blockSize)
  const suspSkip = findSuspSkip(first.subarray(0, first[0]))
  const useJoliet = Boolean(joliet && suspSkip === undefined)
  const descriptor = useJoliet ? joliet! : primary
  const decoder = useJoliet ? utf16be : utf8

  function folder(name: string, record: RecordLocation): DiscFolder {
    return {
      kind: "folder",
      name,
      async list() {
        const result: DiscEntry[] = []
        let continued: { name: string; parts: RecordLocation[] } | undefined
        for (let position = 0; position < record.size; position += blockSize) {
          const size = Math.min(blockSize, record.size - position)
          const bytes = await source.read(
            record.sector * blockSize + position,
            size
          )
          for (let cursor = 0; cursor < bytes.length && bytes[cursor];) {
            const length = bytes[cursor]!
            const entry = bytes.subarray(cursor, cursor + length)
            cursor += length
            if (length < 34 || entry.length !== length)
              throw new DiscError("invalidImage")
            const nameLength = entry[32]!
            const rawName = entry.subarray(33, 33 + nameLength)
            if (!nameLength || rawName.length !== nameLength)
              throw new DiscError("invalidImage")
            if (nameLength === 1 && rawName[0]! <= 1) continue

            const flags = entry[25]!
            const target = location(entry)
            const rock =
              suspSkip === undefined
                ? undefined
                : await readRockRidge(
                    source,
                    entry.subarray(
                      33 +
                        nameLength +
                        (nameLength % 2 === 0 ? 1 : 0) +
                        suspSkip
                    )
                  )
            if (rock?.hidden) continue
            const entryName =
              rock?.name || decoder.decode(rawName).replace(/\.?;\d+$/, "")
            if (rock?.sector !== undefined) {
              const child = await source.read(
                rock.sector * blockSize,
                blockSize
              )
              result.push(folder(entryName, location(child)))
            } else if (flags & 2) {
              result.push(folder(entryName, target))
            } else {
              const parts = continued?.parts ?? []
              if (continued && continued.name !== entryName)
                throw new DiscError("invalidImage")
              parts.push(target)
              if (flags & 0x80) {
                continued = { name: entryName, parts }
              } else {
                result.push({
                  name: entryName,
                  kind: "file",
                  size: parts.reduce((total, part) => total + part.size, 0),
                  async download() {
                    if (rock?.compressed)
                      throw new DiscError("unsupportedFilesystem")
                    const blobs = []
                    for (const part of parts) {
                      if (!part.unit || !part.gap) {
                        blobs.push(
                          await source.blob(part.sector * blockSize, part.size)
                        )
                        continue
                      }
                      const unit = part.unit * blockSize
                      const stride = (part.unit + part.gap) * blockSize
                      for (let offset = 0; offset < part.size; offset += unit) {
                        const position =
                          part.sector * blockSize + (offset / unit) * stride
                        blobs.push(
                          await source.blob(
                            position,
                            Math.min(unit, part.size - offset)
                          )
                        )
                      }
                    }
                    return blobs.length === 1 ? blobs[0]! : new Blob(blobs)
                  },
                })
                continued = undefined
              }
            }
          }
        }
        if (continued) throw new DiscError("invalidImage")
        return result
      },
    }
  }

  return {
    label: decoder
      .decode(descriptor.subarray(40, 72))
      .replace(/\0+$/g, "")
      .trim(),
    root: folder("", location(descriptor.subarray(156))),
  }
}

function location(record: Uint8Array): RecordLocation {
  const view = dataView(record)
  return {
    sector: view.getUint32(2, true) + record[1]!,
    size: view.getUint32(10, true),
    unit: record[26]!,
    gap: record[27]!,
  }
}

function findSuspSkip(root: Uint8Array) {
  for (let offset = 34; offset + 7 <= root.length; offset++) {
    if (
      root[offset] === 0x53 &&
      root[offset + 1] === 0x50 &&
      root[offset + 2] === 7 &&
      root[offset + 3] === 1 &&
      root[offset + 4] === 0xbe &&
      root[offset + 5] === 0xef
    ) {
      return root[offset + 6]
    }
  }
  return undefined
}

async function readRockRidge(source: DiscSource, records: Uint8Array) {
  let name = ""
  let hidden = false
  let compressed = false
  let sector: number | undefined
  const seen = new Set<number>()
  let continuation: Uint8Array | undefined = records
  const nameParts: Uint8Array[] = []
  while (continuation) {
    const bytes: Uint8Array = continuation
    continuation = undefined
    for (let offset = 0; offset + 4 <= bytes.length;) {
      const length = bytes[offset + 2]!
      if (length < 4 || offset + length > bytes.length) break
      const entry = bytes.subarray(offset, offset + length)
      offset += length
      const signature = utf8.decode(entry.subarray(0, 2))
      if (signature === "ST") break
      if (signature === "NM" && length >= 5 && (entry[4]! & 6) === 0)
        nameParts.push(entry.subarray(5))
      if (signature === "RE" || signature === "SL") hidden = true
      if (signature === "ZF") compressed = true
      if (signature === "CL" && length >= 12)
        sector = dataView(entry).getUint32(4, true)
      if (signature === "CE" && length >= 28) {
        const view = dataView(entry)
        const position =
          view.getUint32(4, true) * SECTOR_SIZE + view.getUint32(12, true)
        if (seen.has(position)) throw new DiscError("invalidImage")
        seen.add(position)
        continuation = await source.read(position, view.getUint32(20, true))
      }
    }
  }
  const decoder = new TextDecoder()
  for (const part of nameParts) name += decoder.decode(part, { stream: true })
  name += decoder.decode()
  return { name, hidden, sector, compressed }
}
