import { PDFDocument, PrintScaling, rgb } from "pdf-lib"
import type { Sheet } from "./layout"

const pt = 72 / 25.4

export async function createPaper(sheet: Sheet, title: string) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const { width, height, ink, lines, dots, radius } = sheet
  const page = pdf.addPage([width * pt, height * pt])
  const color = rgb(ink[0] / 255, ink[1] / 255, ink[2] / 255)
  const point = ({ x, y }: { x: number; y: number }) => ({
    x: x * pt,
    y: (height - y) * pt,
  })
  for (const { start, end, weight } of lines) {
    page.drawLine({
      start: point(start),
      end: point(end),
      color,
      thickness: weight * pt,
    })
  }
  for (const dot of dots) {
    page.drawCircle({ ...point(dot), size: radius * pt, color })
  }
  return (await pdf.save()).slice()
}
