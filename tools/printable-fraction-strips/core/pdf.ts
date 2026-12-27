import {
  PDFDocument,
  PrintScaling,
  PageSizes,
  StandardFonts,
  rgb,
} from "pdf-lib"
import { width, rowHeight, fontSize, stroke, type strips } from "./strips"

const pt = 72 / 25.4
export async function createPdf(
  wall: ReturnType<typeof strips>,
  paper: string,
  title: string
) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const page = pdf.addPage(paper === "A4" ? PageSizes.A4 : PageSizes.Letter)
  const left = (page.getWidth() - width * pt) / 2
  const top = (page.getHeight() + wall.height * pt) / 2
  const at = (x: number, y: number) => ({ x: left + x * pt, y: top - y * pt })
  for (const { y, fill } of wall.bands) {
    if (fill)
      page.drawRectangle({
        ...at(0, y + rowHeight),
        width: width * pt,
        height: rowHeight * pt,
        color: rgb(fill[0] / 255, fill[1] / 255, fill[2] / 255),
      })
  }
  for (const [x, y, u, v] of wall.lines)
    page.drawLine({ start: at(x, y), end: at(u, v), thickness: stroke * pt })
  if (wall.texts.length) {
    const font = await pdf.embedFont(StandardFonts.Helvetica)
    const size = fontSize * pt
    for (const { x, y, text } of wall.texts) {
      const point = at(x, y)
      page.drawText(text, {
        x: point.x - font.widthOfTextAtSize(text, size) / 2,
        y: point.y,
        font,
        size,
      })
    }
  }
  return (await pdf.save()).slice()
}
