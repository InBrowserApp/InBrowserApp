import { readApngPreview } from "@workspace/raster-image/apng-preview"
import type { StickerInfo } from "./sticker"

export type Inspection = StickerInfo & { poster: Blob }

export async function inspectSticker(buffer: ArrayBuffer): Promise<Inspection> {
  let first: Uint8ClampedArray | undefined
  let transparent = true
  let moves = false

  const info = await readApngPreview(buffer, (context) => {
    if (moves && !transparent) return
    const pixels = context.getImageData(
      0,
      0,
      context.canvas.width,
      context.canvas.height
    ).data
    if (!first) {
      first = pixels
    } else if (!moves) {
      moves = pixels.some((value, index) => value !== first![index])
    }
    if (transparent) {
      transparent = pixels.some(
        (value, index) => index % 4 === 3 && value === 0
      )
    }
  })

  return { ...info, transparent, moves }
}
