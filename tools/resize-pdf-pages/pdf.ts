import { renderEditablePage } from "@workspace/pdf-reader/editing"
import type { PDFDocumentProxy } from "pdfjs-dist"
import type { PDFPage } from "pdf-lib"
import { resizeAnnotations } from "./annotations"
import {
  fit,
  intersectBoxes,
  orderedBox,
  paperSize,
  type Settings,
} from "./core/layout"
import { scaleDestinations } from "./destinations"
import type { PdfEngine } from "./types"

export { openEditablePdf as openDocument } from "@workspace/pdf-reader/editing"

export async function previewPage(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  signal: AbortSignal
) {
  return renderEditablePage(await pdf.getPage(pageNumber), signal)
}

export type Preview = Awaited<ReturnType<typeof previewPage>>
function resizePage(page: PDFPage, settings: Settings, engine: PdfEngine) {
  const {
    PDFName,
    PDFNumber,
    clip,
    endPath,
    popGraphicsState,
    pushGraphicsState,
    rectangle,
    scale,
  } = engine
  const media = orderedBox(page.getMediaBox())
  const visible = intersectBoxes(media, orderedBox(page.getCropBox())) ?? media
  const turned = page.getRotation().angle % 180 !== 0
  const unitKey = PDFName.of("UserUnit")
  const unit = page.node.lookupMaybe(unitKey, PDFNumber)?.asNumber() ?? 1
  const target = paperSize(
    {
      width: (turned ? visible.height : visible.width) * unit,
      height: (turned ? visible.width : visible.height) * unit,
    },
    settings
  )
  if (!target) throw new Error("Invalid paper size")
  const newWidth = turned ? target.height : target.width
  const newHeight = turned ? target.width : target.height
  const placement = fit(visible, { width: newWidth, height: newHeight })
  const factor = placement.scale
  // Center the scaled page by moving the paper box. No translation of the
  // original page content or interactive widget coordinates is needed.
  const output = {
    x: visible.x * factor - placement.x,
    y: visible.y * factor - placement.y,
    width: newWidth,
    height: newHeight,
  }

  const { context } = page.doc
  if (page.node.Contents()) {
    page.node.normalize()
    const start = context.register(
      context.contentStream([
        pushGraphicsState(),
        scale(factor, factor),
        rectangle(visible.x, visible.y, visible.width, visible.height),
        clip(),
        endPath(),
      ])
    )
    const end = context.register(context.contentStream([popGraphicsState()]))
    page.node.wrapContentStreams(start, end)
  }
  resizeAnnotations(page, visible, factor, engine)

  for (const [name, original] of [
    ["BleedBox", page.getBleedBox()],
    ["TrimBox", page.getTrimBox()],
    ["ArtBox", page.getArtBox()],
  ] as const) {
    const key = PDFName.of(name)
    if (!page.node.has(key)) continue
    const box = orderedBox(original)
    const scaled = {
      x: box.x * factor,
      y: box.y * factor,
      width: box.width * factor,
      height: box.height * factor,
    }
    const sameAsMedia =
      box.x === media.x &&
      box.y === media.y &&
      box.width === media.width &&
      box.height === media.height
    const { x, y, width, height } = sameAsMedia
      ? output
      : (intersectBoxes(scaled, output) ?? output)
    page.node.set(key, context.obj([x, y, x + width, y + height]))
  }
  page.node.delete(unitKey)
  page.setMediaBox(output.x, output.y, output.width, output.height)
  page.setCropBox(output.x, output.y, output.width, output.height)
  return factor
}

export async function resizePdf(
  file: File,
  settings: Settings,
  pageNumber: number | undefined,
  signal: AbortSignal
) {
  const [engine, buffer] = await Promise.all([
    import("pdf-lib"),
    file.arrayBuffer(),
  ])
  signal.throwIfAborted()
  const document = await engine.PDFDocument.load(buffer, {
    updateMetadata: false,
  })
  const pages = pageNumber
    ? [document.getPage(pageNumber - 1)]
    : document.getPages()
  const scales = new Map<PDFPage["ref"], number>()
  for (const page of pages) {
    const factor = resizePage(page, settings, engine)
    if (factor !== 1) scales.set(page.ref, factor)
  }
  scaleDestinations(document, scales, engine)
  const bytes = await document.save()
  signal.throwIfAborted()
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" })
}
