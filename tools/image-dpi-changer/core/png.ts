import { crc32, readChunkType } from "@workspace/raster-image/png-chunks"
import { exifDetails, setExifDensity } from "./exif"
import { orientedDetails, type Density, type ImageDetails } from "./types"

const METERS_PER_INCH = 0.0254

type Chunk = {
  type: string
  start: number
  payload: number
  length: number
  end: number
}

function* scanChunks(view: DataView): Generator<Chunk> {
  let start = 8
  while (start + 12 <= view.byteLength) {
    const length = view.getUint32(start)
    const type = readChunkType(view, start + 4)
    const payload = start + 8
    const end = payload + length + 4
    if (end > view.byteLength) throw new Error("Invalid PNG chunk length")
    yield { type, start, payload, length, end }
    if (type === "IEND") return
    start = end
  }
  throw new Error("Missing PNG end chunk")
}

export function pngDetails(data: ArrayBuffer): ImageDetails {
  const view = new DataView(data)
  const bytes = new Uint8Array(data)
  let width = 0
  let height = 0
  let hasData = false
  let density: Density | undefined
  let tags: ReturnType<typeof exifDetails> | undefined
  for (const { type, payload, length } of scanChunks(view)) {
    if (type === "IHDR" && length === 13) {
      width = view.getUint32(payload)
      height = view.getUint32(payload + 4)
    } else if (
      type === "pHYs" &&
      length === 9 &&
      view.getUint8(payload + 8) === 1
    ) {
      const x = view.getUint32(payload)
      const y = view.getUint32(payload + 4)
      if (x && y) density = { x: x * METERS_PER_INCH, y: y * METERS_PER_INCH }
    } else if (type === "eXIf") {
      tags = exifDetails(bytes.subarray(payload, payload + length))
    } else if (type === "IDAT" && length > 0) {
      hasData = true
    }
  }
  if (!width || !height) throw new Error("PNG dimensions unavailable")
  if (!hasData) throw new Error("PNG image data unavailable")
  density ??= tags?.density
  return orientedDetails("image/png", width, height, density, tags?.orientation)
}

function makeChunk(type: string, payload: Uint8Array) {
  const chunk = new Uint8Array(payload.length + 12)
  chunk.set(new TextEncoder().encode(type), 4)
  chunk.set(payload, 8)
  const view = new DataView(chunk.buffer)
  view.setUint32(0, payload.length)
  view.setUint32(chunk.length - 4, crc32(chunk.subarray(4, chunk.length - 4)))
  return chunk
}

export function changePng(data: ArrayBuffer, ppi: number) {
  const bytes = new Uint8Array(data)
  const ppm = Math.round(ppi / METERS_PER_INCH)
  const phys = new Uint8Array(9)
  const header = new DataView(phys.buffer)
  header.setUint32(0, ppm)
  header.setUint32(4, ppm)
  header.setUint8(8, 1)
  const chunks: BlobPart[] = [bytes.subarray(0, 8)]
  for (const { type, start, payload, length, end } of scanChunks(
    new DataView(data)
  )) {
    if (type === "pHYs") continue
    if (type === "eXIf") {
      const old = bytes.subarray(payload, payload + length)
      const updated = setExifDensity(old, ppi)
      chunks.push(
        updated === old ? bytes.subarray(start, end) : makeChunk(type, updated)
      )
      continue
    }
    chunks.push(bytes.subarray(start, end))
    if (type === "IHDR") chunks.push(makeChunk("pHYs", phys))
    if (type === "IEND") chunks.push(bytes.subarray(end))
  }
  return new Blob(chunks, { type: "image/png" })
}
