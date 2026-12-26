import { PDFDocument, PrintScaling, StandardFonts, grayscale } from "pdf-lib"
import type { Sheet } from "./layout"

const pt = 72 / 25.4
export async function createProtractor(sheet: Sheet, title: string) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const font = await pdf.embedFont(StandardFonts.HelveticaBold)
  const { width, height, labels, strokes } = sheet
  const page = pdf.addPage([width * pt, height * pt])
  for (const stroke of strokes) {
    page.drawSvgPath(stroke.path, {
      x: 0,
      y: height * pt,
      scale: pt,
      borderWidth: stroke.weight,
      borderColor: grayscale(stroke.dashed ? 0.35 : 0),
      borderDashArray: stroke.dashed ? [1.5, 1] : [],
    })
  }
  for (const { text, x, y, size, inner } of labels) {
    page.drawText(text, {
      font,
      size: size * pt,
      x: x * pt - font.widthOfTextAtSize(text, size * pt) / 2,
      y: (height - y) * pt,
      color: grayscale(inner ? 0.35 : 0),
    })
  }
  return (await pdf.save()).slice()
}
