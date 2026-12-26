import { PDFDocument, PrintScaling, StandardFonts, grayscale } from "pdf-lib"
import { dotRadius, labelSize, type Sheet } from "./layout"

const pt = 72 / 25.4
export async function createWorksheet(sheet: Sheet, title: string) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const { width, height, lines, labels, dots } = sheet
  const page = pdf.addPage([width * pt, height * pt])
  const point = (x: number, y: number) => ({ x: x * pt, y: (height - y) * pt })
  const ink = grayscale(0.32)
  for (const { x1, y1, x2, y2, weight } of lines) {
    page.drawLine({
      start: point(x1, y1),
      end: point(x2, y2),
      thickness: weight * pt,
      color: ink,
    })
  }
  for (const { x, y } of dots) {
    page.drawCircle({ ...point(x, y), size: dotRadius * pt, color: ink })
  }
  const size = labelSize * pt
  for (const { text, x, y } of labels) {
    page.drawText(text, {
      font,
      size,
      x: x * pt - font.widthOfTextAtSize(text, size) / 2,
      y: (height - y) * pt,
      color: ink,
    })
  }
  return (await pdf.save()).slice()
}
