import {
  canvasBlob,
  loadImageSource,
  loadStillPhotoSource,
} from "@workspace/raster-image/browser-canvas"
import {
  caption,
  contain,
  pageItems,
  points,
  previewPixels,
  printPixels,
  type Layout,
  type Size,
} from "./core/layout"

type Photo = Readonly<{
  id: number
  file: File
  thumbnail: File
  size: Size
}>

function canvasFor({ width, height }: Size) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d", { alpha: false })
  if (!context) throw new Error("Canvas unavailable")
  context.imageSmoothingQuality = "high"
  context.fillStyle = "#ffffff"
  context.fillRect(0, 0, width, height)
  return { canvas, context }
}

function releaseCanvas(canvas: HTMLCanvasElement) {
  canvas.width = 0
  canvas.height = 0
}

async function readPhoto(file: File, id: number): Promise<Photo> {
  const source = await loadStillPhotoSource(file)
  const size = { width: source.width, height: source.height }
  try {
    const canvasSize =
      Math.max(size.width, size.height) > 420 ? previewPixels(size, 420) : size
    const { canvas, context } = canvasFor({
      width: Math.max(1, canvasSize.width),
      height: Math.max(1, canvasSize.height),
    })
    try {
      context.drawImage(source.image, 0, 0, canvas.width, canvas.height)
      const jpeg = await canvasBlob(canvas, "image/jpeg", 0.9)
      if (!jpeg || jpeg.type !== "image/jpeg")
        throw new Error("Thumbnail unavailable")
      return {
        id,
        file,
        size,
        thumbnail: new File([jpeg], file.name, { type: jpeg.type }),
      }
    } finally {
      releaseCanvas(canvas)
    }
  } finally {
    source.cleanup?.()
  }
}

async function renderPage(
  layout: Layout,
  photos: readonly Photo[],
  preview: boolean,
  type: "image/jpeg" | "image/png",
  signal?: AbortSignal
) {
  const size = preview
    ? previewPixels(layout.paper, 900)
    : printPixels(layout.paper)
  const { canvas, context } = canvasFor(size)
  try {
    context.setTransform(
      size.width / layout.paper.width,
      0,
      0,
      size.height / layout.paper.height,
      0,
      0
    )
    context.fillStyle = "#202124"
    context.font = "2.8px system-ui, sans-serif"
    context.textAlign = "center"
    context.textBaseline = "middle"

    for (const [index, photo] of photos.entries()) {
      signal?.throwIfAborted()
      const source = await loadImageSource(
        preview ? photo.thumbnail : photo.file
      )
      const cell = layout.cells[index]!
      try {
        signal?.throwIfAborted()
        const image = contain(photo.size, cell.image)
        context.drawImage(
          source.image,
          image.x,
          image.y,
          image.width,
          image.height
        )
      } finally {
        source.cleanup?.()
      }

      if (layout.showNames) {
        const initial = photo.file.name.match(/\p{L}/u)?.[0] ?? ""
        context.direction = /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(
          initial
        )
          ? "rtl"
          : "ltr"
        const name = caption(
          photo.file.name,
          cell.image.width,
          (text) => context.measureText(text).width
        )
        context.fillText(
          name,
          cell.image.x + cell.image.width / 2,
          cell.captionCenter
        )
      }
    }
    signal?.throwIfAborted()
    const blob = await canvasBlob(canvas, type, 0.94)
    if (!blob || blob.type !== type) throw new Error("Page unavailable")
    return blob
  } finally {
    releaseCanvas(canvas)
  }
}

function previewSheet(
  layout: Layout,
  photos: readonly Photo[],
  signal: AbortSignal
) {
  return renderPage(layout, photos, true, "image/jpeg", signal)
}

function sheetPng(layout: Layout, photos: readonly Photo[]) {
  return renderPage(layout, photos, false, "image/png")
}

async function sheetsPdf(layout: Layout, photos: readonly Photo[]) {
  const { PDFDocument, PrintScaling } = await import("pdf-lib")
  const pdf = await PDFDocument.create()
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const { width, height } = layout.paper
  const capacity = layout.cells.length
  for (let index = 0; index < Math.ceil(photos.length / capacity); index++) {
    const jpeg = await renderPage(
      layout,
      pageItems(photos, capacity, index),
      false,
      "image/jpeg"
    )
    const image = await pdf.embedJpg(await jpeg.arrayBuffer())
    const page = pdf.addPage([points(width), points(height)])
    page.drawImage(image, {
      x: 0,
      y: 0,
      width: points(width),
      height: points(height),
    })
  }
  return new Blob([new Uint8Array(await pdf.save())], {
    type: "application/pdf",
  })
}

export { previewSheet, readPhoto, sheetPng, sheetsPdf }
export type { Photo }
