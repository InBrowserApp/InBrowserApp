import { detectAnimationFormat } from "@workspace/raster-image/animation-conversion"
import {
  createFrameRenderer,
  readAnimation,
} from "@workspace/raster-image/animation-frames"
import { createFrameArchive } from "./core/archive"

export type Request =
  | { file: File; action: "frame"; index: number }
  | { file: File; action: "zip" }
export type FrameResult = {
  kind: "frame"
  count: number
  index: number
  delay: number
  width: number
  height: number
  format: "gif" | "apng" | "webp"
  blob: Blob
}
export type Response =
  | FrameResult
  | { kind: "progress"; done: number }
  | { kind: "zip"; blob: Blob }
  | { kind: "failed" }

self.onmessage = async ({ data: request }: MessageEvent<Request>) => {
  const send = (result: Response) => self.postMessage(result)
  try {
    const format = await detectAnimationFormat(request.file)
    if (!format || format === "avif") throw new Error("invalid")
    const input = await readAnimation(await request.file.arrayBuffer(), format)
    try {
      if (input.count < 2) throw new Error("invalid")
      const renderer = createFrameRenderer(input)
      const toPng = (ctx: OffscreenCanvasRenderingContext2D) =>
        ctx.canvas.convertToBlob({ type: "image/png" })
      if (request.action === "frame") {
        if (request.index < 0 || request.index >= input.count)
          throw new Error("invalid")
        await renderer.visitFrames(async (context, frame, index) => {
          if (index !== request.index) return
          const blob = await toPng(context)
          send({
            kind: "frame",
            count: input.count,
            index,
            delay: frame.storedDelay ?? frame.delay,
            width: renderer.width,
            height: renderer.height,
            format,
            blob,
          })
          return false
        })
      } else {
        const archive = createFrameArchive(input.count)
        await renderer.visitFrames(async (context, frame, index) => {
          await archive.addFrame(
            index,
            frame.storedDelay ?? frame.delay,
            await toPng(context)
          )
          send({ kind: "progress", done: index + 1 })
        })
        send({ kind: "zip", blob: archive.finish() })
      }
    } finally {
      input.close?.()
    }
  } catch {
    send({ kind: "failed" })
  }
}
