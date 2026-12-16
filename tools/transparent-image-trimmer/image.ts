import { includeAlphaBounds } from "@workspace/raster-image/alpha-bounds"
import {
  canvasBlob,
  loadImageSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { detectImage } from "@workspace/raster-image/detect"
import { readChunkType } from "@workspace/raster-image/png-chunks"
import { paddedSize, type Crop, type Size } from "./core/geometry"

export type OpenImage = { source: LoadedImageSource; crop: Crop | null }

export async function isAnimated(file: File) {
  const buffer = await file.arrayBuffer()
  const bytes = new Uint8Array(buffer)
  const kind = detectImage(bytes)
  if (kind.format === "PNG") return kind.poster
  if (kind.format === "WEBP") {
    return (
      bytes.length >= 21 &&
      readChunkType(new DataView(buffer), 12) === "VP8X" &&
      (bytes[20]! & 2) !== 0
    )
  }
  throw new Error("Unsupported image format")
}

function createCanvas({ width, height }: Size, read = false) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d", { willReadFrequently: read })
  if (!context) throw new Error("Canvas unavailable")
  // Some browsers accept the dimensions but fail to allocate the backing store.
  context.fillRect(width - 1, height - 1, 1, 1)
  if (context.getImageData(width - 1, height - 1, 1, 1).data[3] !== 255) {
    throw new Error("Could not allocate a canvas")
  }
  context.clearRect(width - 1, height - 1, 1, 1)
  return { canvas, context }
}

export function drawCrop(
  context: CanvasRenderingContext2D,
  source: LoadedImageSource,
  crop: Crop,
  padding: number
) {
  const target = paddedSize(crop, padding)
  const sx = context.canvas.width / target.width
  const sy = context.canvas.height / target.height
  context.clearRect(0, 0, context.canvas.width, context.canvas.height)
  context.drawImage(
    source.image,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    padding * sx,
    padding * sy,
    crop.width * sx,
    crop.height * sy
  )
}

export async function openImage(
  file: File,
  isCurrent: () => boolean
): Promise<OpenImage | null> {
  const source = await loadImageSource(file)
  const { width, height } = source
  if (!isCurrent()) {
    source.cleanup?.()
    return null
  }
  try {
    const tile = { width: Math.min(4096, width), height: Math.min(128, height) }
    const { canvas, context } = createCanvas(tile, true)
    try {
      let crop: Crop | null = null
      for (let y = 0; y < height; y += tile.height) {
        const rows = Math.min(tile.height, height - y)
        for (let x = 0; x < width; x += tile.width) {
          const columns = Math.min(tile.width, width - x)
          context.clearRect(0, 0, columns, rows)
          context.drawImage(
            source.image,
            x,
            y,
            columns,
            rows,
            0,
            0,
            columns,
            rows
          )
          const pixels = context.getImageData(0, 0, columns, rows)
          crop = includeAlphaBounds(pixels, { x, y }, crop)
        }
      }
      return { source, crop }
    } finally {
      canvas.width = 0
      canvas.height = 0
    }
  } catch (error) {
    source.cleanup?.()
    throw error
  }
}

export async function exportTrimmed(
  source: LoadedImageSource,
  crop: Crop,
  padding: number
) {
  const { canvas, context } = createCanvas(paddedSize(crop, padding))
  try {
    drawCrop(context, source, crop, padding)
    const blob = await canvasBlob(canvas, "image/png", 1)
    if (!blob || blob.type !== "image/png")
      throw new Error("PNG encoding unavailable")
    return blob
  } finally {
    canvas.width = 0
    canvas.height = 0
  }
}
