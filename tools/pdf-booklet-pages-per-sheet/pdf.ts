import { appearanceTransform } from "@workspace/pdf-reader/appearance"
import {
  renderAnnotationPng,
  renderEditablePage,
} from "@workspace/pdf-reader/editing"
import type { PDFDict, PDFPage } from "pdf-lib"
import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist"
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

function addHighlight(page: PDFPage, entry: PDFDict, engine: Engine) {
  const { BlendMode, PDFArray, PDFName, PDFNumber, cmyk, grayscale, rgb } =
    engine
  const readArray = (name: string) => {
    const array = entry.lookupMaybe(PDFName.of(name), PDFArray)
    return array
      ?.asArray()
      .map((value) => entry.context.lookupMaybe(value, PDFNumber)?.asNumber())
  }
  const points = readArray("QuadPoints")
  if (!points?.length || points.length % 8 || points.includes(undefined)) return
  const unit = (value: number) => Math.max(0, Math.min(1, value))
  const components = readArray("C")?.map((value) => unit(value ?? 0)) ?? []
  const [a = 0, b = 0, c = 0, d = 0] = components
  const color =
    components.length === 1
      ? grayscale(a)
      : components.length === 3
        ? rgb(a, b, c)
        : components.length === 4
          ? cmyk(a, b, c, d)
          : rgb(1, 1, 0)
  const opacity = unit(
    entry.lookupMaybe(PDFName.of("CA"), PDFNumber)?.asNumber() ?? 1
  )
  for (let index = 0; index < points.length; index += 8) {
    const [x1, y1, x2, y2, x3, y3, x4, y4] = points.slice(index, index + 8) as [
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      number,
    ]
    const x = Math.min(x1, x2, x3, x4)
    const y = Math.min(y1, y2, y3, y4)
    page.drawRectangle({
      x,
      y,
      width: Math.max(x1, x2, x3, x4) - x,
      height: Math.max(y1, y2, y3, y4) - y,
      color,
      opacity,
      blendMode: BlendMode.Multiply,
    })
  }
}

async function drawGeneratedWidgets(
  page: PDFPage,
  preview: PDFPageProxy,
  signal: AbortSignal
) {
  const { AnnotationType } = await import("pdfjs-dist")
  const annotations = await preview.getAnnotations({ intent: "print" })
  const ids = new Set<string>(
    annotations
      .filter(({ annotationType }) => annotationType === AnnotationType.WIDGET)
      .map(({ id }) => id)
  )
  if (!ids.size) return
  const png = await renderAnnotationPng(preview, ids, signal, {
    intent: "print",
  })
  const image = await page.doc.embedPng(png)
  await image.embed()
  const [x, y, right, top] = preview.view as [number, number, number, number]
  page.drawImage(image, { x, y, width: right - x, height: top - y })
}

async function addPrintableAppearances(
  page: PDFPage,
  preview: () => Promise<PDFPageProxy>,
  needsAppearances: boolean,
  signal: AbortSignal,
  engine: Engine
) {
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
  const widgetType = PDFName.of("Widget")
  const highlightType = PDFName.of("Highlight")
  const marks = annotations.asArray().flatMap((object) => {
    const entry = context.lookup(object)
    if (!(entry instanceof PDFDict)) return []
    const annotation = PDFAnnotation.fromDict(entry)
    if (
      !annotation.hasFlag(AnnotationFlags.Print) ||
      annotation.hasFlag(AnnotationFlags.Hidden | AnnotationFlags.Invisible)
    )
      return []
    const subtype = entry.lookup(PDFName.of("Subtype"))
    const normal = annotation.AP()?.lookup(PDFName.of("N"))
    const stream =
      normal instanceof PDFDict
        ? normal.lookup(annotation.getAppearanceState() ?? PDFName.of("Off"))
        : normal
    return [{ annotation, subtype, stream }]
  })
  const widgets = marks.filter(({ subtype }) => subtype === widgetType)
  const rasterWidgets =
    widgets.length > 0 &&
    (needsAppearances ||
      widgets.some(({ stream }) => !(stream instanceof PDFStream)))
  // Place widgets above the page marks, as in the print preview.
  const ordered = marks.filter(({ subtype }) => subtype !== widgetType)
  if (!rasterWidgets) ordered.push(...widgets)
  for (const { annotation, subtype, stream } of ordered) {
    if (!(stream instanceof PDFStream)) {
      if (subtype === highlightType) addHighlight(page, annotation.dict, engine)
      continue
    }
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
  if (rasterWidgets) await drawGeneratedWidgets(page, await preview(), signal)
}

export async function makePrintPdf(
  file: File,
  preview: Pick<PDFDocumentProxy, "getPage">,
  plan: PrintPlan,
  signal: AbortSignal
) {
  const [engine, bytes] = await Promise.all([
    import("pdf-lib"),
    file.arrayBuffer(),
  ])
  signal.throwIfAborted()
  const { PDFBool, PDFDict, PDFDocument, PDFName, degrees } = engine
  const source = await PDFDocument.load(bytes, { updateMetadata: false })
  const output = await PDFDocument.create()
  const title = source.getTitle()
  const author = source.getAuthor()
  if (title) output.setTitle(title)
  if (author) output.setAuthor(author)
  const acroForm = source.catalog.lookupMaybe(PDFName.of("AcroForm"), PDFDict)
  const needsAppearances =
    acroForm?.lookup(PDFName.of("NeedAppearances")) === PDFBool.True
  const candidates = []
  for (const [index, page] of source.getPages().entries()) {
    signal.throwIfAborted()
    const number = index + 1
    await addPrintableAppearances(
      page,
      () => preview.getPage(number),
      needsAppearances,
      signal,
      engine
    )
    if (page.node.Contents())
      candidates.push({ page, number, box: visibleBounds(page) })
  }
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
