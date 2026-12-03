import { PDFArray, PDFDocument, PDFName, PDFNumber } from "pdf-lib"

import { EncryptedPrintPdfError, getMargins, mmPerInch } from "./measurements"

import type { PDFObject, PDFPage } from "pdf-lib"
import type { CheckedPage, PageBox } from "./measurements"

const mmPerPoint = mmPerInch / 72
type Edges = [number, number, number, number]

function boxEdges(value: PDFObject | undefined): Edges {
  if (!(value instanceof PDFArray) || value.size() !== 4) {
    throw new Error("Invalid PDF rectangle")
  }
  const numbers = [0, 1, 2, 3].map((index) => {
    const entry = value.lookup(index)
    if (!(entry instanceof PDFNumber)) throw new Error("Invalid coordinate")
    return entry.asNumber()
  })
  const [x1, y1, x2, y2] = numbers as Edges
  if (!numbers.every(Number.isFinite) || x1 === x2 || y1 === y2) {
    throw new Error("Invalid PDF rectangle")
  }
  return [
    Math.min(x1, x2),
    Math.min(y1, y2),
    Math.max(x1, x2),
    Math.max(y1, y2),
  ]
}

function toPageBox(
  edges: Edges,
  rotation: number,
  scale: number,
  defined: boolean
): PageBox {
  const [l, b, r, t] = edges
  // Rotate into the view's coordinate system, where x grows right and y down.
  const [x1, y1, x2, y2] = (
    {
      0: [l, -t, r, -b],
      90: [b, l, t, r],
      180: [-r, b, -l, t],
      270: [-t, -r, -b, -l],
    } as const
  )[rotation as 0 | 90 | 180 | 270]
  const box = {
    x: x1 * scale,
    y: y1 * scale,
    width: (x2 - x1) * scale,
    height: (y2 - y1) * scale,
    defined,
  }
  if (
    ![box.x, box.y, box.x + box.width, box.y + box.height].every(
      Number.isFinite
    ) ||
    box.width <= 0 ||
    box.height <= 0
  ) {
    throw new Error("Invalid PDF box scale")
  }
  return box
}

function inspectPage(page: PDFPage, number: number): CheckedPage {
  try {
    const { node } = page
    const rotation = ((page.getRotation().angle % 360) + 360) % 360
    const userUnit = node.lookupMaybe(PDFName.of("UserUnit"), PDFNumber)
    const scale = (userUnit?.asNumber() ?? 1) * mmPerPoint
    if (rotation % 90 !== 0) throw new Error("Invalid PDF rotation")

    const media = boxEdges(node.MediaBox())
    const cropEntry = node.CropBox()
    const trimEntry = node.lookup(PDFName.of("TrimBox"))
    const bleedEntry = node.lookup(PDFName.of("BleedBox"))
    const crop = cropEntry ? boxEdges(cropEntry) : media
    const boxes = {
      MediaBox: toPageBox(media, rotation, scale, true),
      CropBox: toPageBox(crop, rotation, scale, Boolean(cropEntry)),
      BleedBox: toPageBox(
        bleedEntry ? boxEdges(bleedEntry) : crop,
        rotation,
        scale,
        Boolean(bleedEntry)
      ),
      TrimBox: toPageBox(
        trimEntry ? boxEdges(trimEntry) : crop,
        rotation,
        scale,
        Boolean(trimEntry)
      ),
    }
    return {
      number,
      boxes,
      bleed: getMargins(boxes.TrimBox, boxes.BleedBox),
    }
  } catch {
    return { number, boxes: null }
  }
}

export async function inspectPdf(bytes: ArrayBuffer | Uint8Array) {
  const document = await PDFDocument.load(bytes, {
    ignoreEncryption: true,
    updateMetadata: false,
  })
  // The load option lets us identify encryption without reading any pages.
  if (document.isEncrypted) throw new EncryptedPrintPdfError()
  const pages = document.getPages()
  if (pages.length === 0) throw new Error("PDF has no pages")
  return pages.map((page, index) => inspectPage(page, index + 1))
}

export async function createExamplePdf() {
  const document = await PDFDocument.create()
  for (const [width, left] of [
    [210, 3],
    [210, 1],
    [200, 3],
  ] as const) {
    const page = document.addPage([(width + 18) / mmPerPoint, 315 / mmPerPoint])
    page.setTrimBox(
      9 / mmPerPoint,
      9 / mmPerPoint,
      width / mmPerPoint,
      297 / mmPerPoint
    )
    page.setBleedBox(
      (9 - left) / mmPerPoint,
      6 / mmPerPoint,
      (width + left + 3) / mmPerPoint,
      303 / mmPerPoint
    )
  }
  return document.save()
}
