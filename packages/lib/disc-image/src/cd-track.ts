import { checkRange, DiscError, SECTOR_SIZE } from "./source"

import type { DiscSource } from "./source"

export type SectorLayout = {
  stride: number
  payload: number
  xaSubmode?: number
}

// These layouts define the location of the 2,048-byte user data in a sector.
export const cookedSector: SectorLayout = { stride: 2048, payload: 0 }
export const mode1Raw: SectorLayout = { stride: 2352, payload: 16 }
export const mode2Raw: SectorLayout = {
  stride: 2352,
  payload: 24,
  xaSubmode: 18,
}
export const mode2StripSync: SectorLayout = {
  stride: 2336,
  payload: 8,
  xaSubmode: 2,
}

export function trackSource(
  image: DiscSource,
  start: number,
  sectors: number,
  layout: SectorLayout,
  verifySectors = false
): DiscSource {
  const { stride, payload, xaSubmode } = layout
  const size = sectors * SECTOR_SIZE
  checkRange(image.size, start, sectors * stride)

  function directOffset(offset: number, length: number) {
    checkRange(size, offset, length)
    return start + offset
  }
  if (stride === SECTOR_SIZE) {
    return {
      size,
      read: (offset, length) =>
        image.read(directOffset(offset, length), length),
      blob: (offset, length) =>
        image.blob(directOffset(offset, length), length),
    }
  }

  async function read(offset: number, length: number) {
    checkRange(size, offset, length)
    const output = new Uint8Array(length)
    if (!length) return output
    const first = Math.floor(offset / SECTOR_SIZE)
    const count = Math.ceil((offset + length) / SECTOR_SIZE) - first
    const raw = await image.read(start + first * stride, count * stride)
    let skip = offset % SECTOR_SIZE
    let cursor = 0
    for (let sector = 0; sector < raw.length; sector += stride) {
      if (verifySectors && (payload === 16 || payload === 24)) {
        const header = raw.subarray(sector, sector + 16)
        if (!hasRawSync(header) || header[15] !== (payload === 16 ? 1 : 2)) {
          throw new DiscError("unsupportedFilesystem")
        }
      }
      if (xaSubmode !== undefined) {
        const offset = sector + xaSubmode
        const invalidSubheader =
          verifySectors &&
          !raw
            .subarray(offset - 2, offset + 2)
            .every((byte, index) => byte === raw[offset + 2 + index])
        if (raw[offset]! & 0x20 || invalidSubheader) {
          throw new DiscError("unsupportedFilesystem")
        }
      }
      const count = Math.min(SECTOR_SIZE - skip, length - cursor)
      output.set(
        raw.subarray(sector + payload + skip, sector + payload + skip + count),
        cursor
      )
      cursor += count
      skip = 0
    }
    return output
  }

  return {
    size,
    read,
    async blob(offset, length) {
      checkRange(size, offset, length)
      const parts: BlobPart[] = []
      for (let cursor = 0; cursor < length; cursor += 1024 * 1024) {
        parts.push(
          await read(offset + cursor, Math.min(1024 * 1024, length - cursor))
        )
      }
      return new Blob(parts)
    },
  }
}

export async function inferLayouts(image: DiscSource) {
  if (image.size < 16) return []
  const header = await image.read(0, 16)
  if (hasRawSync(header) && (header[15] === 1 || header[15] === 2)) {
    const layout = header[15] === 1 ? mode1Raw : mode2Raw
    return [layout, { ...layout, stride: 2448 }]
  }
  return [cookedSector, mode2StripSync]
}

function hasRawSync(header: Uint8Array) {
  return (
    header[0] === 0 &&
    header[11] === 0 &&
    header.subarray(1, 11).every((byte) => byte === 255)
  )
}
