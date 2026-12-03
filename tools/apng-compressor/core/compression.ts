import {
  pngChunk,
  pngSignature,
  readChunkType,
} from "@workspace/raster-image/png-chunks"
import { zlibSync } from "fflate"

type Chunk = {
  type: string
  data: Uint8Array<ArrayBuffer>
  bytes: Uint8Array<ArrayBuffer>
}

const knownUnsafeAncillary = new Set([
  "acTL",
  "bKGD",
  "cHRM",
  "cICP",
  "cLLI",
  "fcTL",
  "fdAT",
  "gAMA",
  "hIST",
  "iCCP",
  "mDCV",
  "sBIT",
  "sPLT",
  "sRGB",
  "tIME",
  "tRNS",
])

function isUnknownUnsafeAncillary({ type }: Chunk) {
  // A lowercase first letter marks an ancillary chunk. An uppercase last
  // letter means an editor must understand it before rewriting critical data.
  return (
    (type.charCodeAt(0) & 32) !== 0 &&
    (type.charCodeAt(3) & 32) === 0 &&
    !knownUnsafeAncillary.has(type)
  )
}

function readChunks(buffer: ArrayBuffer) {
  const view = new DataView(buffer)
  const chunks: Chunk[] = []
  for (let offset = pngSignature.length; offset < view.byteLength;) {
    const length = view.getUint32(offset)
    const start = offset + 8
    const end = start + length + 4
    const type = readChunkType(view, offset + 4)
    chunks.push({
      type,
      data: new Uint8Array(buffer, start, length),
      bytes: new Uint8Array(buffer, offset, end - offset),
    })
    if (type === "IEND") break
    offset = end
  }
  return chunks
}

async function recompress(parts: Uint8Array<ArrayBuffer>[]) {
  const compressed = new Blob(parts)
  const inflated = await new Response(
    compressed.stream().pipeThrough(new DecompressionStream("deflate"))
  )
    .arrayBuffer()
    .catch(() => null)
  // A valid IDAT may have unused bytes after its zlib stream. Native inflate
  // rejects those bytes, so keep the stream in that case.
  if (inflated) {
    const result = zlibSync(new Uint8Array(inflated), { level: 9 })
    if (result.length < compressed.size) return result
  }
  return new Uint8Array(await compressed.arrayBuffer())
}

function numberedChunk(
  type: "fcTL" | "fdAT",
  bytes: Uint8Array,
  sequence: number
) {
  const offset = type === "fdAT" ? 4 : 0
  const data = new Uint8Array(bytes.length + offset)
  data.set(bytes, offset)
  new DataView(data.buffer).setUint32(0, sequence)
  return pngChunk(type, data)
}

// The source was validated during inspection. Each APNG frame has its own
// zlib stream, which can be split across several IDAT or fdAT chunks.
export async function compressApng(buffer: ArrayBuffer) {
  const chunks = readChunks(buffer)
  if (chunks.some(isUnknownUnsafeAncillary)) return null

  const output: BlobPart[] = [pngSignature]
  let sequence = 0
  let image:
    | {
        type: "IDAT" | "fdAT"
        outputIndex: number
        parts: Uint8Array<ArrayBuffer>[]
      }
    | undefined

  for (const { type, data, bytes } of chunks) {
    if (type === "IDAT" || type === "fdAT") {
      if (!image) {
        image = { type, outputIndex: output.length, parts: [] }
        // Reserve the position of the first data chunk. Ancillary chunks
        // between fdAT parts keep their order after the merged data.
        output.push(bytes)
      }
      image.parts.push(type === "fdAT" ? data.subarray(4) : data)
      continue
    }

    if (image && (type === "fcTL" || type === "IEND")) {
      const payload = await recompress(image.parts)
      output[image.outputIndex] =
        image.type === "fdAT"
          ? numberedChunk(image.type, payload, sequence++)
          : pngChunk(image.type, payload)
      image = undefined
    }
    output.push(type === "fcTL" ? numberedChunk(type, data, sequence++) : bytes)
  }

  const candidate = new Blob(output, { type: "image/png" })
  return candidate.size < buffer.byteLength ? candidate : null
}
