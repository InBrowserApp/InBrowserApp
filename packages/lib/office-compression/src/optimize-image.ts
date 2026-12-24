import { photoSize } from "@workspace/raster-image/photo-size"
import { detectImage } from "@workspace/raster-image/detect"
import { orientation } from "exifr"
import type { Preset } from "./types"

const presets = {
  high: { edge: 2560, quality: 0.9 },
  balanced: { edge: 1920, quality: 0.82 },
  small: { edge: 1280, quality: 0.7 },
} satisfies Record<Preset, { edge: number; quality: number }>

export type PictureMime = "image/jpeg" | "image/png"

export async function optimizeImage(
  source: Blob,
  type: PictureMime,
  preset: Preset
): Promise<Blob | null> {
  try {
    const bytes = new Uint8Array(await source.arrayBuffer())
    const image = detectImage(bytes)
    if (
      image.poster ||
      image.format !== (type === "image/jpeg" ? "JPEG" : "PNG")
    )
      return null
    const size = photoSize(bytes.buffer, image.format)
    if (size.width * size.height > 40_000_000) return null
    const { edge, quality } = presets[preset]
    if (type === "image/png" && Math.max(size.width, size.height) <= edge)
      return null
    const rotation = await orientation(bytes).catch(() => undefined)
    if (rotation && rotation !== 1) return null

    const bitmap = await createImageBitmap(source)
    try {
      const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height))
      const width = Math.max(1, Math.round(bitmap.width * scale))
      const height = Math.max(1, Math.round(bitmap.height * scale))
      const canvas = new OffscreenCanvas(width, height)
      const context = canvas.getContext("2d")
      if (!context) return null
      context.imageSmoothingQuality = "high"
      context.drawImage(bitmap, 0, 0, width, height)
      const output = await canvas.convertToBlob({ type, quality })
      return output.type === type && output.size < source.size ? output : null
    } finally {
      bitmap.close()
    }
  } catch {
    return null
  }
}
