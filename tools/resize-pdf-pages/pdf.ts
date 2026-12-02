import { renderEditablePage } from "@workspace/pdf-reader/editing"
import type { PDFDocumentProxy } from "pdfjs-dist"
import type { PDFPage } from "pdf-lib"
import { fit, paperSize, type Settings } from "./core/layout"

export { openEditablePdf as openDocument } from "@workspace/pdf-reader/editing"

export async function previewPage(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  signal: AbortSignal
) {
  return renderEditablePage(await pdf.getPage(pageNumber), signal)
}

export type Preview = Awaited<ReturnType<typeof previewPage>>
type Rectangle = ReturnType<PDFPage["getMediaBox"]>

function orderedBox({ x, y, width, height }: Rectangle): Rectangle {
  return {
    x: Math.min(x, x + width),
    y: Math.min(y, y + height),
    width: Math.abs(width),
    height: Math.abs(height),
  }
}

function intersection(a: Rectangle, b: Rectangle): Rectangle | undefined {
  const x = Math.max(a.x, b.x)
  const y = Math.max(a.y, b.y)
  const width = Math.min(a.x + a.width, b.x + b.width) - x
  const height = Math.min(a.y + a.height, b.y + b.height) - y
  return width > 0 && height > 0 ? { x, y, width, height } : undefined
}

type Engine = typeof import("pdf-lib")

function resizePage(page: PDFPage, settings: Settings, engine: Engine) {
  const {
    AnnotationFlags,
    PDFAnnotation,
    PDFDict,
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
  const visible = intersection(media, orderedBox(page.getCropBox())) ?? media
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
  // Padding must not reveal annotations wholly outside the old visible page.
  const annotations = page.node.Annots()
  if (annotations) {
    for (let index = 0; index < annotations.size(); index++) {
      const entry = annotations.lookup(index)
      if (!(entry instanceof PDFDict)) continue
      const annotation = PDFAnnotation.fromDict(entry)
      if (!intersection(orderedBox(annotation.getRectangle()), visible)) {
        annotation.setFlag(AnnotationFlags.Hidden)
      }
    }
  }
  page.scaleAnnotations(factor, factor)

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
      : (intersection(scaled, output) ?? output)
    page.node.set(key, context.obj([x, y, x + width, y + height]))
  }
  page.node.delete(unitKey)
  page.setMediaBox(output.x, output.y, output.width, output.height)
  page.setCropBox(output.x, output.y, output.width, output.height)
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
  for (const page of pages) resizePage(page, settings, engine)
  const bytes = await document.save()
  signal.throwIfAborted()
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" })
}
