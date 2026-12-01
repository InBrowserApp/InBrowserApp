import {
  canvasBlob,
  loadImageSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { detectImage } from "@workspace/raster-image/detect"
import { readChunkType } from "@workspace/raster-image/png-chunks"

import type { VisionType } from "./core/matrices"
import { simulate } from "./core/simulation"

const previewEdge = 960
const exportBandPixels = 480_000

interface OpenImage {
  readonly file: File
  readonly source: LoadedImageSource
  readonly preview: ImageData
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("Canvas unavailable")

  // A canvas can report its requested size without allocating a backing store.
  context.fillRect(width - 1, height - 1, 1, 1)
  if (context.getImageData(width - 1, height - 1, 1, 1).data[3] !== 255) {
    throw new Error("Could not allocate canvas")
  }
  context.clearRect(width - 1, height - 1, 1, 1)
  return { canvas, context }
}

async function checkImage(file: File) {
  const data = await file.arrayBuffer()
  const bytes = new Uint8Array(data)
  const image = detectImage(bytes)
  const animatedWebp =
    image.format === "WEBP" &&
    bytes.length >= 21 &&
    readChunkType(new DataView(data), 12) === "VP8X" &&
    (bytes[20]! & 2) !== 0

  if (
    (image.format !== "PNG" &&
      image.format !== "JPEG" &&
      image.format !== "WEBP") ||
    image.poster ||
    animatedWebp
  ) {
    throw new Error("Unsupported source format")
  }
}

async function openImage(file: File): Promise<OpenImage> {
  await checkImage(file)
  const source = await loadImageSource(file)
  try {
    const scale = Math.min(
      1,
      previewEdge / Math.max(source.width, source.height)
    )
    const width = Math.max(1, Math.round(source.width * scale))
    const height = Math.max(1, Math.round(source.height * scale))
    const { canvas, context } = makeCanvas(width, height)
    try {
      context.imageSmoothingQuality = "high"
      context.drawImage(source.image, 0, 0, width, height)
      return {
        file,
        source,
        preview: context.getImageData(0, 0, width, height),
      }
    } finally {
      canvas.width = 0
      canvas.height = 0
    }
  } catch (error) {
    source.cleanup?.()
    throw error
  }
}

async function exportImage(
  source: LoadedImageSource,
  type: VisionType,
  strength: number
) {
  const { width, height } = source
  const { canvas, context } = makeCanvas(width, height)
  try {
    context.drawImage(source.image, 0, 0)
    if (strength > 0) {
      const bandHeight = Math.max(1, Math.floor(exportBandPixels / width))
      for (let y = 0; y < height; y += bandHeight) {
        const pixels = context.getImageData(
          0,
          y,
          width,
          Math.min(bandHeight, height - y)
        )
        simulate(pixels.data, type, strength)
        context.putImageData(pixels, 0, y)
        if (y + bandHeight < height) {
          await new Promise<void>((resolve) => setTimeout(resolve, 0))
        }
      }
    }
    const png = await canvasBlob(canvas, "image/png", 1)
    if (!png || png.type !== "image/png")
      throw new Error("Could not encode PNG")
    return png
  } finally {
    canvas.width = 0
    canvas.height = 0
  }
}

export { exportImage, openImage }
export type { OpenImage }
