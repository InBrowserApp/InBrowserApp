import { PDFDocument, PrintScaling, rgb } from "pdf-lib"
import type { layout } from "./layout"
const pt = 72 / 25.4
export async function createPaper(
  { width, height, frame, guides }: ReturnType<typeof layout>,
  title: string
) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  pdf.catalog.getOrCreateViewerPreferences().setPrintScaling(PrintScaling.None)
  const page = pdf.addPage([width * pt, height * pt])
  function draw(lines: typeof frame, weight: number, gray: number) {
    for (const { x1, y1, x2, y2 } of lines)
      page.drawLine({
        start: { x: x1 * pt, y: (height - y1) * pt },
        end: { x: x2 * pt, y: (height - y2) * pt },
        thickness: weight * pt,
        color: rgb(gray, gray, gray),
      })
  }
  draw(guides, 0.17, 0.72)
  draw(frame, 0.32, 0.32)
  return (await pdf.save()).slice()
}
