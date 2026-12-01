import { exifDetails, setExifDensity, type Density } from "./exif"
import { orientedDetails, type ImageDetails } from "./types"

const FRAME_MARKERS = new Set([
  0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
])
const EXIF = new Uint8Array([0x45, 0x78, 0x69, 0x66, 0, 0])
const JFIF = new Uint8Array([0x4a, 0x46, 0x49, 0x46, 0])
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
  let at = 2
  while (at + 4 <= bytes.length) {
    const start = at
    if (bytes[at++] !== 0xff) throw new Error("Invalid JPEG marker")
    while (bytes[at] === 0xff) at++
    const marker = bytes[at++]
    if (marker === 0xda) break
    const length = view.getUint16(at)
    const payload = at + 2
    const end = at + length
    if (length < 2 || end > bytes.length) throw new Error("Invalid JPEG length")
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
    }
    at = end
  }
  if (!width || !height) throw new Error("JPEG dimensions unavailable")
  return { bytes, view, width, height, jfif, exif }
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
  const { bytes, view, width, height, jfif, exif } = jpegHeaders(data)
  const tags =
    exif[0] &&
    exifDetails(bytes.subarray(exif[0].payload + EXIF.length, exif[0].end))
  const density = tags?.density ?? (jfif[0] && jfifDensity(view, jfif[0]))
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

function createJfif(ppi: number) {
  const segment = new Uint8Array([
    0xff,
    0xe0,
    0,
    16,
    ...JFIF,
    1,
    1,
    1,
    0,
    0,
    0,
    0,
    0,
    0,
  ])
  setJfifDensity(new DataView(segment.buffer), 11, ppi)
  return segment
}

export function changeJpeg(data: ArrayBuffer, ppi: number) {
  const { bytes, view, jfif, exif } = jpegHeaders(data)
  for (const { payload } of jfif) setJfifDensity(view, payload + 7, ppi)

  const parts: BlobPart[] = [bytes.subarray(0, 2)]
  let start = 2
  let hasDensity = jfif.length > 0
  for (const segment of exif) {
    const { payload, end } = segment
    const original = bytes.subarray(payload + EXIF.length, end)
    const updated = setExifDensity(original, ppi)
    if (updated === original) continue
    const length = 2 + EXIF.length + updated.length
    if (length > 0xffff) throw new Error("Exif segment exceeds JPEG limits")
    parts.push(
      bytes.subarray(start, segment.start),
      new Uint8Array([0xff, 0xe1, length >> 8, length & 0xff]),
      EXIF,
      updated
    )
    start = end
    hasDensity = true
  }
  if (!hasDensity) parts.splice(1, 0, createJfif(ppi))
  parts.push(bytes.subarray(start))
  return new Blob(parts, { type: "image/jpeg" })
}
