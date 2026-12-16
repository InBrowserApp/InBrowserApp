import { PDFDocument, rgb } from "pdf-lib"
import type { Grid } from "./grid"

const pt = 72 / 25.4

export async function createPaper(grid: Grid, title: string) {
  const { width, height, xs, ys, ink, lines, radius } = grid
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  const page = pdf.addPage([width * pt, height * pt])
  const color = rgb(ink[0] / 255, ink[1] / 255, ink[2] / 255)
  // The preview starts at the top left. PDF coordinates start at the bottom left.
  const point = (x: number, y: number) => ({ x: x * pt, y: (height - y) * pt })
  for (const line of lines)
    page.drawLine({
      start: point(line.x1, line.y1),
      end: point(line.x2, line.y2),
      color,
      thickness: line.weight * pt,
    })
  if (!lines.length) {
    for (const x of xs)
      for (const y of ys)
        page.drawCircle({ ...point(x, y), color, size: radius * pt })
  }
  return (await pdf.save()).slice()
}
