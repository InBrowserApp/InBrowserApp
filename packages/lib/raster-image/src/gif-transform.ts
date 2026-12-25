import {
  canvasContext,
  createFrameRenderer,
  readAnimation,
} from "./animation-conversion/frames"
import { createGifEncoder } from "./gif-encoder"
import { tooLarge, type Size, type Rectangle, type Source } from "./gif-size"

export type Request = { file: File; size?: Size | Rectangle }
export type Reply =
  | { kind: "source"; info: Source; poster: Blob }
  | { kind: "result"; animation: Blob; poster: Blob }
  | { kind: "invalid" | "failed" | "limit" }

export async function processGif({ file, size }: Request): Promise<Reply> {
  if (file.size > 25_000_000) return { kind: "limit" }
  const buffer = await file.arrayBuffer()
  const signature = String.fromCharCode(
    ...new Uint8Array(buffer).subarray(0, 6)
  )
  if (signature !== "GIF87a" && signature !== "GIF89a")
    return { kind: "invalid" }
  const input = await readAnimation(buffer, "gif")
  const { width, height, count, plays } = input
  if (tooLarge(input, count) || (size && tooLarge(size, count)))
    return { kind: "limit" }
  const renderer = createFrameRenderer(input)
  if (!size) {
    await renderer.visitFrames(async () => false)
    return {
      kind: "source",
      info: { width, height, count },
      poster: await renderer.context.canvas.convertToBlob(),
    }
  }
  const canvas = new OffscreenCanvas(size.width, size.height)
  const ctx = canvasContext(canvas)
  ctx.imageSmoothingQuality = "high"
  const encoder = createGifEncoder(size.width, size.height, plays)
  await renderer.visitFrames(async (frame, { storedDelay, delay }) => {
    let pixels: ImageData
    if ("x" in size) {
      pixels = frame.getImageData(size.x, size.y, size.width, size.height)
    } else {
      ctx.clearRect(0, 0, size.width, size.height)
      ctx.drawImage(frame.canvas, 0, 0, size.width, size.height)
      pixels = ctx.getImageData(0, 0, size.width, size.height)
    }
    encoder.addFrame(pixels.data, storedDelay ?? delay)
  })
  const animation = encoder.finish()
  const first = await createImageBitmap(animation)
  try {
    ctx.clearRect(0, 0, size.width, size.height)
    ctx.drawImage(first, 0, 0)
    return { kind: "result", animation, poster: await canvas.convertToBlob() }
  } finally {
    first.close()
  }
}
