import {
  canvasBlob,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { PPI, points, printPixels, type Rect, type Size } from "./core/layout"

export function paintPhoto(
  context: CanvasRenderingContext2D,
  source: LoadedImageSource,
  crop: Rect,
  { x, y, width, height }: Rect
) {
  context.fillStyle = "#fff"
  context.fillRect(x, y, width, height)
  context.drawImage(
    source.image,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    x,
    y,
    width,
    height
  )
}

export function paintSheet(
  context: CanvasRenderingContext2D,
  size: Size,
  paper: Size,
  photos: Rect[],
  source: LoadedImageSource,
  crop: Rect
) {
  const scaleX = size.width / paper.width
  const scaleY = size.height / paper.height
  context.fillStyle = "#fff"
  context.fillRect(0, 0, size.width, size.height)
  context.strokeStyle = "#b4b4b4"
  for (const rect of photos) {
    const x = rect.x * scaleX
    const y = rect.y * scaleY
    const width = rect.width * scaleX
    const height = rect.height * scaleY
    paintPhoto(context, source, crop, { x, y, width, height })
    context.strokeRect(x, y, width, height)
  }
}

function canvasFor(size: Size) {
  const canvas = document.createElement("canvas")
  canvas.width = printPixels(size.width)
  canvas.height = printPixels(size.height)
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Canvas unavailable")
  context.imageSmoothingQuality = "high"
  return { canvas, context }
}

async function encodeJpeg(canvas: HTMLCanvasElement) {
  const blob = await canvasBlob(canvas, "image/jpeg", 0.95)
  if (!blob || blob.type !== "image/jpeg") throw new Error("JPEG unavailable")

  // Canvas exports default to 96 DPI. Set the JFIF density of the 300 PPI image.
  const header = new Uint8Array([
    0xff,
    0xe0,
    0,
    16,
    0x4a,
    0x46,
    0x49,
    0x46,
    0,
    1,
    1,
    1,
    PPI >> 8,
    PPI & 0xff,
    PPI >> 8,
    PPI & 0xff,
    0,
    0,
  ])
  const original = new Uint8Array(await blob.slice(2, 20).arrayBuffer())
  const startsWithJfif =
    original[0] === 0xff &&
    original[1] === 0xe0 &&
    header.subarray(4, 9).every((byte, index) => original[index + 4] === byte)
  const offset = startsWithJfif ? 4 + (original[2]! << 8) + original[3]! : 2
  return new Blob([blob.slice(0, 2), header, blob.slice(offset)], {
    type: "image/jpeg",
  })
}

export function photoJpeg(source: LoadedImageSource, crop: Rect, photo: Size) {
  const { canvas, context } = canvasFor(photo)
  paintPhoto(context, source, crop, {
    x: 0,
    y: 0,
    width: canvas.width,
    height: canvas.height,
  })
  return encodeJpeg(canvas)
}

export function sheetJpeg(
  source: LoadedImageSource,
  crop: Rect,
  paper: Size,
  photos: Rect[]
) {
  const { canvas, context } = canvasFor(paper)
  paintSheet(context, canvas, paper, photos, source, crop)
  return encodeJpeg(canvas)
}

export async function sheetPdf(
  jpeg: Blob,
  paper: Size,
  photos: Rect[]
): Promise<Blob> {
  const { PDFDocument, PrintScaling, rgb } = await import("pdf-lib")
  const pdf = await PDFDocument.create()
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const image = await pdf.embedJpg(await jpeg.arrayBuffer())
  const page = pdf.addPage([points(paper.width), points(paper.height)])
  for (const rect of photos) {
    const box = {
      x: points(rect.x),
      y: points(paper.height - rect.y - rect.height),
      width: points(rect.width),
      height: points(rect.height),
    }
    page.drawImage(image, box)
    page.drawRectangle({
      ...box,
      borderColor: rgb(0.7, 0.7, 0.7),
      borderWidth: 0.25,
    })
  }
  return new Blob([new Uint8Array(await pdf.save())], {
    type: "application/pdf",
  })
}
