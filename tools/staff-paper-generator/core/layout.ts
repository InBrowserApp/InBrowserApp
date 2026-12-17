export type Settings = {
  paper: "a4" | "letter"
  style: "plain" | "treble" | "bass" | "piano" | "tab"
  spacing: "1.5" | "2" | "3"
  bars: "0" | "2" | "3" | "4" | "6" | "8"
}
export const defaults: Settings = {
  paper: "a4",
  style: "plain",
  spacing: "2",
  bars: "0",
}

// Original outlines in tenths of a staff space. The top line is y = 0.
const treble = `M14 36
 C4 32 8 19 16 19 C30 19 30 42 14 42
 C6 42 0 36 0 28 C0 13 23 6 19 -9
 C17 -17 9 -6 11 6 L19 48
 C21 60 4 60 5 51 C6 45 14 47 13 52
 C13 54 11 55 9 55 C13 58 19 54 17.5 48
 L9 5 C7 -6 10 -16 16 -20
 C20 -18 22 -12 22 -7 C22 10 3 16 3 30
 C3 43 24 44 23 31 C22 19 5 25 14 36 Z`
const bass = `M1 12 C0 -4 24 -6 24 10
 C24 22 10 29 0 33 C15 24 18 16 18 9
 C18 -1 5 -1 3 9 C9 5 13 15 7 17 C4 18 1 16 1 12 Z
 M28 5 C28 2 32 2 32 5 C32 8 28 8 28 5 Z
 M28 15 C28 12 32 12 32 15 C32 18 28 18 28 15 Z`
const brace = `M0 0 C-15 22 11 50 -10 70 C11 90 -15 118 0 140
 C-9 115 17 90 -7 70 C17 50 -9 25 0 0 Z`

export function layout({ paper, style, spacing, bars }: Settings) {
  const [width, height] =
    paper === "a4" ? ([210, 297] as const) : ([215.9, 279.4] as const)
  const gap = Number(spacing)
  const piano = style === "piano"
  const count =
    ({ "1.5": 12, "2": 10, "3": 6 } as const)[spacing] / (piano ? 2 : 1)
  const left = piano ? 18 : 14
  const right = width - 14
  const lineCount = style === "tab" ? 6 : 5
  const rowHeight = (lineCount - 1 + (piano ? 10 : 0)) * gap
  const measures = Number(bars)
  const start = left + (style === "plain" || style === "tab" ? 0 : 5 * gap)
  const step = (height - 34 - rowHeight) / (count - 1)
  const lines: { x1: number; y1: number; x2: number; y2: number }[] = []
  const symbols: { x: number; y: number; path: string }[] = []
  for (let i = 0; i < count; i++) {
    const top = 17 + i * step
    function staff(y: number, clef: Settings["style"]) {
      for (let j = 0; j < lineCount; j++) {
        const line = y + j * gap
        lines.push({ x1: left, y1: line, x2: right, y2: line })
      }
      if (clef === "treble" || clef === "bass")
        symbols.push({
          x: left + gap,
          y,
          path: clef === "treble" ? treble : bass,
        })
    }
    staff(top, piano ? "treble" : style)
    function vertical(x: number) {
      lines.push({ x1: x, y1: top, x2: x, y2: top + rowHeight })
    }
    if (piano) {
      staff(top + 10 * gap, "bass")
      vertical(left)
      symbols.push({ x: left - 0.6 * gap, y: top, path: brace })
    }
    for (let j = 1; j <= measures; j++)
      vertical(start + ((right - start) * j) / measures)
  }
  return {
    width,
    height,
    count,
    lines,
    symbols,
    scale: gap / 10,
    weight: gap * 0.1,
  }
}
export type Page = ReturnType<typeof layout>
