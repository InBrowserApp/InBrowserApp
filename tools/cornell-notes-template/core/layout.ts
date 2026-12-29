export type Settings = {
  paper: "a4" | "letter"
  style: "lined" | "grid" | "blank"
  side: "left" | "right"
}
type Line = { x1: number; y1: number; x2: number; y2: number }
export function layout({ paper, style, side }: Settings) {
  const [width, height] =
    paper === "a4" ? ([210, 297] as const) : ([215.9, 279.4] as const)
  // Fit whole 5 mm cells inside a centered frame with at least 12 mm margins.
  const left = (width - Math.floor((width - 24) / 5) * 5) / 2
  const top = (height - Math.floor((height - 24) / 5) * 5) / 2
  const right = width - left,
    bottom = height - top
  const start = top + 20,
    end = bottom - 50
  const divider = side === "left" ? left + 55 : right - 55
  const date = side === "left" ? right - 45 : left + 45
  const frame: Line[] = [
    { x1: left, y1: top, x2: right, y2: top },
    { x1: left, y1: bottom, x2: right, y2: bottom },
    { x1: left, y1: top, x2: left, y2: bottom },
    { x1: right, y1: top, x2: right, y2: bottom },
    { x1: left, y1: start, x2: right, y2: start },
    { x1: left, y1: end, x2: right, y2: end },
    { x1: divider, y1: start, x2: divider, y2: end },
    { x1: date, y1: top, x2: date, y2: start },
  ]
  const guides: Line[] = []
  const x1 = side === "left" ? divider : left,
    x2 = side === "left" ? right : divider
  if (style === "grid") {
    for (let x = x1 + 5; x < x2 - 1; x += 5)
      guides.push({ x1: x, y1: start, x2: x, y2: end })
    for (let y = start + 5; y < end - 1; y += 5)
      guides.push({ x1, y1: y, x2, y2: y })
  }
  if (style === "lined") {
    const rows = Math.round((end - start) / 8)
    for (let i = 1; i < rows; i++) {
      const y = start + ((end - start) * i) / rows
      guides.push({ x1: left, y1: y, x2: right, y2: y })
    }
  }
  if (style !== "blank") {
    for (let i = 1; i < 6; i++) {
      const y = end + (50 * i) / 6
      guides.push({ x1: left, y1: y, x2: right, y2: y })
    }
  }
  return { width, height, frame, guides }
}
