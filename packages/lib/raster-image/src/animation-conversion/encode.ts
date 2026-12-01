import { createApngEncoder } from "../apng-encoder"
import { createGifEncoder } from "../gif-encoder"
import { canvasContext, createFrameRenderer, readAnimation } from "./frames"
import type { AnimationFormat, ConversionResult, OutputFormat } from "./types"

const limits = {
  gif: { dimension: 65535, plays: 65536 },
  webp: { dimension: 16383, plays: 65535 },
  apng: { dimension: Infinity, plays: 0xffff_ffff },
  avif: { dimension: 65536, plays: 0x8000_0000 },
}

function gifEncoder(width: number, height: number, plays: number) {
  const encoder = createGifEncoder(width, height, plays)
  const maxDelay = 655350
  return {
    addFrame(context: OffscreenCanvasRenderingContext2D, duration: number) {
      if (duration > 0x7fff_ffff) throw new Error("failed")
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
  const { width, height, plays, count } = input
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
    const renderer = createFrameRenderer(input)
    const {
      context: output,
      width: outputWidth,
      height: outputHeight,
    } = renderer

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
    await renderer.visitFrames(async (context, { delay }) => {
      await encoder!.addFrame(context, delay)
      preview?.addFrame(context, delay)
    })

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
