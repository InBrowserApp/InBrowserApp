import { PDFDocument, rgb } from "pdf-lib"
import type { Page } from "./layout"

const pt = 72 / 25.4
export async function createPaper(layout: Page, title: string) {
  const { width, height, lines, symbols, scale, weight } = layout
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  const page = pdf.addPage([width * pt, height * pt])
  const point = (x: number, y: number) => ({ x: x * pt, y: (height - y) * pt })
  for (const { x1, y1, x2, y2 } of lines)
    page.drawLine({
      start: point(x1, y1),
      end: point(x2, y2),
      thickness: weight * pt,
      color: rgb(0, 0, 0),
    })
  for (const { x, y, path } of symbols)
    page.drawSvgPath(path, {
      ...point(x, y),
      scale: scale * pt,
      color: rgb(0, 0, 0),
    })
  return (await pdf.save()).slice()
}
