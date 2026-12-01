import type { Density } from "./types"

const X_RESOLUTION = 0x011a
const Y_RESOLUTION = 0x011b
const RESOLUTION_UNIT = 0x0128
const ORIENTATION = 0x0112
const DENSITY_ENTRIES = [X_RESOLUTION, Y_RESOLUTION, RESOLUTION_UNIT]

function readDirectory(tiff: Uint8Array) {
  const view = new DataView(tiff.buffer, tiff.byteOffset, tiff.byteLength)
  if (tiff.length < 8) return null
  const order = view.getUint16(0)
  if (order !== 0x4949 && order !== 0x4d4d) return null
  const little = order === 0x4949
  if (view.getUint16(2, little) !== 42) return null
  const offset = view.getUint32(4, little)
  if (offset < 8 || offset + 2 > tiff.length) return null
  const count = view.getUint16(offset, little)
  const next = offset + 2 + 12 * count
  if (next + 4 > tiff.length) return null
  const entries = new Map<number, number>()
  for (let entry = offset + 2; entry < next; entry += 12) {
    entries.set(view.getUint16(entry, little), entry)
  }
  return { view, little, entries, next: view.getUint32(next, little) }
}

type Directory = NonNullable<ReturnType<typeof readDirectory>>

function entryValue(
  { view, little, entries }: Directory,
  tag: number,
  type: number
) {
  const offset = entries.get(tag)
  if (
    offset === undefined ||
    view.getUint16(offset + 2, little) !== type ||
    view.getUint32(offset + 4, little) !== 1
  )
    return undefined
  return offset + 8
}

function rationalOffset(directory: Directory, tag: number) {
  const at = entryValue(directory, tag, 5)
  if (at === undefined) return undefined
  const { view, little } = directory
  const offset = view.getUint32(at, little)
  return offset >= 8 && offset + 8 <= view.byteLength ? offset : undefined
}

export function exifDetails(tiff: Uint8Array): {
  orientation?: number
  density?: Density
} {
  const directory = readDirectory(tiff)
  if (!directory) return {}
  const { view, little } = directory
  const short = (tag: number) => {
    const at = entryValue(directory, tag, 3)
    return at === undefined ? undefined : view.getUint16(at, little)
  }
  const rational = (tag: number) => {
    const offset = rationalOffset(directory, tag)
    if (offset === undefined) return 0
    const denominator = view.getUint32(offset + 4, little)
    return denominator ? view.getUint32(offset, little) / denominator : 0
  }
  const orientation = short(ORIENTATION)
  const unit = short(RESOLUTION_UNIT)
  if (unit !== 2 && unit !== 3) return { orientation }
  const x = rational(X_RESOLUTION)
  const y = rational(Y_RESOLUTION)
  const scale = unit === 2 ? 1 : 2.54
  return {
    orientation,
    density: x > 0 && y > 0 ? { x: x * scale, y: y * scale } : undefined,
  }
}

function writeRational(
  view: DataView,
  offset: number,
  ppi: number,
  little: boolean
) {
  view.setUint32(offset, ppi, little)
  view.setUint32(offset + 4, 1, little)
}

function writeDensityEntry(
  view: DataView,
  tag: number,
  at: number,
  rational: number,
  little: boolean
) {
  view.setUint16(at, tag, little)
  view.setUint32(at + 4, 1, little)
  if (tag === RESOLUTION_UNIT) {
    view.setUint16(at + 2, 3, little)
    view.setUint32(at + 8, 0, little)
    view.setUint16(at + 8, 2, little)
  } else {
    view.setUint16(at + 2, 5, little)
    view.setUint32(at + 8, rational, little)
  }
}

export function setExifDensity(
  tiff: Uint8Array<ArrayBuffer>,
  ppi: number,
  limit = Infinity
) {
  const directory = readDirectory(tiff)
  if (!directory) return tiff
  const { entries, little, next } = directory
  const start = tiff.length + (tiff.length % 2)
  if (DENSITY_ENTRIES.every((tag) => entries.has(tag))) {
    if (start + 8 > limit) {
      // A nearly full JPEG APP1 segment can reuse its existing density values.
      const x = rationalOffset(directory, X_RESOLUTION)
      const y = rationalOffset(directory, Y_RESOLUTION)
      if (x === undefined || y === undefined)
        throw new Error("Exif segment exceeds JPEG limits")
      const bytes = tiff.slice()
      const view = new DataView(bytes.buffer)
      writeRational(view, x, ppi, little)
      writeRational(view, y, ppi, little)
      writeDensityEntry(
        view,
        RESOLUTION_UNIT,
        entries.get(RESOLUTION_UNIT)!,
        0,
        little
      )
      return bytes
    }
    const bytes = new Uint8Array(start + 8)
    bytes.set(tiff)
    const view = new DataView(bytes.buffer)
    writeRational(view, start, ppi, little)
    for (const tag of DENSITY_ENTRIES)
      writeDensityEntry(view, tag, entries.get(tag)!, start, little)
    return bytes
  }

  // Relocate only IFD0 when adding fields. Other directory and data offsets
  // keep their original positions, including maker notes and thumbnails.
  const tags = [...new Set([...entries.keys(), ...DENSITY_ENTRIES])].sort(
    (a, b) => a - b
  )
  const nextOffset = start + 2 + tags.length * 12
  const rational = nextOffset + 4
  if (rational + 8 > limit) throw new Error("Exif segment exceeds JPEG limits")
  const bytes = new Uint8Array(rational + 8)
  bytes.set(tiff)
  const view = new DataView(bytes.buffer)
  view.setUint32(4, start, little)
  view.setUint16(start, tags.length, little)
  for (const [index, tag] of tags.entries()) {
    const at = start + 2 + index * 12
    if (DENSITY_ENTRIES.includes(tag))
      writeDensityEntry(view, tag, at, rational, little)
    else {
      const source = entries.get(tag)!
      bytes.set(tiff.subarray(source, source + 12), at)
    }
  }
  view.setUint32(nextOffset, next, little)
  writeRational(view, rational, ppi, little)
  return bytes
}
