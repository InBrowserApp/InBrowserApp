import {
  canvasBlob,
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"

export async function openImage(file?: File) {
  if (!file) {
    // NPS / Alessandra Puig-Santana, public domain.
    // https://commons.wikimedia.org/wiki/File:Sunsets_in_Joshua_Tree_(49867901701).jpg
    const response = await fetch(
      new URL("../assets/sample.jpg", import.meta.url)
    )
    file = new File([await response.blob()], "sunset.jpg", {
      type: "image/jpeg",
    })
  }
  const source = await loadStillPhotoSource(file)
  if (source.width * source.height > 24000000) {
    source.cleanup?.()
    throw new Error("Image too large")
  }
  return { source, filename: file.name.replace(/\.[^.]+$/, "") || "image" }
}

type Dimensions = { width: number; height: number }
export function crop(
  { width, height }: Dimensions,
  zoom = 100,
  cx = width / 2,
  cy = height / 2
) {
  const size = Math.max(1, Math.round((Math.min(width, height) * 100) / zoom))
  // Keep fractional origins between zoom steps. Snap only when sampling pixels.
  const edge = (center: number, limit: number) =>
    Math.min(limit - size, Math.max(0, center - size / 2))
  return { x: edge(cx, width), y: edge(cy, height), size, zoom }
}
export type Crop = ReturnType<typeof crop>

export function paint(
  canvas: HTMLCanvasElement,
  source: LoadedImageSource,
  area: Crop,
  side: number
) {
  // Reset the clip and clear transparent pixels on every draw.
  canvas.width = side
  if (canvas.height !== side) canvas.height = side
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("Canvas unavailable")
  ctx.beginPath()
  ctx.arc(side / 2, side / 2, side / 2, 0, Math.PI * 2)
  ctx.clip()
  ctx.imageSmoothingQuality = "high"
  ctx.drawImage(
    source.image,
    Math.round(area.x),
    Math.round(area.y),
    area.size,
    area.size,
    0,
    0,
    side,
    side
  )
}

export async function exportPng(source: LoadedImageSource, area: Crop) {
  const canvas = document.createElement("canvas")
  try {
    paint(canvas, source, area, area.size)
    const blob = await canvasBlob(canvas, "image/png", 1)
    if (!blob) throw new Error("PNG unavailable")
    return blob
  } finally {
    canvas.width = 0
  }
}
