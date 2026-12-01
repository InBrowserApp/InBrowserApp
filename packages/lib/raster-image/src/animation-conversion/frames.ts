import { readApng } from "./apng"
import { orientationTransform } from "./orientation"
import type { AnimationFormat, DecodedAnimation, Frame } from "./types"
import { readAnimatedWebp } from "./webp"

export function canvasContext(canvas: OffscreenCanvas) {
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("failed")
  return context
}

export async function readAnimation(
  buffer: ArrayBuffer,
  format: AnimationFormat
): Promise<DecodedAnimation> {
  if (format === "avif") return (await import("./avif")).readAvif(buffer)
  if (format === "gif") return (await import("./gif")).readGif(buffer)
  const parsed = format === "apng" ? readApng(buffer) : readAnimatedWebp(buffer)
  return { ...parsed, count: parsed.frames.length }
}

async function drawFrame(
  context: OffscreenCanvasRenderingContext2D,
  frame: Frame<Blob | ImageData>
) {
  const { x, y, width, height, blend } = frame
  const media = frame.image()
  if (media instanceof ImageData && !blend) {
    context.putImageData(media, x, y)
    return
  }
  const bitmap = await createImageBitmap(media, {
    imageOrientation: "none",
  }).catch((reason: unknown) => {
    throw new Error("invalid", { cause: reason })
  })
  try {
    if (bitmap.width !== width || bitmap.height !== height)
      throw new Error("invalid")
    if (!blend) context.clearRect(x, y, width, height)
    context.drawImage(bitmap, x, y)
  } finally {
    bitmap.close()
  }
}

export function createFrameRenderer(input: DecodedAnimation) {
  const { width, height, frames, orientation } = input
  const canvas = new OffscreenCanvas(width, height)
  const context = canvasContext(canvas)
  const outputWidth = orientation >= 5 ? height : width
  const outputHeight = orientation >= 5 ? width : height
  const output =
    orientation === 1
      ? context
      : canvasContext(new OffscreenCanvas(outputWidth, outputHeight))
  if (orientation !== 1) {
    output.setTransform(...orientationTransform(orientation, width, height))
  }

  return {
    context: output,
    width: outputWidth,
    height: outputHeight,
    async visitFrames(
      visit: (
        context: OffscreenCanvasRenderingContext2D,
        frame: Frame<Blob | ImageData>,
        index: number
      ) => Promise<void | false>
    ) {
      let index = 0
      for (const frame of frames) {
        const { x, y, width: w, height: h } = frame
        const bounds = [x, y, w, h] as const
        const previous =
          frame.dispose === "previous" ? context.getImageData(...bounds) : null
        await drawFrame(context, frame)
        // Resolve frame offsets and disposal in source coordinates before orienting.
        if (output !== context) {
          output.clearRect(0, 0, width, height)
          output.drawImage(canvas, 0, 0)
        }
        if ((await visit(output, frame, index++)) === false) break
        if (previous) context.putImageData(previous, x, y)
        if (frame.dispose === "background") context.clearRect(...bounds)
      }
    },
  }
}
