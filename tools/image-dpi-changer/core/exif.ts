export type Density = { x: number; y: number }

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

export function exifDetails(tiff: Uint8Array) {
  const directory = readDirectory(tiff)
  if (!directory) return {}
  const { view, little, entries } = directory

  function entry(tag: number, type: number) {
    const offset = entries.get(tag)
    if (
      offset === undefined ||
      view.getUint16(offset + 2, little) !== type ||
      view.getUint32(offset + 4, little) !== 1
    )
      return undefined
    return offset + 8
  }

  function short(tag: number) {
    const at = entry(tag, 3)
    return at === undefined ? undefined : view.getUint16(at, little)
  }

  function rational(tag: number) {
    const at = entry(tag, 5)
    if (at === undefined) return 0
    const offset = view.getUint32(at, little)
    if (offset < 8 || offset + 8 > tiff.length) return 0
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

export function setExifDensity(tiff: Uint8Array<ArrayBuffer>, ppi: number) {
  const directory = readDirectory(tiff)
  if (!directory) return tiff
  const { entries, little, next } = directory
  const tags = [...new Set([...entries.keys(), ...DENSITY_ENTRIES])].sort(
    (a, b) => a - b
  )
  // Point the header to a new IFD0. Original offsets into Exif, maker-note,
  // and thumbnail data stay valid because their bytes keep their positions.
  const start = tiff.length + (tiff.length % 2)
  const nextOffset = start + 2 + tags.length * 12
  const rationalOffset = nextOffset + 4
  const bytes = new Uint8Array(rationalOffset + 8)
  bytes.set(tiff)
  const view = new DataView(bytes.buffer)
  view.setUint32(4, start, little)
  view.setUint16(start, tags.length, little)
  for (const [index, tag] of tags.entries()) {
    const at = start + 2 + index * 12
    if (!DENSITY_ENTRIES.includes(tag)) {
      const source = entries.get(tag)!
      bytes.set(tiff.subarray(source, source + 12), at)
      continue
    }
    view.setUint16(at, tag, little)
    view.setUint32(at + 4, 1, little)
    if (tag === RESOLUTION_UNIT) {
      view.setUint16(at + 2, 3, little)
      view.setUint16(at + 8, 2, little)
    } else {
      view.setUint16(at + 2, 5, little)
      view.setUint32(at + 8, rationalOffset, little)
    }
  }
  view.setUint32(nextOffset, next, little)
  view.setUint32(rationalOffset, ppi, little)
  view.setUint32(rationalOffset + 4, 1, little)
  return bytes
}
