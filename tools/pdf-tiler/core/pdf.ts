import {
  clip,
  Duplex,
  endPath,
  PDFDocument,
  PDFName,
  PDFNumber,
  PDFObjectCopier,
  PDFPage,
  PDFStream,
  popGraphicsState,
  PrintScaling,
  pushGraphicsState,
  rectangle,
  rgb,
  StandardFonts,
} from "pdf-lib"

import { toMillimeters, toPoints } from "./layout"
import type { Layout, Settings } from "./layout"
import type { PDFFont, TransformationMatrix } from "pdf-lib"

type ValidLayout = Extract<Layout, { sheet: unknown }>
type Sheet = ValidLayout["sheet"]

export async function openPdf(bytes: ArrayBuffer) {
  const document = await PDFDocument.load(bytes, { updateMetadata: false })
  const pages = document.getPages().map(pageGeometry)
  if (!pages.length) throw new Error("empty-document")
  return { document, pages }
}

function bounds({
  x,
  y,
  width,
  height,
}: {
  x: number
  y: number
  width: number
  height: number
}) {
  return {
    left: Math.min(x, x + width),
    right: Math.max(x, x + width),
    bottom: Math.min(y, y + height),
    top: Math.max(y, y + height),
  }
}

function pageGeometry(page: PDFPage) {
  const media = bounds(page.getMediaBox())
  const crop = bounds(page.getCropBox())
  const intersection = {
    left: Math.max(media.left, crop.left),
    right: Math.min(media.right, crop.right),
    bottom: Math.max(media.bottom, crop.bottom),
    top: Math.min(media.top, crop.top),
  }
  const box =
    intersection.right > intersection.left &&
    intersection.top > intersection.bottom
      ? intersection
      : media
  const { left, right, bottom, top } = box

  const unit =
    page.node.lookupMaybe(PDFName.of("UserUnit"), PDFNumber)?.asNumber() ?? 1
  const angle = ((page.getRotation().angle % 360) + 360) % 360
  const sourceWidth = (right - left) * unit
  const sourceHeight = (top - bottom) * unit
  const transforms: Record<number, TransformationMatrix> = {
    0: [unit, 0, 0, unit, -left * unit, -bottom * unit],
    90: [0, -unit, unit, 0, -bottom * unit, right * unit],
    180: [-unit, 0, 0, -unit, right * unit, top * unit],
    270: [0, unit, -unit, 0, top * unit, -left * unit],
  }
  const rotated = angle === 90 || angle === 270
  return {
    box,
    matrix: transforms[angle] ?? transforms[0]!,
    width: rotated ? sourceHeight : sourceWidth,
    height: rotated ? sourceWidth : sourceHeight,
  }
}

export async function tilePdf(
  source: Awaited<ReturnType<typeof openPdf>>,
  layout: ValidLayout,
  settings: Settings
) {
  const output = await PDFDocument.create()
  const preferences = output.catalog.getOrCreateViewerPreferences()
  preferences.setPrintScaling(PrintScaling.None)
  preferences.setDuplex(Duplex.Simplex)
  const copy = PDFObjectCopier.for(source.document.context, output.context).copy
  // Retain the original layer configuration, which controls which pattern
  // sizes and other optional artwork are visible when printing.
  const layerKey = PDFName.of("OCProperties")
  const layers = source.document.catalog.get(layerKey)
  if (layers) output.catalog.set(layerKey, copy(layers))
  const { sheet, grids } = layout
  const font =
    settings.labels || settings.calibration
      ? await output.embedFont(StandardFonts.Helvetica)
      : undefined

  if (settings.calibration) {
    drawTestSquare(output.addPage([sheet.width, sheet.height]), sheet, font!)
  }

  for (const [index, sourcePage] of source.document.getPages().entries()) {
    const { box, matrix, height } = source.pages[index]!
    const grid = grids[index]!
    const artwork = await embedArtwork(output, sourcePage, box, matrix, copy)

    for (let row = 0; row < grid.rows; row++) {
      for (let column = 0; column < grid.columns; column++) {
        const page = output.addPage([sheet.width, sheet.height])
        if (artwork) {
          const { inset, content, step } = sheet
          page.pushOperators(
            pushGraphicsState(),
            rectangle(inset, inset, content.width, content.height),
            clip(),
            endPath()
          )
          page.drawPage(artwork, {
            x: inset - column * step.width,
            y: sheet.height - inset + row * step.height - height,
          })
          page.pushOperators(popGraphicsState())
        }

        if (settings.marks) drawCutMarks(page, sheet, row, column)
        if (settings.labels) {
          const label = `${index + 1} · ${row * grid.columns + column + 1}/${grid.sheets}`
          const size = Math.min(
            8,
            sheet.content.width / font!.widthOfTextAtSize(label, 1)
          )
          page.drawText(label, {
            x: sheet.inset,
            y: sheet.margin + toPoints(1),
            size,
            font,
          })
        }
      }
    }
  }
  return output.save()
}

async function embedArtwork(
  output: PDFDocument,
  page: PDFPage,
  box: Awaited<ReturnType<typeof openPdf>>["pages"][number]["box"],
  matrix: TransformationMatrix,
  copy: ReturnType<typeof PDFObjectCopier.for>["copy"]
) {
  if (!page.node.Contents()) return undefined

  // Reuse one form per source page and one object copier for the entire file.
  const original = page.node.clone()
  original.delete(PDFName.Annots)
  const node = copy(original)
  const artwork = await output.embedPage(
    PDFPage.of(node, page.ref, output),
    box,
    matrix
  )
  const groupKey = PDFName.of("Group")
  const group = node.get(groupKey)
  if (group) {
    await artwork.embed()
    output.context.lookup(artwork.ref, PDFStream).dict.set(groupKey, group)
  }
  return artwork
}

function drawTestSquare(page: PDFPage, sheet: Sheet, font: PDFFont) {
  const usableWidth = sheet.width - 2 * sheet.margin
  const usableHeight = sheet.height - 2 * sheet.margin
  const maxMm = toMillimeters(Math.min(usableWidth, usableHeight) * 0.65)
  const mm = Math.min(50, Number(maxMm.toPrecision(2)))
  const side = toPoints(mm)
  const x = (sheet.width - side) / 2
  const y = (sheet.height - side) / 2
  page.drawRectangle({
    x,
    y,
    width: side,
    height: side,
    borderWidth: Math.min(0.7, side / 50),
    borderColor: rgb(0, 0, 0),
  })
  const label = `${mm} mm`
  const size = Math.min(11, side / 6)
  page.drawText(label, { x, y: y - size * 1.5, size, font })
}

function drawCutMarks(
  page: PDFPage,
  sheet: Sheet,
  row: number,
  column: number
) {
  const { margin, inset, width, height } = sheet
  const top = height - inset
  const right = width - inset
  if (column > 0) {
    page.drawLine({
      start: { x: inset, y: margin },
      end: { x: inset, y: inset },
      thickness: 0.5,
    })
    page.drawLine({
      start: { x: inset, y: top },
      end: { x: inset, y: height - margin },
      thickness: 0.5,
    })
  }
  if (row > 0) {
    page.drawLine({
      start: { x: margin, y: top },
      end: { x: inset, y: top },
      thickness: 0.5,
    })
    page.drawLine({
      start: { x: right, y: top },
      end: { x: width - margin, y: top },
      thickness: 0.5,
    })
  }
}
