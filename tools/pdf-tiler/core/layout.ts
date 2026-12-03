const POINTS_PER_MM = 72 / 25.4
const POINT_EPSILON = 1e-7

export const paperSizes = {
  A0: [841, 1189],
  A1: [594, 841],
  A2: [420, 594],
  A3: [297, 420],
  A4: [210, 297],
  A5: [148, 210],
  A6: [105, 148],
  "ISO B4": [250, 353],
  "ISO B5": [176, 250],
  "JIS B4": [257, 364],
  "JIS B5": [182, 257],
  "US Letter": [215.9, 279.4],
  "US Legal": [215.9, 355.6],
  Tabloid: [279.4, 431.8],
} as const

export type Size = { width: number; height: number }

export type Settings = {
  paper: keyof typeof paperSizes | "custom"
  orientation: "portrait" | "landscape"
  width: string
  height: string
  margin: string
  overlap: string
  marks: boolean
  labels: boolean
  calibration: boolean
}

export const defaults: Settings = {
  paper: "A4",
  orientation: "portrait",
  width: "210",
  height: "297",
  margin: "5",
  overlap: "10",
  marks: true,
  labels: true,
  calibration: true,
}

type Sheet = Size & {
  margin: number
  inset: number
  content: Size
  step: Size
}

export type Grid = { columns: number; rows: number; sheets: number }

export type Layout =
  | { error: "invalidSettings" | "tooManySheets" }
  | { sheet: Sheet; grids: Grid[]; total: number }

export function toPoints(mm: number) {
  return (mm / 25.4) * 72
}

export function toMillimeters(points: number) {
  return points / POINTS_PER_MM
}

export function buildLayout(pages: Size[], settings: Settings): Layout {
  const [widthMm, heightMm] =
    settings.paper === "custom"
      ? [Number(settings.width), Number(settings.height)]
      : paperSizes[settings.paper]
  const swap =
    settings.paper !== "custom" && settings.orientation === "landscape"
  const width = toPoints(swap ? heightMm : widthMm)
  const height = toPoints(swap ? widthMm : heightMm)
  const margin = toPoints(
    settings.margin === "" ? NaN : Number(settings.margin)
  )
  const overlap = toPoints(
    settings.overlap === "" ? NaN : Number(settings.overlap)
  )
  // Keep marks and labels inside the area the printer can actually reach.
  const inset = margin + toPoints(settings.labels ? 5 : settings.marks ? 3 : 0)
  const content = { width: width - 2 * inset, height: height - 2 * inset }

  if (
    ![width, height, margin, overlap].every(Number.isFinite) ||
    width > 14400 ||
    height > 14400 ||
    margin < 0 ||
    overlap < 0 ||
    Math.min(content.width, content.height) - overlap <= POINT_EPSILON
  ) {
    return { error: "invalidSettings" }
  }

  const step = {
    width: content.width - overlap,
    height: content.height - overlap,
  }
  const sheet = { width, height, margin, inset, content, step }
  const grids = pages.map((page) => {
    const columns = tileCount(page.width, content.width, step.width)
    const rows = tileCount(page.height, content.height, step.height)
    return { columns, rows, sheets: columns * rows }
  })
  const total = grids.reduce(
    (sum, grid) => sum + grid.sheets,
    Number(settings.calibration)
  )
  if (total > 2000) return { error: "tooManySheets" }
  return { sheet, grids, total }
}

function tileCount(length: number, printable: number, step: number) {
  // Avoid adding a sheet for floating-point rounding at an exact seam.
  return 1 + Math.ceil(Math.max(0, length - printable - POINT_EPSILON) / step)
}
