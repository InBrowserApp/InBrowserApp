import { PDFDocument, PrintScaling, StandardFonts, rgb } from "pdf-lib"
import { radius, stroke, fontSize, type layout } from "./circles"

const pt = 72 / 25.4
export async function createPdf(
  { width, height, pages, labels }: ReturnType<typeof layout>,
  title: string
) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const font = labels ? await pdf.embedFont(StandardFonts.Helvetica) : null
  const at = (x: number, y: number) => ({ x: x * pt, y: (height - y) * pt })
  for (const circles of pages) {
    const page = pdf.addPage([width * pt, height * pt])
    for (const { x, y, fill, lines, texts } of circles) {
      page.drawCircle({
        ...at(x, y),
        size: radius * pt,
        borderWidth: stroke * pt,
        borderColor: rgb(0, 0, 0),
        color: fill
          ? rgb(fill[0] / 255, fill[1] / 255, fill[2] / 255)
          : undefined,
      })
      for (const [a, b, c, d] of lines)
        page.drawLine({
          start: at(a, b),
          end: at(c, d),
          thickness: stroke * pt,
        })
      if (font)
        for (const t of texts) {
          const size = fontSize * pt
          const pos = at(t.x, t.y)
          page.drawText(t.text, {
            x: pos.x - font.widthOfTextAtSize(t.text, size) / 2,
            y: pos.y,
            size,
            font,
          })
        }
    }
  }
  return (await pdf.save()).slice()
}
