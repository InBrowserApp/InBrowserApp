import { detectAnimationFormat } from "@workspace/raster-image/animation-conversion"
import {
  canvasContext,
  createFrameRenderer,
  readAnimation,
} from "@workspace/raster-image/animation-frames"
import {
  BufferTarget,
  CanvasSource,
  Mp4OutputFormat,
  Output,
  QUALITY_HIGH,
  canEncodeVideo,
} from "mediabunny"

export type Settings = { plays: number; background: string }
export type Info = {
  kind: "info"
  width: number
  height: number
  count: number
  poster: Blob
  format: "gif" | "webp" | "apng"
}
export type Request = { file: File; settings?: Settings }
export type Reply =
  | Info
  | {
      kind: "done"
      video: Blob
      duration: number
      width: number
      height: number
    }
  | { kind: "progress"; value: number }
  | { kind: "error"; message: "invalid" | "failed" | "unsupported" }

type Decoded = Awaited<ReturnType<typeof readAnimation>>

async function encode(
  input: Decoded,
  width: number,
  height: number,
  { plays, background }: Settings,
  progress: (percent: number) => void
) {
  const canvas = new OffscreenCanvas(width, height)
  const context = canvasContext(canvas)
  const target = new BufferTarget()
  const output = new Output({ format: new Mp4OutputFormat(), target })
  const source = new CanvasSource(canvas, {
    codec: "avc",
    quality: QUALITY_HIGH,
  })
  // Do not set a fixed frame rate. Each frame has its own presentation interval.
  output.addVideoTrack(source)
  let elapsed = 0
  let previous = 0
  try {
    await output.start()
    for (let pass = 0; pass < plays; pass++) {
      // A transparent opening frame must never inherit pixels from the last frame.
      const renderer = createFrameRenderer(input)
      await renderer.visitFrames(async (frameContext, frame, index) => {
        context.fillStyle = background
        context.fillRect(0, 0, width, height)
        context.drawImage(frameContext.canvas, 0, 0)
        const delay = frame.storedDelay ?? frame.delay
        const duration = delay > 0 ? Math.max(1, delay) : 100
        await source.add(elapsed / 1000, duration / 1000)
        elapsed += duration
        const percent = Math.floor(
          (100 * (pass * input.count + index + 1)) / (input.count * plays + 1)
        )
        if (percent > previous) {
          progress(percent)
          previous = percent
        }
      })
    }
    source.close()
    await output.finalize()
    return {
      kind: "done",
      width,
      height,
      video: new Blob([target.buffer!], { type: "video/mp4" }),
      duration: elapsed / 1000,
    } as const
  } catch (error) {
    await output.cancel().catch(() => undefined)
    throw error
  }
}

export async function convert(
  { file, settings }: Request,
  progress: (percent: number) => void
): Promise<Reply> {
  const format = await detectAnimationFormat(file)
  if (!format || format === "avif") return { kind: "error", message: "invalid" }
  const input = await readAnimation(await file.arrayBuffer(), format)
  try {
    if (input.count < 2) return { kind: "error", message: "invalid" }
    const rotated = input.orientation >= 5
    const even = (n: number) => n + (n % 2)
    const width = even(rotated ? input.height : input.width)
    const height = even(rotated ? input.width : input.height)
    if (settings) return await encode(input, width, height, settings, progress)
    const supported = await canEncodeVideo("avc", {
      width,
      height,
      quality: QUALITY_HIGH,
    }).catch(() => false)
    if (!supported) return { kind: "error", message: "unsupported" }
    const renderer = createFrameRenderer(input)
    await renderer.visitFrames(async () => false)
    const poster = await renderer.context.canvas.convertToBlob()
    return {
      kind: "info",
      width: renderer.width,
      height: renderer.height,
      count: input.count,
      format,
      poster,
    }
  } finally {
    input.close?.()
  }
}
