import { exifDetails, setExifDensity } from "./exif"
import { orientedDetails, type Density, type ImageDetails } from "./types"

const FRAME_MARKERS = new Set([
  0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
])
const EXIF = new Uint8Array([0x45, 0x78, 0x69, 0x66, 0, 0])
const JFIF = new Uint8Array([0x4a, 0x46, 0x49, 0x46, 0])
const MPF = new Uint8Array([0x4d, 0x50, 0x46, 0])
const EMPTY_TIFF = new Uint8Array([73, 73, 42, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0])
type Segment = { start: number; end: number; payload: number }

function begins(bytes: Uint8Array, offset: number, prefix: Uint8Array) {
  return prefix.every((byte, index) => bytes[offset + index] === byte)
}

function jpegHeaders(data: ArrayBuffer) {
  const bytes = new Uint8Array(data)
  const view = new DataView(data)
  const jfif: Segment[] = []
  const exif: Segment[] = []
  let width = 0
  let height = 0
  let scan = false
  let embedded = false
  let at = 2
  while (at + 4 <= bytes.length) {
    const start = at
    if (bytes[at++] !== 0xff) throw new Error("Invalid JPEG marker")
    while (bytes[at] === 0xff) at++
    const marker = bytes[at++]
    const length = view.getUint16(at)
    const payload = at + 2
    const end = at + length
    if (length < 2 || end > bytes.length) throw new Error("Invalid JPEG length")
    if (marker === 0xda) {
      scan = length >= 8 && end < bytes.length
      break
    }
    const segment = { start, end, payload }
    if (FRAME_MARKERS.has(marker!) && length >= 8) {
      height = view.getUint16(payload + 1)
      width = view.getUint16(payload + 3)
    } else if (
      marker === 0xe0 &&
      length >= 16 &&
      begins(bytes, payload, JFIF)
    ) {
      jfif.push(segment)
    } else if (marker === 0xe1 && length >= 8 && begins(bytes, payload, EXIF)) {
      exif.push(segment)
    } else if (marker === 0xe2 && length >= 6 && begins(bytes, payload, MPF)) {
      embedded = true
    }
    at = end
  }
  if (!width || !height) throw new Error("JPEG dimensions unavailable")
  if (!scan) throw new Error("JPEG scan unavailable")
  return { bytes, view, width, height, jfif, exif, embedded }
}

function jfifDensity(view: DataView, header: Segment): Density | undefined {
  const at = header.payload + 7
  const unit = view.getUint8(at)
  if (unit !== 1 && unit !== 2) return undefined
  const x = view.getUint16(at + 1)
  const y = view.getUint16(at + 3)
  if (!x || !y) return undefined
  const scale = unit === 1 ? 1 : 2.54
  return { x: x * scale, y: y * scale }
}

export function jpegDetails(data: ArrayBuffer): ImageDetails {
  const { bytes, view, width, height, jfif, exif, embedded } = jpegHeaders(data)
  const tags =
    exif[0] &&
    exifDetails(bytes.subarray(exif[0].payload + EXIF.length, exif[0].end))
  const density = tags?.density ?? (jfif[0] && jfifDensity(view, jfif[0]))
  if (embedded && !jfif.length && !tags?.density)
    throw new Error("Embedded JPEG has no writable print resolution")
  return orientedDetails(
    "image/jpeg",
    width,
    height,
    density,
    tags?.orientation
  )
}

function setJfifDensity(view: DataView, at: number, ppi: number) {
  view.setUint8(at, 1)
  view.setUint16(at + 1, ppi)
  view.setUint16(at + 3, ppi)
}

function exifParts(tiff: Uint8Array<ArrayBuffer>): BlobPart[] {
  const length = 2 + EXIF.length + tiff.length
  return [new Uint8Array([0xff, 0xe1, length >> 8, length & 0xff]), EXIF, tiff]
}

export function changeJpeg(data: ArrayBuffer, ppi: number) {
  const { bytes, view, jfif, exif, embedded } = jpegHeaders(data)
  for (const { payload } of jfif) setJfifDensity(view, payload + 7, ppi)

  const parts: BlobPart[] = [bytes.subarray(0, 2)]
  let start = 2
  let hasDensity = jfif.length > 0
  for (const segment of exif) {
    const { payload, end } = segment
    const original = bytes.subarray(payload + EXIF.length, end)
    // MPF references following pictures by byte offsets, including HDR gain maps.
    if (embedded && !exifDetails(original).density) continue
    const updated = setExifDensity(
      original,
      ppi,
      embedded ? original.length : 0xffff - 2 - EXIF.length
    )
    if (updated === original) continue
    parts.push(bytes.subarray(start, segment.start), ...exifParts(updated))
    start = end
    hasDensity = true
  }
  if (!hasDensity) {
    if (embedded)
      throw new Error("Embedded JPEG has no writable print resolution")
    // A new JFIF segment would cause some readers to interpret direct RGB as YCbCr.
    parts.splice(1, 0, ...exifParts(setExifDensity(EMPTY_TIFF, ppi)))
  }
  parts.push(bytes.subarray(start))
  return new Blob(parts, { type: "image/jpeg" })
}
