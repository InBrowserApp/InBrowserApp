import { strToU8, zipSync } from "fflate"
import {
  PDFDocument,
  PDFName,
  PDFNumber,
  StandardFonts,
  degrees,
} from "pdf-lib"

import { BatesDocumentError, batesLabel, indexName, rangeIndex } from "./batch"

import type { PDFFont, PDFPage } from "pdf-lib"
import type { NumberedRange, NumberFormat, Position } from "./batch"

type PageArea = { x: number; y: number; width: number; height: number }

async function loadPdf(file: File) {
  const document = await PDFDocument.load(await file.arrayBuffer(), {
    updateMetadata: false,
  })
  if (document.getPageCount() === 0) throw new Error("Empty PDF")
  return document
}

export async function countPages(file: File) {
  return (await loadPdf(file)).getPageCount()
}

export function stampOrigin(
  area: PageArea,
  x: number,
  y: number,
  angle: number
) {
  switch (angle) {
    case 90:
      return { x: area.x + area.width - y, y: area.y + x }
    case 180:
      return { x: area.x + area.width - x, y: area.y + area.height - y }
    case 270:
      return { x: area.x + y, y: area.y + area.height - x }
    default:
      return { x: area.x + x, y: area.y + y }
  }
}

function stampPage(
  page: PDFPage,
  label: string,
  font: PDFFont,
  position: Position
) {
  const crop = page.getCropBox()
  const media = page.getMediaBox()
  const left = Math.max(crop.x, media.x)
  const bottom = Math.max(crop.y, media.y)
  const area = {
    x: left,
    y: bottom,
    width: Math.min(crop.x + crop.width, media.x + media.width) - left,
    height: Math.min(crop.y + crop.height, media.y + media.height) - bottom,
  }
  const angle = ((page.getRotation().angle % 360) + 360) % 360
  const userUnit =
    page.node.lookupMaybe(PDFName.of("UserUnit"), PDFNumber)?.asNumber() ?? 1
  if (angle % 90 !== 0 || !Number.isFinite(userUnit) || userUnit <= 0) {
    throw new Error("Invalid page geometry")
  }
  const [width, height] =
    angle % 180 === 0 ? [area.width, area.height] : [area.height, area.width]
  const marginX = Math.min(18 / userUnit, width / 10)
  const marginY = Math.min(18 / userUnit, height / 10)
  const size = Math.min(
    10 / userUnit,
    (width - 2 * marginX) / font.widthOfTextAtSize(label, 1),
    (height - 2 * marginY) / font.heightAtSize(1)
  )
  if (!(size >= 5 / userUnit)) throw new Error("Bates label cannot fit")

  const x = position.endsWith("Right")
    ? width - marginX - font.widthOfTextAtSize(label, size)
    : marginX
  const y = position.startsWith("top")
    ? height - marginY - font.heightAtSize(size, { descender: false })
    : marginY

  page.drawText(label, {
    ...stampOrigin(area, x, y, angle),
    size,
    font,
    rotate: degrees(angle),
  })
}

export async function stampPdf(
  file: File,
  range: NumberedRange,
  format: NumberFormat,
  position: Position
) {
  const document = await loadPdf(file)
  const font = await document.embedFont(StandardFonts.Helvetica)
  document.getPages().forEach((page, index) => {
    stampPage(
      page,
      batesLabel(range.firstNumber + index, format),
      font,
      position
    )
  })
  return document.save()
}

export async function createArchive(
  files: File[],
  ranges: NumberedRange[],
  format: NumberFormat,
  position: Position
) {
  const entries: Record<string, Uint8Array> = {}
  for (const [index, file] of files.entries()) {
    const range = ranges[index]!
    try {
      entries[range.outputName] = await stampPdf(file, range, format, position)
    } catch (cause) {
      throw new BatesDocumentError(file.name, cause)
    }
  }
  entries[indexName] = strToU8(rangeIndex(ranges))
  return zipSync(entries, { level: 0 })
}

export async function createExamples() {
  return Promise.all(
    [2, 3].map(async (pages, index) => {
      const document = await PDFDocument.create()
      for (let page = 0; page < pages; page++) document.addPage()
      return new File(
        [new Uint8Array(await document.save())],
        `Example ${index + 1}.pdf`,
        { type: "application/pdf" }
      )
    })
  )
}
