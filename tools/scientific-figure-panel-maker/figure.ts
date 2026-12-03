export type Calibration = {
  enabled: boolean
  pixels: string
  distance: string
  unit: string
  length: string
}

export const emptyCalibration: Calibration = {
  enabled: false,
  pixels: "",
  distance: "",
  unit: "µm",
  length: "",
}

export type Panel = {
  id: number
  name: string
  src: string
  width: number
  height: number
  calibration?: Calibration
}

export const figureWidth = 900
export const barInset = 15

const margin = 24
const labelHeight = 31

function letterFor(index: number): string {
  const character = String.fromCharCode(65 + (index % 26))
  return index < 26
    ? character
    : letterFor(Math.floor(index / 26) - 1) + character
}

type ScaleBar =
  | { issue: "scaleIncomplete" | "barTooLong" }
  | { width: number; length: number; unit: string }

function calibratedBar(
  calibration: Calibration | undefined,
  scale: number,
  imageWidth: number
): ScaleBar | undefined {
  if (!calibration?.enabled) return
  const { pixels, distance, length, unit } = calibration
  const reference = Number(pixels)
  const actual = Number(distance)
  const bar = Number(length)
  if (
    !unit.trim() ||
    [reference, actual, bar].some(
      (value) => value <= 0 || !Number.isFinite(value)
    )
  ) {
    return { issue: "scaleIncomplete" }
  }
  const width = ((reference * bar) / actual) * scale
  if (width - imageWidth > imageWidth * Number.EPSILON * 8) {
    return { issue: "barTooLong" }
  }
  return { width: Math.min(width, imageWidth), length: bar, unit: unit.trim() }
}

export function arrangeFigure(
  panels: Panel[],
  preferredColumns: number,
  gap: number
) {
  const columns = Math.min(preferredColumns, Math.max(panels.length, 1))
  const cellWidth = (figureWidth - margin * 2 - (columns - 1) * gap) / columns
  const imageSlot = cellWidth * 0.75
  const groupHeight = imageSlot + labelHeight
  const rows = Math.ceil(panels.length / columns)
  const height = margin * 2 + rows * groupHeight + Math.max(0, rows - 1) * gap
  const tiles = panels.map((panel, index) => {
    const x = margin + (index % columns) * (cellWidth + gap)
    const y = margin + Math.floor(index / columns) * (groupHeight + gap)
    const scale = Math.min(cellWidth / panel.width, imageSlot / panel.height)
    const width = panel.width * scale
    const height = panel.height * scale
    return {
      panel,
      letter: letterFor(index),
      labelX: x,
      labelY: y + 23,
      x: x + (cellWidth - width) / 2,
      y: y + labelHeight + (imageSlot - height) / 2,
      width,
      height,
      bar: calibratedBar(panel.calibration, scale, width),
    }
  })
  return { tiles, height, columns }
}

export function reorderPanels(panels: Panel[], id: number, direction: -1 | 1) {
  const from = panels.findIndex((panel) => panel.id === id)
  const to = from + direction
  if (from < 0 || to < 0 || to >= panels.length) return panels
  const next = [...panels]
  next[from] = panels[to]!
  next[to] = panels[from]!
  return next
}
