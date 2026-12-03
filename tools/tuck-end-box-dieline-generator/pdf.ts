import { PDFDocument, StandardFonts, rgb } from "pdf-lib"

import type { PrintLayout } from "./dieline"

const pointsPerMm = 72 / 25.4

export async function exportDielinePdf(layout: PrintLayout) {
  const document = await PDFDocument.create()
  const [width, height] = layout.page
  const page = document.addPage([width * pointsPerMm, height * pointsPerMm])
  const black = rgb(0, 0, 0)
  const point = ([x, y]: readonly [number, number]) => ({
    x: x * pointsPerMm,
    y: (height - y) * pointsPerMm,
  })

  layout.outline.forEach((start, index) => {
    const end = layout.outline[(index + 1) % layout.outline.length]!
    if (start[0] === end[0] && start[1] === end[1]) return
    page.drawLine({
      start: point(start),
      end: point(end),
      thickness: 0.65,
      color: black,
    })
  })
  for (const [start, end] of layout.folds) {
    page.drawLine({
      start: point(start),
      end: point(end),
      thickness: 0.45,
      color: black,
      dashArray: [3, 2],
    })
  }
  for (const [start, end] of [layout.ruler, ...layout.rulerTicks]) {
    page.drawLine({
      start: point(start),
      end: point(end),
      thickness: 0.45,
      color: black,
    })
  }
  const font = await document.embedFont(StandardFonts.Helvetica)
  const label = "50 mm"
  const labelPoint = point(layout.rulerLabel)
  page.drawText(label, {
    x: labelPoint.x - font.widthOfTextAtSize(label, 8) / 2,
    y: labelPoint.y,
    size: 8,
    font,
    color: black,
  })

  return document.save()
}
