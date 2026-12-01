type Size = Readonly<{ width: number; height: number }>
type Rect = Size & Readonly<{ x: number; y: number }>
type Paper = "a4" | "letter"
type Orientation = "portrait" | "landscape"
type Grid = "2x3" | "3x4" | "4x5" | "5x6"
type Ordering = "addedOrder" | "filenameOrder"

type Settings = Readonly<{
  paper: Paper
  orientation: Orientation
  grid: Grid
  order: Ordering
  showNames: boolean
}>

interface Cell {
  readonly image: Rect
  readonly captionCenter: number
}

interface Layout {
  readonly paper: Size
  readonly cells: readonly Cell[]
  readonly showNames: boolean
}

const papers: Record<Paper, Size> = {
  a4: { width: 210, height: 297 },
  letter: { width: 215.9, height: 279.4 },
}
const grids: Record<Grid, readonly [columns: number, rows: number]> = {
  "2x3": [2, 3],
  "3x4": [3, 4],
  "4x5": [4, 5],
  "5x6": [5, 6],
}
const defaults: Settings = {
  paper: "a4",
  orientation: "portrait",
  grid: "3x4",
  order: "addedOrder",
  showNames: true,
}
const margin = 10
const gutter = 4
const captionHeight = 5
const mmPerInch = 25.4

function gridSize(grid: Grid, orientation: Orientation) {
  const [columns, rows] = grids[grid]
  return orientation === "landscape"
    ? { columns: rows, rows: columns }
    : { columns, rows }
}

function makeLayout(settings: Omit<Settings, "order">, rtl = false): Layout {
  const size = papers[settings.paper]
  const paper =
    settings.orientation === "landscape"
      ? { width: size.height, height: size.width }
      : size
  const { columns, rows } = gridSize(settings.grid, settings.orientation)
  const width = (paper.width - 2 * margin - (columns - 1) * gutter) / columns
  const height = (paper.height - 2 * margin - (rows - 1) * gutter) / rows
  const imageHeight = height - (settings.showNames ? captionHeight : 0)
  const cells = Array.from({ length: columns * rows }, (_, index): Cell => {
    const lineColumn = index % columns
    const column = rtl ? columns - 1 - lineColumn : lineColumn
    const x = margin + column * (width + gutter)
    const y = margin + Math.floor(index / columns) * (height + gutter)
    return {
      image: { x, y, width, height: imageHeight },
      captionCenter: y + height - captionHeight / 2,
    }
  })

  return { paper, cells, showNames: settings.showNames }
}

function contain(source: Size, rectangle: Rect): Rect {
  const scale = Math.min(
    rectangle.width / source.width,
    rectangle.height / source.height
  )
  const width = source.width * scale
  const height = source.height * scale
  return {
    x: rectangle.x + (rectangle.width - width) / 2,
    y: rectangle.y + (rectangle.height - height) / 2,
    width,
    height,
  }
}

function pageItems<T>(
  items: readonly T[],
  capacity: number,
  page: number
): T[] {
  return items.slice(page * capacity, (page + 1) * capacity)
}

function points(mm: number) {
  return Math.round((mm * 72 * 1e6) / mmPerInch) / 1e6
}

function printPixels({ width, height }: Size) {
  return {
    width: Math.round((width * 300) / mmPerInch),
    height: Math.round((height * 300) / mmPerInch),
  }
}

function previewPixels({ width, height }: Size, edge: number) {
  const scale = edge / Math.max(width, height)
  return {
    width: Math.round(width * scale),
    height: Math.round(height * scale),
  }
}

function caption(
  name: string,
  maxWidth: number,
  measure: (text: string) => number
) {
  const value = name.replace(/\s+/gu, " ").trim()
  if (measure(value) <= maxWidth) return value

  const chars = Array.from(value)
  let start = 0
  let end = chars.length
  while (start < end) {
    const middle = Math.ceil((start + end) / 2)
    if (measure(chars.slice(0, middle).join("") + "…") <= maxWidth)
      start = middle
    else end = middle - 1
  }
  return chars.slice(0, start).join("") + "…"
}

export {
  caption,
  contain,
  defaults,
  gridSize,
  grids,
  makeLayout,
  pageItems,
  points,
  previewPixels,
  printPixels,
}
export type { Grid, Layout, Ordering, Orientation, Paper, Settings, Size }
