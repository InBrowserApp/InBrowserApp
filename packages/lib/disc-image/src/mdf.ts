import {
  cookedSector,
  inferLayouts,
  mode1Raw,
  mode2Raw,
  mode2StripSync,
  trackSource,
} from "./cd-track"
import { isoOutput } from "./iso-output"
import { openIso9660 } from "./iso9660"
import {
  blobSource,
  checkRange,
  dataView,
  DiscError,
  SECTOR_SIZE,
  utf8,
} from "./source"
import { openDiscVolume, volumeIfReadable } from "./volume"

import type { SectorLayout } from "./cd-track"
import type { DiscSource } from "./source"

type MdfTrack = {
  start: number
  sector: number
  sectors: number
  layout: SectorLayout
}

export async function openMdfImage(file: Blob, descriptor?: Blob) {
  const image = blobSource(file)
  if (descriptor) {
    const tracks = (await readMds(descriptor, file.size)).tracks.map(
      ({ start, sector, sectors, layout }) => ({
        sector,
        source: trackSource(image, start, sectors, layout),
      })
    )
    const disc = absoluteTrackSource(tracks)
    for (const { sector, source } of tracks) {
      const volume = await volumeIfReadable(() =>
        sector ? openIso9660(disc, sector) : openDiscVolume(source)
      )
      if (volume) return volume
    }
  } else {
    for (const layout of await inferLayouts(image)) {
      if (image.size % layout.stride) continue
      const source = trackSource(image, 0, image.size / layout.stride, layout)
      const volume = await volumeIfReadable(() => openDiscVolume(source))
      if (volume) return volume
    }
  }
  throw new DiscError("unsupportedFilesystem")
}

function absoluteTrackSource(
  tracks: { sector: number; source: DiscSource }[]
): DiscSource {
  // ISO 9660 volume descriptors are relative to the session start. Their file
  // and directory extents are disc-absolute and can refer to earlier sessions.
  const ranges = tracks.map(({ sector, source }) => ({
    start: sector * SECTOR_SIZE,
    end: sector * SECTOR_SIZE + source.size,
    source,
  }))
  function getRange(offset: number, length: number) {
    const range = ranges.find(
      ({ start, end }) => start <= offset && offset + length <= end
    )
    if (!range) throw new DiscError("unsupportedFilesystem")
    return range
  }
  return {
    size: ranges.reduce((size, { end }) => Math.max(size, end), 0),
    read(offset, length) {
      const { start, source } = getRange(offset, length)
      return source.read(offset - start, length)
    },
    blob(offset, length) {
      const { start, source } = getRange(offset, length)
      return source.blob(offset - start, length)
    },
  }
}

async function readMds(file: Blob, payloadSize: number) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  checkRange(bytes.length, 0, 88)
  if (
    utf8.decode(bytes.subarray(0, 16)) !== "MEDIA DESCRIPTOR" ||
    bytes[16] !== 1
  ) {
    throw new DiscError("invalidImage")
  }
  const view = dataView(bytes)
  const dvd = (view.getUint16(18, true) & 0x10) !== 0
  const sessionCount = view.getUint16(20, true)
  const sessionOffset = view.getUint32(80, true)
  checkRange(bytes.length, sessionOffset, sessionCount * 24)

  const tracks: MdfTrack[] = []
  let trackCount = 0
  for (let session = sessionCount - 1; session >= 0; session--) {
    const offset = sessionOffset + session * 24
    const count = bytes[offset + 10]!
    const blockOffset = view.getUint32(offset + 20, true)
    checkRange(bytes.length, blockOffset, count * 80)
    for (let index = 0; index < count; index++) {
      const track = blockOffset + index * 80
      const mode = bytes[track]! & 7
      const number = bytes[track + 4]!
      const fileCount = view.getUint32(track + 44, true)
      if (number < 1 || number > 99) continue
      trackCount++
      if (fileCount !== 1 || mode === 1 || mode === 5 || mode === 6) continue

      const stride = view.getUint16(track + 16, true)
      const subchannel = bytes[track + 1] === 8 ? 96 : 0
      const layout = layoutForMds(stride - subchannel, mode === 2)
      if (!layout) continue
      const start = Number(view.getBigUint64(track + 36, true))
      const extra = view.getUint32(track + 12, true)
      if (!dvd && extra) checkRange(bytes.length, extra, 8)
      const sectors =
        !dvd && extra
          ? view.getUint32(extra + 4, true)
          : Math.floor((payloadSize - start) / stride)
      if (sectors > 0 && start + sectors * stride <= payloadSize) {
        tracks.push({
          start,
          sector: view.getUint32(track + 32, true),
          sectors,
          layout: { ...layout, stride },
        })
      }
    }
  }
  return { tracks, trackCount }
}

function layoutForMds(size: number, mode1: boolean) {
  if (size === 2048) return cookedSector
  if (size === 2352) return mode1 ? mode1Raw : mode2Raw
  if (size === 2336 && !mode1) return mode2StripSync
  return undefined
}

export class IncompatibleMdfTrack extends Error {}

export async function prepareMdfIso(file: File, descriptor?: File) {
  const image = blobSource(file)
  const name = file.name.replace(/\.mdf$/i, ".iso")
  if (descriptor) {
    const { tracks, trackCount } = await readMds(descriptor, file.size)
    const [track] = tracks
    if (tracks.length !== 1 || track?.sector !== 0)
      throw new IncompatibleMdfTrack()
    const source = trackSource(
      image,
      track.start,
      track.sectors,
      track.layout,
      true
    )
    if (await volumeIfReadable(() => openDiscVolume(source))) {
      return isoOutput(source, name, trackCount > 1)
    }
  } else {
    for (const layout of await inferLayouts(image)) {
      if (image.size % layout.stride) continue
      const source = trackSource(
        image,
        0,
        image.size / layout.stride,
        layout,
        true
      )
      if (await volumeIfReadable(() => openDiscVolume(source))) {
        return isoOutput(source, name)
      }
    }
  }
  throw new IncompatibleMdfTrack()
}
