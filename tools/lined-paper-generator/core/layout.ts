export const spacing = {
  "6": 6,
  "7": 7,
  "8": 8,
  "10": 10,
  "12": 12,
  "15": 15,
  narrow: 25.4 / 4,
  college: (25.4 * 9) / 32,
  wide: (25.4 * 11) / 32,
}
export type Settings = {
  paper: "a4" | "letter"
  style: "plain" | "left" | "right" | "practice"
  spacing: keyof typeof spacing
  color: "blue" | "gray"
}
type Ink = [number, number, number]
type Line = {
  x1: number
  y1: number
  x2: number
  y2: number
  ink: Ink
  dashed?: boolean
}

export const dash = [2, 1.5]
export function layout(settings: Settings) {
  const { paper, style, color } = settings
  const [width, height] =
    paper === "a4" ? ([210, 297] as const) : ([215.9, 279.4] as const)
  const step = spacing[settings.spacing]
  const practice = style === "practice"
  const ink: Ink = color === "blue" ? [108, 161, 211] : [159, 159, 159]
  const lines: Line[] = []
  const top = 24
  const edge = 12
  const pitch = practice ? step * 1.5 : step
  // A complete practice band needs space for ascenders and descenders.
  const count = Math.floor((height - edge - top) / pitch) + (practice ? 0 : 1)
  for (let i = 0; i < count; i++) {
    const y = top + i * pitch
    const rule = { x1: edge, y1: y, x2: width - edge, y2: y, ink }
    lines.push(rule)
    if (practice) {
      const middle = y + step / 2
      lines.push(
        { ...rule, y1: middle, y2: middle, dashed: true },
        { ...rule, y1: y + step, y2: y + step }
      )
    }
  }
  if (style === "left" || style === "right") {
    const x = style === "left" ? 32 : width - 32
    lines.push({
      x1: x,
      x2: x,
      y1: edge,
      y2: height - edge,
      ink: color === "blue" ? [214, 104, 114] : [115, 115, 115],
    })
  }
  return { width, height, lines, count }
}
