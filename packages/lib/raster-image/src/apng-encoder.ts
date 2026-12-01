import { pngChunk, pngSignature } from "./png-chunks"
import { zlibSync } from "fflate"

function compressFrame(rgba: Uint8ClampedArray, width: number, height: number) {
  const stride = width * 4
  const filtered = new Uint8Array((stride + 1) * height)
  for (let row = 0; row < height; row++) {
    const source = row * stride
    const target = row * (stride + 1)
    // PNG Sub filter stores each byte relative to the previous pixel's byte.
    filtered[target] = 1
    filtered.set(rgba.subarray(source, source + 4), target + 1)
    for (let byte = 4; byte < stride; byte++) {
      filtered[target + byte + 1] =
        rgba[source + byte]! - rgba[source + byte - 4]!
    }
  }
  return zlibSync(filtered)
}

export function createApngEncoder(
  width: number,
  height: number,
  frameCount: number,
  plays: number
) {
  const header = new Uint8Array(13)
  const headerView = new DataView(header.buffer)
  headerView.setUint32(0, width)
  headerView.setUint32(4, height)
  header[8] = 8
  header[9] = 6 // RGBA

  const animation = new Uint8Array(8)
  const animationView = new DataView(animation.buffer)
  animationView.setUint32(0, frameCount)
  animationView.setUint32(4, plays)

  const parts: BlobPart[] = [
    pngSignature,
    pngChunk("IHDR", header),
    pngChunk("acTL", animation),
  ]
  let sequence = 0

  return {
    addFrame(rgba: Uint8ClampedArray, duration: number) {
      const control = new Uint8Array(26)
      const view = new DataView(control.buffer)
      view.setUint32(0, sequence++)
      view.setUint32(4, width)
      view.setUint32(8, height)
      const preferredScale = Number.isInteger(duration / 10) ? 100 : 1000
      const scale = Math.min(preferredScale, Math.floor(65_535_000 / duration))
      view.setUint16(20, Math.round((duration * scale) / 1000))
      view.setUint16(22, scale)
      // Offset, disposal, and blend are zero: replace the full canvas.
      parts.push(pngChunk("fcTL", control))

      const compressed = compressFrame(rgba, width, height)
      if (sequence === 1) {
        parts.push(pngChunk("IDAT", compressed))
      } else {
        const frame = new Uint8Array(compressed.length + 4)
        new DataView(frame.buffer).setUint32(0, sequence++)
        frame.set(compressed, 4)
        parts.push(pngChunk("fdAT", frame))
      }
    },
    finish() {
      parts.push(pngChunk("IEND", new Uint8Array()))
      return new Blob(parts, { type: "image/png" })
    },
  }
}
