import { createApngEncoder } from "../apng-encoder"
import { createGifEncoder } from "../gif-encoder"
import { readApng } from "./apng"
import { orientationTransform } from "./orientation"
import type { AnimationFormat, ConversionResult, OutputFormat } from "./types"
import { readAnimatedWebp } from "./webp"

const limits = {
  gif: { dimension: 65535, plays: 65536 },
  webp: { dimension: 16383, plays: 65535 },
  apng: { dimension: Infinity, plays: Infinity },
}

function canvasContext(canvas: OffscreenCanvas) {
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("failed")
  return context
}

function gifEncoder(width: number, height: number, plays: number) {
  const encoder = createGifEncoder(width, height, plays)
  const maxDelay = 655350
  return {
    addFrame(context: OffscreenCanvasRenderingContext2D, duration: number) {
      const pixels = context.getImageData(0, 0, width, height).data
      let delay = Math.max(20, Math.round(duration / 10) * 10)
      // GIF fields store unsigned 16-bit centiseconds.
      while (delay > maxDelay) {
        const part = Math.min(maxDelay, delay - 20)
        encoder.addFrame(pixels, part)
        delay -= part
      }
      encoder.addFrame(pixels, delay)
    },
    finish: encoder.finish,
  }
}

function apngEncoder(
  width: number,
  height: number,
  count: number,
  plays: number
) {
  const encoder = createApngEncoder(width, height, count, plays)
  return {
    addFrame(context: OffscreenCanvasRenderingContext2D, duration: number) {
      encoder.addFrame(context.getImageData(0, 0, width, height).data, duration)
    },
    finish: encoder.finish,
  }
}

export async function encodeAnimation(
  file: File,
  format: AnimationFormat,
  target: OutputFormat
): Promise<ConversionResult> {
  const readAnimation = format === "apng" ? readApng : readAnimatedWebp
  const { width, height, plays, frames, orientation } = readAnimation(
    await file.arrayBuffer()
  )
  const limit = limits[target]
  if (
    width > limit.dimension ||
    height > limit.dimension ||
    plays > limit.plays
  ) {
    throw new Error("limit")
  }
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

  const encoder =
    target === "gif"
      ? gifEncoder(outputWidth, outputHeight, plays)
      : target === "apng"
        ? apngEncoder(outputWidth, outputHeight, frames.length, plays)
        : (await import("./encode-webp")).webpEncoder(
            outputWidth,
            outputHeight,
            plays
          )

  for (const frame of frames) {
    const { x, y, width: w, height: h } = frame
    const bitmap = await createImageBitmap(frame.image(), {
      imageOrientation: "none",
    }).catch((reason: unknown) => {
      throw new Error("invalid", { cause: reason })
    })
    const bounds = [x, y, w, h] as const
    try {
      if (bitmap.width !== w || bitmap.height !== h) throw new Error("invalid")
      const previous =
        frame.dispose === "previous" ? context.getImageData(...bounds) : null

      if (!frame.blend) context.clearRect(...bounds)
      context.drawImage(bitmap, x, y)
      // Resolve frame offsets and disposal in source coordinates before orienting.
      if (output !== context) {
        output.clearRect(0, 0, width, height)
        output.drawImage(canvas, 0, 0)
      }
      await encoder.addFrame(output, frame.delay)

      if (previous) context.putImageData(previous, x, y)
      if (frame.dispose === "background") context.clearRect(...bounds)
    } finally {
      bitmap.close()
    }
  }

  const animation = await encoder.finish()
  const first = await createImageBitmap(animation)
  try {
    output.resetTransform()
    output.clearRect(0, 0, outputWidth, outputHeight)
    output.drawImage(first, 0, 0)
    return {
      animation,
      poster: await output.canvas.convertToBlob(),
      width: outputWidth,
      height: outputHeight,
    }
  } finally {
    first.close()
  }
}
