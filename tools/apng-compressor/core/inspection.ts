import {
  createFrameRenderer,
  readAnimation,
} from "@workspace/raster-image/animation-frames"
import type { StickerInfo } from "./sticker"

export type Inspection = StickerInfo & { poster: Blob }

export async function inspectApng(buffer: ArrayBuffer): Promise<Inspection> {
  const input = await readAnimation(buffer, "apng")

  const renderer = createFrameRenderer(input)
  let first: Uint8ClampedArray | undefined
  let poster: Blob | undefined
  let transparent = true
  let moves = false
  let milliseconds = 0

  await renderer.visitFrames(async (context, frame) => {
    milliseconds += frame.delay
    const pixels = context.getImageData(
      0,
      0,
      renderer.width,
      renderer.height
    ).data
    if (!first) {
      first = pixels
      poster = await context.canvas.convertToBlob({ type: "image/png" })
    } else if (!moves) {
      moves = pixels.some((value, index) => value !== first![index])
    }
    if (transparent) {
      transparent = pixels.some(
        (value, index) => index % 4 === 3 && value === 0
      )
    }
  })

  return {
    width: input.width,
    height: input.height,
    count: input.count,
    plays: input.plays,
    seconds: milliseconds / 1000,
    colorType: new Uint8Array(buffer)[25]!,
    transparent,
    moves,
    poster: poster!,
  }
}
