import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"

export const sizes = {
  square: { width: 1080, height: 1080 },
  portrait: { width: 1080, height: 1350 },
  story: { width: 1080, height: 1920 },
  landscape: { width: 1920, height: 1080 },
}
export type Size = typeof sizes.square
export type Frame = Size & { left: number; top: number }
export const centered = { x: 50, y: 50, zoom: 100 }
export type Photo = typeof centered & { image: HTMLCanvasElement; name: string }
const balanced = [[1], [1, 1], [2, 1], [2, 2], [2, 3], [2, 2, 2]]
const featured = [[1], [1, 1], [1, 2], [1, 3], [1, 2, 2], [1, 2, 3]]

// Divide the longer axis into bands, then split each band across the short axis.
// Round shared boundaries instead of accumulating rounded widths.
export function frames(
  { width, height }: Size,
  count: number,
  feature: boolean,
  gap: number
): Frame[] {
  if (!count) return []
  const bands = (feature ? featured : balanced)[count - 1]!
  const horizontal = width >= height
  const long = Math.max(width, height) - gap
  const short = Math.min(width, height) - gap
  const lead =
    feature && count > 1 ? (bands.length === 2 ? 0.6 : 0.5) : 1 / bands.length
  function edge(i: number) {
    if (i === 0) return 0
    if (i === bands.length) return long
    return Math.round(
      long * (lead + ((1 - lead) * (i - 1)) / (bands.length - 1))
    )
  }
  return bands.flatMap((n, i) =>
    Array.from({ length: n }, (_, j) => {
      const a = edge(i) + gap
      const b = Math.round((short * j) / n) + gap
      const w = edge(i + 1) - a
      const h = Math.round((short * (j + 1)) / n) - b
      return horizontal
        ? { left: a, top: b, width: w, height: h }
        : { left: b, top: a, width: h, height: w }
    })
  )
}

export function crop({ image, x, y, zoom }: Photo, frame: Frame) {
  const scale =
    (Math.max(frame.width / image.width, frame.height / image.height) * zoom) /
    100
  const width = frame.width / scale
  const height = frame.height / scale
  const dx = Math.max(0, image.width - width)
  const dy = Math.max(0, image.height - height)
  return {
    left: (dx * x) / 100,
    top: (dy * y) / 100,
    width,
    height,
    travelX: dx * scale > 0.001 ? dx * scale : 0,
    travelY: dy * scale > 0.001 ? dy * scale : 0,
  }
}
export function paint(
  canvas: HTMLCanvasElement,
  photos: Photo[],
  cells: Frame[],
  background: string
) {
  const ctx = canvas.getContext("2d")!
  ctx.fillStyle = background
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  photos.forEach((photo, i) => {
    const cell = cells[i]!
    const source = crop(photo, cell)
    ctx.drawImage(
      photo.image,
      source.left,
      source.top,
      source.width,
      source.height,
      cell.left,
      cell.top,
      cell.width,
      cell.height
    )
  })
}

function fits({ width, height }: Size) {
  return width <= 8192 && height <= 8192 && width * height <= 24_000_000
}
export async function prepare(file: File): Promise<Photo> {
  if (file.size > 20 * 1024 * 1024) throw new Error("Image too large")
  const source = await loadStillPhotoSource(file, undefined, fits)
  try {
    if (!fits(source)) throw new Error("Image too large")
    const image = document.createElement("canvas")
    const ratio = Math.min(1, 2048 / Math.max(source.width, source.height))
    image.width = Math.max(1, Math.round(source.width * ratio))
    image.height = Math.max(1, Math.round(source.height * ratio))
    const ctx = image.getContext("2d")!
    ctx.imageSmoothingQuality = "high"
    ctx.drawImage(source.image, 0, 0, image.width, image.height)
    return { image, name: file.name, ...centered }
  } finally {
    source.cleanup?.()
  }
}
