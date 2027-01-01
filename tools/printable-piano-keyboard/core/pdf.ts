import { PDFDocument, PrintScaling, StandardFonts, grayscale } from "pdf-lib"
import { stroke, type Sheet } from "./layout"

const pt = 72 / 25.4
export async function createWorksheet(sheet: Sheet, title: string) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const page = pdf.addPage([sheet.width * pt, sheet.height * pt])
  const ink = grayscale(0.15)
  const white = grayscale(1)
  for (const { x1, x2, y } of sheet.lines) {
    const top = (sheet.height - y) * pt
    page.drawLine({
      start: { x: x1 * pt, y: top },
      end: { x: x2 * pt, y: top },
      color: ink,
      thickness: 0.18 * pt,
    })
  }
  for (const key of sheet.keys) {
    const { x, y, width, height, dark, label } = key
    const bottom = (sheet.height - y - height) * pt
    page.drawRectangle({
      x: x * pt,
      y: bottom,
      width: width * pt,
      height: height * pt,
      borderColor: ink,
      borderWidth: stroke * pt,
      color: dark ? ink : white,
    })
    if (label) {
      const size = key.font * pt
      page.drawText(label, {
        font,
        size,
        x: (x + width / 2) * pt - font.widthOfTextAtSize(label, size) / 2,
        y: bottom + 3 * pt,
        color: dark ? white : ink,
      })
    }
  }
  return (await pdf.save()).slice()
}
