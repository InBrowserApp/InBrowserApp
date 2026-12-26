import {
  Duplex,
  PDFDocument,
  PrintScaling,
  StandardFonts,
  grayscale,
} from "pdf-lib"
import { sheet, pageCount, type Settings } from "./tape"

const pt = 72 / 25.4
export async function createTape(settings: Settings, title: string) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  const preferences = pdf.catalog.getOrCreateViewerPreferences()
  preferences.setPrintScaling(PrintScaling.None)
  preferences.setDuplex(Duplex.Simplex)
  const font = await pdf.embedFont(StandardFonts.HelveticaBold)
  for (let i = 0; i < pageCount(settings.strips); i++) {
    const { width, height, labels, strokes } = sheet(settings, i)
    const page = pdf.addPage([width * pt, height * pt])
    for (const stroke of strokes) {
      page.drawSvgPath(stroke.path, {
        x: 0,
        y: height * pt,
        scale: pt,
        borderColor: grayscale(stroke.gray),
        borderWidth: stroke.weight,
      })
    }
    for (const { text, size, x, y, anchor } of labels) {
      const w = font.widthOfTextAtSize(text, size * pt)
      const shift = anchor === "start" ? 0 : anchor === "end" ? w : w / 2
      page.drawText(text, {
        font,
        size: size * pt,
        x: x * pt - shift,
        y: (height - y) * pt,
      })
    }
  }
  return (await pdf.save()).slice()
}
