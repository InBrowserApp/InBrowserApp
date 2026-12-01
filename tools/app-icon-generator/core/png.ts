import { pngChunk, pngSignature } from "@workspace/raster-image/png-chunks"
import { zlibSync } from "fflate"

export async function encodeStorePng(
  rgba: Uint8ClampedArray,
  size: number,
  channels: 3 | 4
) {
  const header = new Uint8Array(13)
  const view = new DataView(header.buffer)
  view.setUint32(0, size)
  view.setUint32(4, size)
  header[8] = 8
  header[9] = channels === 3 ? 2 : 6

  const stride = size * channels + 1
  const rows = new Uint8Array(size * stride)
  for (let y = 0; y < size; y++) {
    const row = y * stride
    // PNG's Sub filter keeps a constant alpha channel inexpensive to store.
    rows[row] = 1
    for (let x = 0; x < size; x++) {
      const offset = (y * size + x) * 4
      for (let channel = 0; channel < channels; channel++) {
        const component = offset + channel
        const prior = x === 0 ? 0 : rgba[component - 4]!
        rows[row + 1 + x * channels + channel] = rgba[component]! - prior
      }
    }
  }

  const idat =
    typeof CompressionStream === "undefined"
      ? zlibSync(rows)
      : new Uint8Array(
          await new Response(
            new Blob([rows])
              .stream()
              .pipeThrough(new CompressionStream("deflate"))
          ).arrayBuffer()
        )

  return new Blob(
    [
      pngSignature,
      pngChunk("IHDR", header),
      pngChunk("sRGB", Uint8Array.of(0)),
      pngChunk("IDAT", idat),
      pngChunk("IEND", new Uint8Array()),
    ],
    { type: "image/png" }
  )
}
