import { PDFDocument, rgb } from "pdf-lib"
import { dash, type layout } from "./layout"
const pt = 72 / 25.4
const dashPoints = dash.map((n) => n * pt)
export async function createPaper(
  { width, height, lines }: ReturnType<typeof layout>,
  title: string
) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  const page = pdf.addPage([width * pt, height * pt])
  for (const {
    x1,
    y1,
    x2,
    y2,
    ink: [r, g, b],
    dashed,
  } of lines) {
    page.drawLine({
      start: { x: x1 * pt, y: (height - y1) * pt },
      end: { x: x2 * pt, y: (height - y2) * pt },
      thickness: 0.22 * pt,
      color: rgb(r / 255, g / 255, b / 255),
      dashArray: dashed ? dashPoints : undefined,
    })
  }
  return (await pdf.save()).slice()
}
