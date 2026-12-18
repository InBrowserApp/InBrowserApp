import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import type { Picture } from "@workspace/picture-slides"

export type Photo = Picture & { name: string; id: number }
export const maxBytes = 40 * 1024 * 1024
function fits({ width, height }: { width: number; height: number }) {
  return width <= 8192 && height <= 8192 && width * height <= 24_000_000
}
export async function prepare(file: File): Promise<Picture> {
  if (file.size > 20 * 1024 * 1024) throw new Error("Image too large")
  const source = await loadStillPhotoSource(file, undefined, fits)
  const canvas = document.createElement("canvas")
  try {
    if (!fits(source)) throw new Error("Image too large")
    const scale = Math.min(1, 1920 / Math.max(source.width, source.height))
    const width = Math.max(1, Math.round(source.width * scale))
    const height = Math.max(1, Math.round(source.height * scale))
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext("2d")!
    ctx.fillStyle = "white"
    ctx.fillRect(0, 0, width, height)
    ctx.drawImage(source.image, 0, 0, width, height)
    // Read the signature because pasted and renamed images may have no reliable MIME type.
    const png = new Uint8Array(await file.slice(0, 1).arrayBuffer())[0] === 137
    const data = canvas.toDataURL(png ? "image/png" : "image/jpeg", 0.94)
    if (!data.startsWith("data:image/")) throw new Error("Cannot encode image")
    return { data, width, height }
  } finally {
    source.cleanup?.()
    canvas.width = canvas.height = 0
  }
}
