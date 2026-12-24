import {
  createFrameRenderer,
  readAnimation,
} from "@workspace/raster-image/animation-frames"
import { createGifEncoder } from "@workspace/raster-image/gif-encoder"

export type Request = { file: File; bounce: boolean }
export type Reply =
  | {
      kind: "done"
      animation: Blob
      poster: Blob
      width: number
      height: number
      count: number
    }
  | { kind: "invalid" | "limit" | "failed" }

export async function reverseGif({ file, bounce }: Request): Promise<Reply> {
  if (file.size > 25_000_000) return { kind: "limit" }
  const buffer = await file.arrayBuffer()
  const header = String.fromCharCode(...new Uint8Array(buffer).subarray(0, 6))
  if (header !== "GIF89a" && header !== "GIF87a") return { kind: "invalid" }
  const input = await readAnimation(buffer, "gif").catch(() => null)
  if (!input) return { kind: "invalid" }
  const { width, height, count, plays } = input
  if (
    count > 500 ||
    Math.max(width, height) > 4096 ||
    width * height * count > 20_000_000
  )
    return { kind: "limit" }
  // Store full snapshots in source order so frame disposal has already been applied.
  const frames: { rgba: Uint8ClampedArray; delay: number }[] = []
  const renderer = createFrameRenderer(input)
  await renderer.visitFrames(async (ctx, frame) => {
    frames.push({
      rgba: ctx.getImageData(0, 0, width, height).data,
      delay: frame.storedDelay ?? frame.delay,
    })
  })
  const ordered = bounce
    ? frames.concat(frames.slice(1, -1).reverse())
    : frames.reverse()
  const encoder = createGifEncoder(width, height, bounce ? 0 : plays)
  for (const { rgba, delay } of ordered) encoder.addFrame(rgba, delay)
  const animation = encoder.finish()
  const first = await createImageBitmap(animation)
  const ctx = renderer.context
  try {
    ctx.clearRect(0, 0, width, height)
    ctx.drawImage(first, 0, 0)
    return {
      kind: "done",
      animation,
      poster: await ctx.canvas.convertToBlob(),
      width,
      height,
      count: ordered.length,
    }
  } finally {
    first.close()
  }
}
