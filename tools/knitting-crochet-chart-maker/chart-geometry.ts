import { readsFromRight, symbols, type Mode, type Pattern } from "./pattern"

export const SIDE_GUTTER = 1.4

type Panel = { x: number; y: number; width: number; height: number }

export function rowLabels(
  pattern: Pattern,
  { y, width, height }: Pick<Panel, "y" | "width" | "height">
) {
  return Array.from({ length: height }, (_, visualRow) => {
    const row = pattern.height - y - visualRow
    const isRight = readsFromRight(row, pattern.inRound)
    return {
      row,
      x: isRight ? width + SIDE_GUTTER / 2 : -SIDE_GUTTER / 2,
      y: visualRow + 0.5,
    }
  })
}

const GLYPH_PAINT = {
  outline: { fill: "none", stroke: "#25303a" },
  solid: { fill: "#25303a", stroke: "none" },
  shade: { fill: "#778287", stroke: "none" },
}

export function glyphAttributes(mode: Mode, index: number) {
  const { glyph, paint } = symbols(mode)[index]!
  return {
    d: glyph,
    ...GLYPH_PAINT[paint],
    strokeWidth: 0.085,
    strokeLinecap: "round" as const,
  }
}

export function chartPanels(pattern: Pattern) {
  const panels: Panel[] = []
  const columns = 33
  const rows = 40
  for (let bottom = pattern.height; bottom > 0; bottom -= rows) {
    for (let right = pattern.width; right > 0; right -= columns) {
      const width = Math.min(columns, right)
      const height = Math.min(rows, bottom)
      panels.push({ x: right - width, y: bottom - height, width, height })
    }
  }
  return panels
}
