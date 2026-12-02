import { readsFromRight, symbols, type Pattern } from "./pattern"

export const SIDE_GUTTER = 1.4

type Panel = { x: number; y: number; width: number; height: number }

export function rowLabels(pattern: Pattern, { y, width, height }: Panel) {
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

export function glyphAttributes(mode: Pattern["mode"], index: number) {
  const glyph = symbols(mode)[index]!.glyph
  const fill =
    mode === "filet" || index === 1 || index === 5
      ? index === 5
        ? "#778287"
        : "#25303a"
      : "none"
  return {
    d: glyph,
    fill,
    stroke: fill === "none" ? "#25303a" : "none",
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
