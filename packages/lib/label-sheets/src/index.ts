type Geometry = {
  paperWidth: number
  paperHeight: number
  columns: number
  rows: number
  width: number
  height: number
  left: number
  top: number
  pitchX: number
  pitchY: number
}

const inch = 25.4

export const layouts = {
  letter: {
    paperWidth: 8.5 * inch,
    paperHeight: 11 * inch,
    columns: 3,
    rows: 10,
    width: 2.625 * inch,
    height: inch,
    left: 0.1875 * inch,
    top: 0.5 * inch,
    pitchX: 2.75 * inch,
    pitchY: inch,
  },
  a4: {
    paperWidth: 210,
    paperHeight: 297,
    columns: 2,
    rows: 7,
    width: 99.06,
    height: 38.1,
    left: 4.67,
    top: 15.15,
    pitchX: 101.6,
    pitchY: 38.1,
  },
} as const satisfies Record<string, Geometry>

export type Layout = keyof typeof layouts

export function capacity(layout: Layout) {
  const { columns, rows } = layouts[layout]
  return columns * rows
}

export function labelPosition(layout: Layout, slot: number) {
  const { columns, left, top, pitchX, pitchY } = layouts[layout]
  return {
    x: left + (slot % columns) * pitchX,
    y: top + Math.floor(slot / columns) * pitchY,
  }
}
