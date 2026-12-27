import { PDFDocument, PrintScaling, StandardFonts, grayscale } from "pdf-lib"
import type { Sheet } from "./layout"

const pt = 72 / 25.4
export async function createNet(sheet: Sheet, title: string) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const { width, height, cuts, folds, labels, fontSize, squareY } = sheet
  const page = pdf.addPage([width * pt, height * pt])
  for (const [paths, dashed] of [
    [cuts, false],
    [folds, true],
  ] as const) {
    for (const path of paths) {
      page.drawSvgPath(path, {
        x: 0,
        y: height * pt,
        scale: pt,
        borderWidth: dashed ? 0.22 : 0.28,
        borderColor: grayscale(dashed ? 0.3 : 0),
        borderDashArray: dashed ? [2, 1.2] : [],
      })
    }
  }
  page.drawRectangle({
    x: 10 * pt,
    y: (height - squareY - 20) * pt,
    width: 20 * pt,
    height: 20 * pt,
    borderWidth: 0.22 * pt,
    borderColor: grayscale(0),
  })
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  function textAt(text: string, x: number, y: number, size: number) {
    page.drawText(text, {
      font,
      size: size * pt,
      x: x * pt - font.widthOfTextAtSize(text, size * pt) / 2,
      y: (height - y - size * 0.35) * pt,
    })
  }
  textAt("20 mm", 20, squareY + 10, 3.5)
  for (const { text, x, y } of labels) textAt(text, x, y, fontSize)
  return (await pdf.save()).slice()
}
