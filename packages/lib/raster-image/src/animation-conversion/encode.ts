import { createApngEncoder } from "../apng-encoder"
import { createGifEncoder } from "../gif-encoder"
import { readApng } from "./apng"
import { orientationTransform } from "./orientation"
import type {
  AnimationFormat,
  ConversionResult,
  DecodedAnimation,
  Frame,
  OutputFormat,
} from "./types"
import { readAnimatedWebp } from "./webp"

const limits = {
  gif: { dimension: 65535, plays: 65536 },
  webp: { dimension: 16383, plays: 65535 },
  apng: { dimension: Infinity, plays: 0xffff_ffff },
  avif: { dimension: 65536, plays: 0x8000_0000 },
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
      if (duration > 65_535_000) throw new Error("failed")
      encoder.addFrame(context.getImageData(0, 0, width, height).data, duration)
    },
    finish: encoder.finish,
  }
}

type Encoder = {
  addFrame(
    context: OffscreenCanvasRenderingContext2D,
    duration: number
  ): void | Promise<void>
  finish(): Blob | Promise<Blob>
  close?: () => void
}

async function createEncoder(
  target: OutputFormat,
  width: number,
  height: number,
  count: number,
  plays: number
): Promise<Encoder> {
  switch (target) {
    case "apng":
      return apngEncoder(width, height, count, plays)
    case "gif":
      return gifEncoder(width, height, plays)
    case "webp":
      return (await import("./encode-webp")).webpEncoder(width, height, plays)
    case "avif":
      return (await import("../avif/codec")).avifEncoder(width, height, plays)
  }
}

async function readAnimation(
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

// APNG makes motion preview available even where native AVIF animation playback
// differs. The preview uses the rendered source frames at a smaller resolution.
function avifPreview(
  width: number,
  height: number,
  count: number,
  plays: number
) {
  const scale = Math.min(1, 384 / Math.max(width, height))
  const w = Math.max(1, Math.round(width * scale))
  const h = Math.max(1, Math.round(height * scale))
  const context = canvasContext(new OffscreenCanvas(w, h))
  const encoder = apngEncoder(w, h, count, plays)
  let poster: Promise<Blob> | undefined

  return {
    addFrame(source: OffscreenCanvasRenderingContext2D, duration: number) {
      context.clearRect(0, 0, w, h)
      context.drawImage(source.canvas, 0, 0, w, h)
      encoder.addFrame(context, duration)
      poster ??= context.canvas.convertToBlob()
    },
    async finish() {
      return { playback: encoder.finish(), poster: await poster! }
    },
  }
}

export async function encodeAnimation(
  file: File,
  format: AnimationFormat,
  target: OutputFormat,
  requireAnimation = false
): Promise<ConversionResult> {
  const input = await readAnimation(await file.arrayBuffer(), format)
  const { width, height, plays, frames, count, background, orientation } = input
  const limit = limits[target]
  let encoder: Encoder | undefined
  try {
    if (requireAnimation && count < 2) throw new Error("invalid")
    if (
      width > limit.dimension ||
      height > limit.dimension ||
      plays > limit.plays
    ) {
      throw new Error("limit")
    }
    const canvas = new OffscreenCanvas(width, height)
    const context = canvasContext(canvas)
    if (background) {
      context.fillStyle = background
      context.fillRect(0, 0, width, height)
    }
    const outputWidth = orientation >= 5 ? height : width
    const outputHeight = orientation >= 5 ? width : height
    const output =
      orientation === 1
        ? context
        : canvasContext(new OffscreenCanvas(outputWidth, outputHeight))
    if (orientation !== 1) {
      output.setTransform(...orientationTransform(orientation, width, height))
    }

    encoder = await createEncoder(
      target,
      outputWidth,
      outputHeight,
      count,
      plays
    )
    const preview =
      target === "avif"
        ? avifPreview(outputWidth, outputHeight, count, plays)
        : undefined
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
      await encoder.addFrame(output, frame.delay)
      preview?.addFrame(output, frame.delay)

      if (previous) context.putImageData(previous, x, y)
      if (frame.dispose === "background") {
        context.clearRect(...bounds)
        if (background) context.fillRect(...bounds)
      }
    }

    const animation = await encoder.finish()
    const dimensions = { animation, width: outputWidth, height: outputHeight }
    if (preview) return { ...dimensions, ...(await preview.finish()) }

    const first = await createImageBitmap(animation)
    try {
      output.resetTransform()
      output.clearRect(0, 0, outputWidth, outputHeight)
      output.drawImage(first, 0, 0)
      return { ...dimensions, poster: await output.canvas.convertToBlob() }
    } finally {
      first.close()
    }
  } finally {
    encoder?.close?.()
    input.close?.()
  }
}
