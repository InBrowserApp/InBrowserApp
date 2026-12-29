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
  const margin = (size: number) => (size - Math.floor((size - 24) / 5) * 5) / 2
  const left = margin(width)
  const top = margin(height)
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
  function addRows(from: number, to: number, count: number) {
    for (let i = 1; i < count; i++) {
      const y = from + ((to - from) * i) / count
      guides.push({ x1: left, y1: y, x2: right, y2: y })
    }
  }
  if (style === "grid") {
    const x1 = side === "left" ? divider : left
    const x2 = side === "left" ? right : divider
    const columns = Math.round((x2 - x1) / 5)
    const rows = Math.round((end - start) / 5)
    for (let i = 1; i < columns; i++) {
      const x = x1 + 5 * i
      guides.push({ x1: x, y1: start, x2: x, y2: end })
    }
    for (let i = 1; i < rows; i++) {
      const y = start + 5 * i
      guides.push({ x1, y1: y, x2, y2: y })
    }
  }
  if (style === "lined") addRows(start, end, Math.round((end - start) / 8))
  if (style !== "blank") addRows(end, bottom, 6)
  return { width, height, frame, guides }
}
