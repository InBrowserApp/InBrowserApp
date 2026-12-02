import { renderAnnotationPng } from "@workspace/pdf-reader/editing"
import {
  concatTransformationMatrix,
  drawObject,
  PDFArray,
  PDFBool,
  PDFDict,
  PDFDocument,
  PDFName,
  PDFNumber,
  PDFRef,
  PDFStream,
  PDFWidgetAnnotation,
  popGraphicsState,
  pushGraphicsState,
} from "pdf-lib"
import { AnnotationMode, AnnotationType, Util } from "pdfjs-dist"
import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist"

const ACRO_FORM = PDFName.of("AcroForm")
const NEED_APPEARANCES = PDFName.of("NeedAppearances")
const SUBTYPE = PDFName.of("Subtype")
const WIDGET = PDFName.of("Widget")
// PDF annotation flags: Invisible (1), Hidden (2), and NoView (32).
const HIDDEN_ON_SCREEN = 1 | 2 | 32

function numbers(array: PDFArray) {
  return array
    .asArray()
    .map((_, index) => array.lookup(index, PDFNumber).asNumber())
}

function appearanceFor(widget: PDFWidgetAnnotation) {
  const { dict } = widget
  const appearances = dict.lookup(PDFName.of("AP"))
  if (!(appearances instanceof PDFDict)) return null
  let ref = appearances.get(PDFName.of("N"))
  const states = dict.context.lookup(ref)
  if (states instanceof PDFDict) {
    const state = widget.getAppearanceState()
    if (!state) return null
    ref = states.get(state)
  }
  const stream = dict.context.lookup(ref)
  if (!(stream instanceof PDFStream)) return null
  const bbox = stream.dict.lookup(PDFName.of("BBox"))
  if (!(bbox instanceof PDFArray)) return null

  const matrix = stream.dict.lookup(PDFName.of("Matrix"))
  const bounds: [number, number, number, number] = [
    Infinity,
    Infinity,
    -Infinity,
    -Infinity,
  ]
  Util.axialAlignedBoundingBox(
    numbers(bbox),
    matrix instanceof PDFArray ? numbers(matrix) : [1, 0, 0, 1, 0, 0],
    bounds
  )
  const [left, bottom, right, top] = bounds
  if (!bounds.every(Number.isFinite) || right <= left || top <= bottom)
    return null
  const { x, y, width, height } = widget.getRectangle()
  const sx = Math.abs(width) / (right - left)
  const sy = Math.abs(height) / (top - bottom)
  return {
    ref: ref instanceof PDFRef ? ref : dict.context.register(stream),
    sx,
    sy,
    tx: Math.min(x, x + width) - left * sx,
    ty: Math.min(y, y + height) - bottom * sy,
  }
}

function formWidgets(annotations: PDFArray) {
  return annotations.asArray().flatMap((ref, index) => {
    const entry = annotations.lookup(index)
    return entry instanceof PDFDict && entry.get(SUBTYPE) === WIDGET
      ? [{ ref, index, widget: PDFWidgetAnnotation.fromDict(entry) }]
      : []
  })
}

export async function ensureEditableAppearances(
  bytes: Uint8Array,
  source: PDFDocumentProxy,
  signal: AbortSignal
) {
  const pdf = await PDFDocument.load(bytes, { updateMetadata: false }).catch(
    () => null
  )
  const form = pdf?.catalog.lookup(ACRO_FORM)
  if (
    !pdf ||
    !(form instanceof PDFDict) ||
    form.lookup(NEED_APPEARANCES) !== PDFBool.True
  )
    return bytes
  signal.throwIfAborted()

  // Preserve files that already rely on generated appearances or have signatures.
  const [originalBytes, signatures] = await Promise.all([
    source.getData(),
    source.getSignatures(),
  ])
  if (signatures?.length) return bytes
  const original = await PDFDocument.load(originalBytes, {
    updateMetadata: false,
  })
  const originalForm = original.catalog.lookup(ACRO_FORM)
  if (
    originalForm instanceof PDFDict &&
    originalForm.lookup(NEED_APPEARANCES) === PDFBool.True
  )
    return bytes

  const storage = source.annotationStorage
  const imageName = PDFName.of("FieldAppearance")
  let changed = false
  for (const [index, page] of pdf.getPages().entries()) {
    signal.throwIfAborted()
    const annotations = page.node.Annots()
    if (!annotations) continue
    const missing = formWidgets(annotations).filter(
      ({ ref, widget }) =>
        ref instanceof PDFRef &&
        !(widget.getFlags() & HIDDEN_ON_SCREEN) &&
        !appearanceFor(widget)
    )
    if (!missing.length) continue
    const livePage = await source.getPage(index + 1)
    const liveWidgets = new Map(
      (await livePage.getAnnotations({ intent: "display" })).map((item) => [
        item.id,
        item,
      ])
    )
    for (const { ref, widget } of missing) {
      if (!(ref instanceof PDFRef)) continue
      const id = `${ref.objectNumber}R${ref.generationNumber || ""}`
      const data = liveWidgets.get(id)
      if (data?.fieldType !== "Tx" && data?.fieldType !== "Ch") continue
      const edited = storage.getRawValue(id)
      const value = edited && "value" in edited ? edited.value : data.fieldValue
      if (!value?.length) continue
      const rect = widget.getRectangle()
      const width = Math.abs(rect.width)
      const height = Math.abs(rect.height)
      if (!width || !height) continue
      const x = Math.min(rect.x, rect.x + rect.width)
      const y = Math.min(rect.y, rect.y + rect.height)
      if (!edited) storage.setValue(id, { value })
      let png: ArrayBuffer
      try {
        // Keep the field itself editable and store only its visual appearance.
        png = await renderAnnotationPng(livePage, new Set([id]), signal, {
          annotationMode: AnnotationMode.ENABLE_STORAGE,
          region: [x, y, x + width, y + height],
        })
      } finally {
        if (!edited) storage.remove(id)
      }
      const image = await pdf.embedPng(png)
      const appearance = pdf.context.formXObject(
        [
          pushGraphicsState(),
          concatTransformationMatrix(width, 0, 0, height, 0, 0),
          drawObject(imageName),
          popGraphicsState(),
        ],
        {
          BBox: [0, 0, width, height],
          Resources: { XObject: { FieldAppearance: image.ref } },
        }
      )
      widget.setNormalAppearance(pdf.context.register(appearance))
      changed = true
    }
  }
  signal.throwIfAborted()
  if (!changed) return bytes
  form.delete(NEED_APPEARANCES)
  return pdf.save({ updateFieldAppearances: false })
}

async function renderWidgetLayer(
  page: PDFPageProxy,
  storage: PDFDocumentProxy["annotationStorage"],
  signal: AbortSignal
) {
  // PDF.js can draw entries when the form's own font cannot encode them and
  // saveDocument leaves the appearance for the viewer to generate.
  const annotations = (await page.getAnnotations({ intent: "display" })).filter(
    ({ annotationType }) => annotationType === AnnotationType.WIDGET
  )
  const widgets = new Set(annotations.map(({ id }) => id))
  signal.throwIfAborted()
  // Some form producers write a value without an appearance or NeedAppearances.
  // Let PDF.js render those existing values through the same path as live edits.
  const seeded = annotations.filter(
    ({ id, fieldType, fieldValue, hasAppearance }) =>
      !hasAppearance &&
      (fieldType === "Tx" || fieldType === "Ch") &&
      fieldValue?.length &&
      !storage.getRawValue(id)
  )
  try {
    for (const { id, fieldValue } of seeded) {
      storage.setValue(id, { value: fieldValue })
    }
    return await renderAnnotationPng(page, widgets, signal, {
      annotationMode: AnnotationMode.ENABLE_STORAGE,
    })
  } finally {
    for (const { id } of seeded) storage.remove(id)
  }
}

export async function flattenForm(
  bytes: Uint8Array,
  source: PDFDocumentProxy,
  signal: AbortSignal
) {
  const pdf = await PDFDocument.load(bytes, { updateMetadata: false })
  const acroForm = pdf.catalog.lookup(ACRO_FORM)
  const needsAppearances =
    acroForm instanceof PDFDict &&
    acroForm.lookup(NEED_APPEARANCES) === PDFBool.True

  for (const [index, page] of pdf.getPages().entries()) {
    signal.throwIfAborted()
    const annotations = page.node.Annots()
    if (!annotations) continue
    const widgets = formWidgets(annotations)
    const visible = widgets.filter(
      ({ widget }) => !(widget.getFlags() & HIDDEN_ON_SCREEN)
    )
    if (visible.length) {
      const appearances = visible.map(({ widget }) => appearanceFor(widget))
      if (
        !needsAppearances &&
        appearances.every((appearance) => appearance !== null)
      ) {
        for (const { ref, sx, sy, tx, ty } of appearances) {
          const name = page.node.newXObject("FormField", ref)
          page.pushOperators(
            pushGraphicsState(),
            concatTransformationMatrix(sx, 0, 0, sy, tx, ty),
            drawObject(name),
            popGraphicsState()
          )
        }
      } else {
        const sourcePage = await source.getPage(index + 1)
        const image = await pdf.embedPng(
          await renderWidgetLayer(sourcePage, source.annotationStorage, signal)
        )
        const [x, y, right, top] = sourcePage.view as [
          number,
          number,
          number,
          number,
        ]
        page.drawImage(image, { x, y, width: right - x, height: top - y })
      }
    }
    for (const entry of widgets.reverse()) annotations.remove(entry.index)
  }
  pdf.catalog.delete(ACRO_FORM)
  return pdf.save({ updateFieldAppearances: false })
}
