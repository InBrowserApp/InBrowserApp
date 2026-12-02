import { appearanceTransform } from "@workspace/pdf-reader/appearance"
import { renderEditablePage } from "@workspace/pdf-reader/editing"
import type { PDFPage } from "pdf-lib"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { pdfPlacement, type Frame, type PrintPlan } from "./core/layout"

export { openEditablePdf as openDocument } from "@workspace/pdf-reader/editing"

type Engine = typeof import("pdf-lib")

export async function previewPages(
  pdf: PDFDocumentProxy,
  pages: readonly (number | undefined)[],
  signal: AbortSignal
) {
  return Promise.all(
    pages.map(async (number) =>
      number === undefined
        ? undefined
        : renderEditablePage(await pdf.getPage(number), signal, {
            intent: "print",
            maxEdge: 720,
          })
    )
  )
}

export type SidePreview = Awaited<ReturnType<typeof previewPages>>

function orderlyBounds({ x, y, width, height }: Frame) {
  return {
    left: Math.min(x, x + width),
    bottom: Math.min(y, y + height),
    right: Math.max(x, x + width),
    top: Math.max(y, y + height),
  }
}

function visibleBounds(page: PDFPage) {
  const media = orderlyBounds(page.getMediaBox())
  const crop = orderlyBounds(page.getCropBox())
  const bounds = {
    left: Math.max(media.left, crop.left),
    bottom: Math.max(media.bottom, crop.bottom),
    right: Math.min(media.right, crop.right),
    top: Math.min(media.top, crop.top),
  }
  return bounds.right > bounds.left && bounds.top > bounds.bottom
    ? bounds
    : media
}

function addPrintableAppearances(page: PDFPage, engine: Engine) {
  const {
    AnnotationFlags,
    PDFAnnotation,
    PDFDict,
    PDFName,
    PDFStream,
    concatTransformationMatrix,
    drawObject,
    pushGraphicsState,
    popGraphicsState,
  } = engine
  const annotations = page.node.Annots()
  if (!annotations) return
  const { context } = page.doc
  for (let index = 0; index < annotations.size(); index++) {
    const entry = annotations.lookup(index)
    if (!(entry instanceof PDFDict)) continue
    const annotation = PDFAnnotation.fromDict(entry)
    if (
      !annotation.hasFlag(AnnotationFlags.Print) ||
      annotation.hasFlag(AnnotationFlags.Hidden | AnnotationFlags.Invisible)
    )
      continue
    const normal = annotation.AP()?.lookup(PDFName.of("N"))
    const stream =
      normal instanceof PDFDict
        ? normal.lookup(annotation.getAppearanceState() ?? PDFName.of("Off"))
        : normal
    if (!(stream instanceof PDFStream)) continue
    const { left, bottom, right, top } = orderlyBounds(
      annotation.getRectangle()
    )
    const transform = appearanceTransform(
      context,
      stream,
      { x: left, y: bottom, width: right - left, height: top - bottom },
      engine
    )
    if (!transform) continue
    const ref = context.getObjectRef(stream) ?? context.register(stream)
    const name = page.node.newXObject("PrintableMark", ref)
    page.pushOperators(
      pushGraphicsState(),
      concatTransformationMatrix(
        transform.sx,
        0,
        0,
        transform.sy,
        transform.tx,
        transform.ty
      ),
      drawObject(name),
      popGraphicsState()
    )
  }
}

export async function makePrintPdf(
  file: File,
  plan: PrintPlan,
  signal: AbortSignal
) {
  const [engine, bytes] = await Promise.all([
    import("pdf-lib"),
    file.arrayBuffer(),
  ])
  signal.throwIfAborted()
  const { PDFDocument, degrees } = engine
  const source = await PDFDocument.load(bytes, { updateMetadata: false })
  const output = await PDFDocument.create()
  const title = source.getTitle()
  const author = source.getAuthor()
  if (title) output.setTitle(title)
  if (author) output.setAuthor(author)
  const originalPages = source.getPages()
  const candidates = originalPages.flatMap((page, index) => {
    signal.throwIfAborted()
    addPrintableAppearances(page, engine)
    return page.node.Contents()
      ? [{ page, number: index + 1, box: visibleBounds(page) }]
      : []
  })
  const embedded = await output.embedPages(
    candidates.map(({ page }) => page),
    candidates.map(({ box }) => box)
  )
  const sourceByNumber = new Map(
    candidates.map(({ page, number }, index) => [
      number,
      { rotation: page.getRotation().angle, content: embedded[index]! },
    ])
  )
  for (const sheet of plan.sheets) {
    signal.throwIfAborted()
    for (const side of sheet.back ? [sheet.front, sheet.back] : [sheet.front]) {
      const target = output.addPage([plan.width, plan.height])
      for (const [index, number] of side.entries()) {
        const source =
          number === undefined ? undefined : sourceByNumber.get(number)
        if (!source) continue
        const { x, y, width, height, angle } = pdfPlacement(
          plan.frames[index]!,
          source.content,
          source.rotation,
          plan.height
        )
        target.drawPage(source.content, {
          x,
          y,
          width,
          height,
          rotate: degrees(angle),
        })
      }
    }
  }
  const result = await output.save()
  signal.throwIfAborted()
  return new Blob([new Uint8Array(result)], { type: "application/pdf" })
}
