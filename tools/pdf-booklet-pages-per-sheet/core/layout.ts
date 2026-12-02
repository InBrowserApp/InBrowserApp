export type Paper = "A4" | "A3" | "letter"
export type Orientation = "portrait" | "landscape"
export type PagesPerSheet = 2 | 4 | 6 | 9
export type Binding = "leftBinding" | "rightBinding"
export type PageOrder = "leftToRight" | "rightToLeft"
export type PointSize = { width: number; height: number }
export type Frame = PointSize & { x: number; y: number }
export type Settings = { paper: Paper; margin: number } & (
  | { mode: "booklet"; binding: Binding }
  | {
      mode: "multiple"
      orientation: Orientation
      pagesPerSheet: PagesPerSheet
      order: PageOrder
    }
)
type Page = number | undefined
type Sheet = { front: Page[]; back?: Page[] }
export type PrintPlan = PointSize & { frames: Frame[]; sheets: Sheet[] }

export const pointsPerMillimeter = 72 / 25.4
const paperSize: Record<Paper, PointSize> = {
  A4: { width: 210 * pointsPerMillimeter, height: 297 * pointsPerMillimeter },
  A3: { width: 297 * pointsPerMillimeter, height: 420 * pointsPerMillimeter },
  letter: { width: 612, height: 792 },
}
const horizontalGrid: Record<PagesPerSheet, [number, number]> = {
  2: [2, 1],
  4: [2, 2],
  6: [3, 2],
  9: [3, 3],
}

export function planPrinting(
  pageCount: number,
  settings: Settings
): PrintPlan | undefined {
  const portrait =
    settings.mode === "multiple" && settings.orientation === "portrait"
  const paper = paperSize[settings.paper]
  const width = portrait ? paper.width : paper.height
  const height = portrait ? paper.height : paper.width
  const [across, down] =
    settings.mode === "booklet"
      ? [2, 1]
      : horizontalGrid[settings.pagesPerSheet]
  const columns = portrait ? down : across
  const rows = portrait ? across : down
  const cellWidth = width / columns
  const cellHeight = height / rows
  const { margin } = settings
  const frameWidth = cellWidth - margin * 2
  const frameHeight = cellHeight - margin * 2
  if (frameWidth <= 0 || frameHeight <= 0) return undefined
  const frames = Array.from({ length: columns * rows }, (_, index) => ({
    x: (index % columns) * cellWidth + margin,
    y: Math.floor(index / columns) * cellHeight + margin,
    width: frameWidth,
    height: frameHeight,
  }))
  const pageAt = (number: number) => (number <= pageCount ? number : undefined)
  let sheets: Sheet[]
  if (settings.mode === "booklet") {
    const count = Math.ceil(pageCount / 4)
    const last = count * 4
    const pair = (left: number, right: number) =>
      (settings.binding === "leftBinding" ? [left, right] : [right, left]).map(
        pageAt
      )
    sheets = Array.from({ length: count }, (_, sheet) => ({
      front: pair(last - sheet * 2, 1 + sheet * 2),
      back: pair(2 + sheet * 2, last - 1 - sheet * 2),
    }))
  } else {
    const count = Math.ceil(pageCount / settings.pagesPerSheet)
    sheets = Array.from({ length: count }, (_, sheet) => ({
      front: frames.map((_, index) => {
        const column = index % columns
        const order =
          settings.order === "leftToRight" ? column : columns - 1 - column
        return pageAt(
          sheet * settings.pagesPerSheet + index - column + order + 1
        )
      }),
    }))
  }
  return { width, height, frames, sheets }
}

export function fitFrame(frame: Frame, page: PointSize): Frame {
  const ratio = Math.min(frame.width / page.width, frame.height / page.height)
  const width = page.width * ratio
  const height = page.height * ratio
  return {
    x: frame.x + (frame.width - width) / 2,
    y: frame.y + (frame.height - height) / 2,
    width,
    height,
  }
}

export function pdfPlacement(
  frame: Frame,
  size: PointSize,
  rotation: number,
  sheetHeight: number
) {
  const angle = ((rotation % 360) + 360) % 360
  const turned = angle === 90 || angle === 270
  const page = fitFrame(
    frame,
    turned ? { width: size.height, height: size.width } : size
  )
  const x = page.x
  const y = sheetHeight - page.y - page.height
  switch (angle) {
    case 90:
      return {
        x,
        y: y + page.height,
        width: page.height,
        height: page.width,
        angle: -90,
      }
    case 180:
      return {
        x: x + page.width,
        y: y + page.height,
        width: page.width,
        height: page.height,
        angle: 180,
      }
    case 270:
      return {
        x: x + page.width,
        y,
        width: page.height,
        height: page.width,
        angle: 90,
      }
    default:
      return { x, y, width: page.width, height: page.height, angle: 0 }
  }
}
