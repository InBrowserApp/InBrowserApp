import { PDFDocument, PrintScaling, StandardFonts, grayscale } from "pdf-lib"
import type { Sheet } from "./layout"

const pt = 72 / 25.4
const stroke = 0.2
// Eight cubic arcs keep the radius error below 0.001 mm at the largest size.
function outline(radius: number) {
  const step = Math.PI / 4
  const tangent = (4 / 3) * Math.tan(step / 4)
  const point = (a: number, k = 0) =>
    [
      radius * (Math.cos(a) - k * Math.sin(a)),
      radius * (Math.sin(a) + k * Math.cos(a)),
    ]
      .map((n) => n.toFixed(6))
      .join(" ")
  let path = "M" + point(0)
  for (let i = 0; i < 8; i++) {
    path +=
      " C" +
      point(i * step, tangent) +
      " " +
      point((i + 1) * step, -tangent) +
      " " +
      point((i + 1) * step)
  }
  return path + " Z"
}

export async function createCircles(sheet: Sheet, title: string) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const { width, height, diameter, circles, cross, square, labels, baseline } =
    sheet
  const page = pdf.addPage([width * pt, height * pt])
  const path = outline(diameter / 2) + " " + cross
  const ink = grayscale(0)
  for (const { x, y } of circles) {
    page.drawSvgPath(path, {
      x: x * pt,
      y: (height - y) * pt,
      scale: pt,
      borderWidth: stroke,
      borderColor: ink,
    })
  }
  page.drawRectangle({
    x: square.x * pt,
    y: (height - square.y - square.height) * pt,
    width: square.width * pt,
    height: square.height * pt,
    borderWidth: stroke * pt,
    borderColor: ink,
  })
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const size = 3.5 * pt
  for (const { text, x, centered } of labels) {
    page.drawText(text, {
      font,
      size,
      x: x * pt - (centered ? font.widthOfTextAtSize(text, size) / 2 : 0),
      y: (height - baseline) * pt,
    })
  }
  return (await pdf.save()).slice()
}
