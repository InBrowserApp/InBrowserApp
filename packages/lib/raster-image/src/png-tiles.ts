import { canvasBlob, type LoadedImageSource } from "./browser-canvas"
import { Zip, ZipPassThrough } from "fflate"
type Size = { width: number; height: number }
type Frame = Size & { x: number; y: number; name: string }
export const ZIP_ENTRY_LIMIT = 0xffff

export function createCanvas({ width, height }: Size) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Canvas unavailable")
  context.fillRect(width - 1, height - 1, 1, 1)
  if (context.getImageData(width - 1, height - 1, 1, 1).data[3] !== 255)
    throw new Error("Canvas size unavailable")
  context.clearRect(width - 1, height - 1, 1, 1)
  context.imageSmoothingEnabled = false
  return { canvas, context }
}

export async function encodePng(canvas: HTMLCanvasElement) {
  const blob = await canvasBlob(canvas, "image/png", 1)
  if (!blob || blob.type !== "image/png") throw new Error("PNG unavailable")
  return blob
}

export function zipOutput(count: number) {
  if (count > ZIP_ENTRY_LIMIT) throw new Error("ZIP entry limit exceeded")
  const chunks: Uint8Array<ArrayBuffer>[] = []
  let size = 0
  const zip = new Zip((error, bytes) => {
    if (error) throw error
    size += bytes.byteLength
    if (size > 0xffff_ffff) throw new Error("ZIP size limit exceeded")
    chunks.push(bytes)
  })
  return {
    async add(name: string, file: Blob) {
      const bytes = new Uint8Array(await file.arrayBuffer())
      const entry = new ZipPassThrough(name)
      zip.add(entry)
      entry.push(bytes, true)
    },
    finish() {
      zip.end()
      return new Blob(chunks, { type: "application/zip" })
    },
  }
}

export async function extractFrame(source: LoadedImageSource, frame: Frame) {
  const { canvas, context } = createCanvas(frame)
  try {
    context.drawImage(
      source.image,
      frame.x,
      frame.y,
      frame.width,
      frame.height,
      0,
      0,
      frame.width,
      frame.height
    )
    return await encodePng(canvas)
  } finally {
    canvas.width = 0
    canvas.height = 0
  }
}

export async function exportTiles(source: LoadedImageSource, frames: Frame[]) {
  const archive = zipOutput(frames.length)
  for (const frame of frames)
    await archive.add(frame.name, await extractFrame(source, frame))
  return archive.finish()
}
