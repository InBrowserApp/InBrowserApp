export type Size = { width: number; height: number }
export type Rect = Size & { x: number; y: number }
export type Framing = { x: number; y: number; zoom: number }

export const INITIAL_FRAMING: Framing = { x: 0.5, y: 0.5, zoom: 1 }
export const PHOTO_PRESETS = {
  "25x35": { width: 25, height: 35 },
  "30x40": { width: 30, height: 40 },
  "33x48": { width: 33, height: 48 },
  "35x45": { width: 35, height: 45 },
  "40x60": { width: 40, height: 60 },
  "50x70": { width: 50, height: 70 },
  "2x2": { width: 50.8, height: 50.8 },
} satisfies Record<string, Size>

export const PAPERS = {
  photo: { width: 101.6, height: 152.4 },
  a4: { width: 210, height: 297 },
  letter: { width: 215.9, height: 279.4 },
} satisfies Record<string, Size>

export const MIN_MM = 10
export const MAX_MM = 150
export const PPI = 300
const MM_PER_INCH = 25.4
const PAGE_MARGIN = 5
const PHOTO_GAP = 2

export function validSize({ width, height }: Size) {
  return (
    width >= MIN_MM && width <= MAX_MM && height >= MIN_MM && height <= MAX_MM
  )
}

export function printPixels(mm: number) {
  return Math.round((mm * PPI) / MM_PER_INCH)
}

export function points(mm: number) {
  return (mm * 72) / MM_PER_INCH
}

const clamp = (value: number, max: number) => Math.min(Math.max(0, value), max)

export function cropRect(source: Size, photo: Size, frame: Framing): Rect {
  const ratio = photo.width / photo.height
  const width = Math.min(source.width, source.height * ratio) / frame.zoom
  const height = width / ratio
  return {
    x: clamp(frame.x * source.width - width / 2, source.width - width),
    y: clamp(frame.y * source.height - height / 2, source.height - height),
    width,
    height,
  }
}

export function shiftFraming(
  source: Size,
  photo: Size,
  frame: Framing,
  x: number,
  y: number
): Framing {
  const crop = cropRect(source, photo, frame)
  const left = clamp(crop.x - x * crop.width, source.width - crop.width)
  const top = clamp(crop.y - y * crop.height, source.height - crop.height)
  return {
    x: (left + crop.width / 2) / source.width,
    y: (top + crop.height / 2) / source.height,
    zoom: frame.zoom,
  }
}

function tiles(available: number, item: number) {
  return Math.floor(
    (available - 2 * PAGE_MARGIN + PHOTO_GAP + 1e-8) / (item + PHOTO_GAP)
  )
}

export function printSheet(photo: Size, paper: Size) {
  const columns = tiles(paper.width, photo.width)
  const rows = tiles(paper.height, photo.height)
  if (columns < 1 || rows < 1) return []
  const left =
    (paper.width - columns * photo.width - (columns - 1) * PHOTO_GAP) / 2
  const top = (paper.height - rows * photo.height - (rows - 1) * PHOTO_GAP) / 2

  return Array.from({ length: rows * columns }, (_, index): Rect => ({
    x: left + (index % columns) * (photo.width + PHOTO_GAP),
    y: top + Math.floor(index / columns) * (photo.height + PHOTO_GAP),
    ...photo,
  }))
}
