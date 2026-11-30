import {
  encodePngFramesWithImg2Webp,
  type PngAnimationFrame,
} from "../img2webp-encoder"
import { readChunkType } from "../png-chunks"

const maxDelay = 0xff_ffff
const signature = new TextEncoder()

function chunk(type: string, data: Uint8Array<ArrayBuffer>) {
  const bytes = new Uint8Array(8 + data.length + (data.length % 2))
  bytes.set(signature.encode(type))
  new DataView(bytes.buffer).setUint32(4, data.length, true)
  bytes.set(data, 8)
  return bytes
}

function write24(view: DataView<ArrayBuffer>, offset: number, value: number) {
  view.setUint16(offset, value & 0xffff, true)
  view.setUint8(offset + 2, value >>> 16)
}

// img2webp may collapse identical frames to a still image. Wrap the encoded
// frame so the animation and its timing remain available after conversion.
function restoreWebpAnimation(
  still: Uint8Array<ArrayBuffer>,
  width: number,
  height: number,
  plays: number,
  frames: readonly PngAnimationFrame[]
) {
  const view = new DataView(still.buffer, still.byteOffset, still.byteLength)
  let offset = 12
  let alpha = false
  while (offset + 8 <= view.byteLength) {
    const type = readChunkType(view, offset)
    if (type === "ALPH" || type === "VP8 " || type === "VP8L") {
      alpha ||=
        type === "ALPH" ||
        (type === "VP8L" && Boolean(still[offset + 12]! & 16))
      break
    }
    if (type === "VP8X") alpha = Boolean(still[offset + 8]! & 16)
    const size = view.getUint32(offset + 4, true)
    offset += 8 + size + (size % 2)
  }
  if (offset >= view.byteLength) throw new Error("failed")
  const payload = still.subarray(offset)
  const extended = new Uint8Array(10)
  extended[0] = alpha ? 18 : 2
  const extendedView = new DataView(extended.buffer)
  write24(extendedView, 4, width - 1)
  write24(extendedView, 7, height - 1)
  const control = new Uint8Array(6)
  new DataView(control.buffer).setUint16(4, plays, true)
  const parts = [chunk("VP8X", extended), chunk("ANIM", control)]
  const totalSize = parts.reduce((sum, part) => sum + part.length, 4)
  const header = new Uint8Array(12)
  header.set(signature.encode("RIFF"))
  header.set(signature.encode("WEBP"), 8)
  const frameSize = 24 + payload.length
  const riffSize = totalSize + frames.length * frameSize
  if (riffSize > 0xffff_ffff) throw new Error("limit")

  new DataView(header.buffer).setUint32(4, riffSize, true)
  const animationFrames = frames.flatMap(({ duration }) => {
    const frame = new Uint8Array(24)
    frame.set(signature.encode("ANMF"))
    const frameView = new DataView(frame.buffer)
    frameView.setUint32(4, 16 + payload.length, true)
    write24(frameView, 14, width - 1)
    write24(frameView, 17, height - 1)
    write24(frameView, 20, duration)
    frame[23] = 2
    return [frame, payload]
  })
  return new Blob([header, ...parts, ...animationFrames], {
    type: "image/webp",
  })
}

export function webpEncoder(width: number, height: number, plays: number) {
  const frames: PngAnimationFrame[] = []
  return {
    async addFrame(
      context: OffscreenCanvasRenderingContext2D,
      duration: number
    ) {
      const data = new Uint8Array(
        await (await context.canvas.convertToBlob()).arrayBuffer()
      )
      let delay = Math.max(1, Math.round(duration))
      while (delay > maxDelay) {
        frames.push({ data, duration: maxDelay })
        delay -= maxDelay
      }
      frames.push({ data, duration: delay })
    },
    async finish() {
      const duration = frames.reduce(
        (total, frame) => total + frame.duration,
        0
      )
      if (duration >= 0x7fff_ffff) throw new Error("limit")
      const bytes = await encodePngFramesWithImg2Webp(frames, plays)
      const view = new DataView(
        bytes.buffer,
        bytes.byteOffset,
        bytes.byteLength
      )
      if (readChunkType(view, 12) === "VP8X" && view.getUint8(20) & 2) {
        return new Blob([bytes], { type: "image/webp" })
      }
      return restoreWebpAnimation(bytes, width, height, plays, frames)
    },
  }
}
