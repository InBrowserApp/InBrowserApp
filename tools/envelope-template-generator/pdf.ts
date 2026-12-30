import type { Pattern } from "./core/pattern"
export async function pdfFile(p: Pattern) {
  const { PDFDocument, rgb } = await import("pdf-lib")
  const doc = await PDFDocument.create()
  const scale = 72 / 25.4
  const page = doc.addPage([p.pageWidth * scale, p.pageHeight * scale])
  const style = {
    x: p.x * scale,
    y: (p.pageHeight - p.y) * scale,
    scale,
    borderWidth: 0.2,
  }
  page.drawSvgPath(p.glue, {
    ...style,
    borderWidth: 0,
    color: rgb(0.82, 0.84, 0.88),
  })
  page.drawSvgPath(p.cut, { ...style, borderColor: rgb(0, 0, 0) })
  page.drawSvgPath(p.fold, {
    ...style,
    borderColor: rgb(0.13, 0.3, 0.6),
    borderDashArray: [2, 1.5],
  })
  page.drawSvgPath("M0 0 H50 M0 -1.5 V1.5 M50 -1.5 V1.5", {
    x: (p.pageWidth / 2 - 25) * scale,
    y: 8 * scale,
    scale,
    borderWidth: 0.2,
    borderColor: rgb(0, 0, 0),
  })
  return new Uint8Array(await doc.save())
}
