import {
  cmyk,
  grayscale,
  PDFDocument,
  PageSizes,
  StandardFonts,
  type PDFFont,
  type PDFPage,
} from "pdf-lib"

export type Paper = "a4" | "letter"
export type PrintMode = "color" | "grayscale"

const margin = 42
const pointPerMillimeter = 72 / 25.4
const ink = grayscale(0)

function rule(
  page: PDFPage,
  x: number,
  y: number,
  toX: number,
  toY: number,
  thickness = 0.5
) {
  page.drawLine({
    start: { x, y },
    end: { x: toX, y: toY },
    color: ink,
    thickness,
  })
}

function alignmentMarks(page: PDFPage) {
  const { width, height } = page.getSize()
  for (const x of [margin, width - margin]) {
    for (const y of [margin, height - margin]) {
      page.drawCircle({ x, y, size: 5, borderColor: ink, borderWidth: 0.5 })
      rule(page, x - 10, y, x + 10, y)
      rule(page, x, y - 10, x, y + 10)
    }
  }
}

function drawPatches(
  page: PDFPage,
  font: PDFFont,
  mode: PrintMode,
  top: number
) {
  const width = page.getWidth() - 2 * margin
  if (mode === "color") {
    const patchWidth = (width - 36) / 4
    const amounts = [0.25, 0.5, 0.75, 1]

    for (const [column, amount] of amounts.entries()) {
      page.drawText(`${amount * 100}%`, {
        x: margin + 26 + column * patchWidth,
        y: top,
        font,
        size: 9,
        color: ink,
      })
    }
    for (const [channel, label] of ["C", "M", "Y", "K"].entries()) {
      const y = top - 37 - channel * 39
      page.drawText(label, {
        x: margin + 2,
        y: y + 9,
        font,
        size: 11,
        color: ink,
      })
      for (const [column, amount] of amounts.entries()) {
        const channels: [number, number, number, number] = [0, 0, 0, 0]
        channels[channel] = amount
        page.drawRectangle({
          x: margin + 22 + column * patchWidth,
          y,
          width: patchWidth - 4,
          height: 29,
          color: cmyk(...channels),
        })
      }
    }
  } else {
    const patchWidth = width / 4
    for (const [index, amount] of [0.25, 0.5, 0.75, 1].entries()) {
      const x = margin + index * patchWidth
      page.drawText(`${amount * 100}%`, {
        x: x + 5,
        y: top,
        font,
        size: 9,
        color: ink,
      })
      page.drawRectangle({
        x,
        y: top - 154,
        width: patchWidth - 4,
        height: 146,
        color: grayscale(1 - amount),
      })
    }
  }
}

function graySteps(page: PDFPage, font: PDFFont, y: number) {
  const step = (page.getWidth() - 2 * margin) / 11
  for (let index = 0; index <= 10; index++) {
    const x = margin + step * index
    page.drawRectangle({
      x,
      y,
      width: step,
      height: 30,
      color: grayscale(1 - index / 10),
      borderColor: grayscale(0.75),
      borderWidth: 0.25,
    })
    page.drawText(`${index * 10}%`, {
      x: x + 3,
      y: y - 13,
      font,
      size: 8,
      color: ink,
    })
  }
}

function checkDetail(page: PDFPage, font: PDFFont, top: number) {
  const width = (page.getWidth() - 2 * margin) / 3
  for (const [column, weight] of [0.25, 0.5, 1].entries()) {
    const x = margin + column * width
    page.drawText(`${weight} pt`, { x, y: top, font, size: 9, color: ink })
    for (let index = 0; index < 12; index++) {
      const y = top - 13 - index * 3
      rule(page, x, y, x + 62, y, weight)
      const verticalX = x + 69 + index * 3
      rule(page, verticalX, top - 13, verticalX, top - 46, weight)
    }
  }

  for (const [row, size] of [6, 8, 10, 12, 16].entries()) {
    page.drawText(`${size} pt   Aa Bb Cc 0123456789`, {
      x: margin,
      y: top - 79 - row * 22,
      font,
      size,
      color: ink,
    })
  }
}

function ruler(page: PDFPage, font: PDFFont) {
  const y = margin + 65
  rule(page, margin, y, margin + 100 * pointPerMillimeter, y)
  for (let distance = 0; distance <= 100; distance++) {
    const x = margin + distance * pointPerMillimeter
    const centimeter = distance % 10 === 0
    const length = centimeter ? 10 : distance % 5 === 0 ? 7 : 4
    rule(page, x, y, x, y + length)
    if (centimeter) {
      page.drawText(String(distance), {
        x: x - 2,
        y: y - 13,
        font,
        size: 8,
        color: ink,
      })
    }
  }
  page.drawText("mm", {
    x: margin + 100 * pointPerMillimeter + 16,
    y: y - 13,
    font,
    size: 8,
    color: ink,
  })
}

export async function createTestPage(
  paper: Paper,
  mode: PrintMode,
  title: string
) {
  const document = await PDFDocument.create()
  document.setTitle(title)
  const page = document.addPage(
    paper === "a4" ? PageSizes.A4 : PageSizes.Letter
  )
  const font = await document.embedFont(StandardFonts.Helvetica)
  const top = page.getHeight() - margin

  alignmentMarks(page)
  page.drawText(paper === "a4" ? "A4" : "US Letter", {
    x: margin,
    y: top - 34,
    font,
    size: 19,
    color: ink,
  })
  drawPatches(page, font, mode, top - 61)
  graySteps(page, font, top - 298)
  checkDetail(page, font, top - 362)
  ruler(page, font)

  return (await document.save()).slice()
}
