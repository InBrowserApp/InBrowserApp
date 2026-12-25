import { readChunkType } from "./png-chunks"
const ascii = new TextEncoder()

function chunkHeader(type: string, size: number) {
  const header = new Uint8Array(8)
  header.set(ascii.encode(type))
  new DataView(header.buffer).setUint32(4, size, true)
  return header
}

function setUint24(bytes: Uint8Array, offset: number, value: number) {
  bytes[offset] = value & 0xff
  bytes[offset + 1] = (value >>> 8) & 0xff
  bytes[offset + 2] = (value >>> 16) & 0xff
}

function transparentAnimationBackground(bytes: Uint8Array<ArrayBuffer>) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  // A decoder may fill uncovered or disposed regions with this color.
  // Treat those regions as transparent, as in the rendered input frames.
  for (let offset = 12; offset + 14 <= bytes.length;) {
    const size = view.getUint32(offset + 4, true)
    if (view.getUint32(offset) === 0x414e494d) {
      // ANIM
      view.setUint32(offset + 8, 0)
      return
    }
    offset += 8 + size + (size % 2)
  }
}

export function webpAnimationBlob(
  bytes: Uint8Array<ArrayBuffer>,
  width: number,
  height: number,
  durations: readonly number[],
  plays: number
) {
  // libwebp emits a still VP8L image when every rendered frame is identical.
  // Wrap it in an animation so the requested loop count and timing survive.
  if (String.fromCharCode(...bytes.subarray(12, 16)) !== "VP8L") {
    transparentAnimationBackground(bytes)
    return new Blob([bytes], { type: "image/webp" })
  }

  const image = bytes.subarray(12) // VP8L chunk, including its padding.
  return assembleWebp(
    width,
    height,
    plays,
    durations.map((duration) => ({ duration, image }))
  )
}

// A canvas may emit a simple VP8/VP8L image or an extended WebP with
// metadata. ANMF only accepts the optional ALPH and the image bitstream.
export function webpFrameData(buffer: ArrayBuffer) {
  const view = new DataView(buffer)
  let alphaStart: number | undefined
  for (let offset = 12; offset + 8 <= view.byteLength;) {
    const kind = readChunkType(view, offset)
    const size = view.getUint32(offset + 4, true)
    const end = offset + 8 + size + (size % 2)
    if (end > view.byteLength) break
    if (kind === "ALPH") alphaStart = offset
    if (kind === "VP8 " || kind === "VP8L") {
      const start = alphaStart ?? offset
      return new Uint8Array(buffer, start, end - start)
    }
    offset = end
  }
  throw new Error("Missing WebP frame")
}

export function assembleWebp(
  width: number,
  height: number,
  plays: number,
  frames: readonly { duration: number; image: Uint8Array<ArrayBuffer> }[]
) {
  const canvas = new Uint8Array(10)
  const alpha = frames.some(({ image }) => {
    const kind = String.fromCharCode(...image.subarray(0, 4))
    return kind === "ALPH" || (kind === "VP8L" && Boolean(image[12]! & 0x10))
  })
  canvas[0] = alpha ? 0x12 : 0x02
  setUint24(canvas, 4, width - 1)
  setUint24(canvas, 7, height - 1)

  const loop = new Uint8Array(6)
  new DataView(loop.buffer).setUint16(4, plays, true)
  const riffSize = frames.reduce(
    (size, { image }) => size + 24 + image.length,
    4 + 18 + 14
  )
  if (riffSize > 0xffff_ffff) throw new Error("limit")
  const parts: BlobPart[] = [
    chunkHeader("RIFF", riffSize),
    ascii.encode("WEBP"),
    chunkHeader("VP8X", canvas.length),
    canvas,
    chunkHeader("ANIM", loop.length),
    loop,
  ]

  for (const { duration, image } of frames) {
    const frame = new Uint8Array(16)
    setUint24(frame, 6, width - 1)
    setUint24(frame, 9, height - 1)
    setUint24(frame, 12, duration)
    frame[15] = 0x02 // Replace the underlying frame without blending.
    parts.push(chunkHeader("ANMF", 16 + image.length), frame, image)
  }

  return new Blob(parts, { type: "image/webp" })
}
