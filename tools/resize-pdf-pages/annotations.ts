import type { PDFContext, PDFObject, PDFPage } from "pdf-lib"
import { intersectBoxes, orderedBox, type Rectangle } from "./core/layout"
import type { PdfEngine } from "./types"

function clipAppearance(
  object: PDFObject,
  context: PDFContext,
  original: Rectangle,
  visible: Rectangle,
  engine: PdfEngine
) {
  const {
    PDFArray,
    PDFName,
    PDFNumber,
    PDFStream,
    concatTransformationMatrix,
    drawObject,
  } = engine
  const stream = context.lookup(object)
  if (!(stream instanceof PDFStream)) return object
  const box = stream.dict.lookupMaybe(PDFName.of("BBox"), PDFArray)
  if (!box) return object
  const { x, y, width, height } = orderedBox(box.asRectangle())
  const matrix = stream.dict.lookupMaybe(PDFName.of("Matrix"), PDFArray)
  const [a = 1, b = 0, c = 0, d = 1, e = 0, f = 0] =
    matrix
      ?.asArray()
      .map((value) => context.lookup(value, PDFNumber).asNumber()) ?? []
  const transformedWidth = Math.abs(a * width) + Math.abs(c * height)
  const transformedHeight = Math.abs(b * width) + Math.abs(d * height)
  if (!transformedWidth || !transformedHeight) return object
  const left =
    a * x + c * y + e + Math.min(0, a * width) + Math.min(0, c * height)
  const bottom =
    b * x + d * y + f + Math.min(0, b * width) + Math.min(0, d * height)
  const sx = original.width / transformedWidth
  const sy = original.height / transformedHeight
  // Map the original appearance into page coordinates, then use the
  // replacement form's bounding box to keep only the visible portion.
  const source = context.getObjectRef(stream) ?? context.register(stream)
  const wrapper = context.formXObject(
    [
      concatTransformationMatrix(
        sx,
        0,
        0,
        sy,
        original.x - visible.x - sx * left,
        original.y - visible.y - sy * bottom
      ),
      drawObject(PDFName.of("Source")),
    ],
    {
      BBox: [0, 0, visible.width, visible.height],
      Resources: { XObject: { Source: source } },
    }
  )
  return context.register(wrapper)
}

export function resizeAnnotations(
  page: PDFPage,
  oldBox: Rectangle,
  scale: number,
  engine: PdfEngine
) {
  const { AnnotationFlags, PDFAnnotation, PDFDict, PDFName } = engine
  const entries = page.node.Annots()
  if (!entries) return
  const { context } = page.doc
  for (let index = 0; index < entries.size(); index++) {
    const entry = entries.lookup(index)
    if (!(entry instanceof PDFDict)) continue
    const annotation = PDFAnnotation.fromDict(entry)
    const original = orderedBox(annotation.getRectangle())
    const visible = intersectBoxes(original, oldBox)
    if (!visible) {
      annotation.setFlag(AnnotationFlags.Hidden)
      continue
    }
    if (visible.width === original.width && visible.height === original.height)
      continue
    const appearances = annotation.AP()
    if (appearances) {
      const clipped = appearances.clone(context)
      for (const name of ["N", "R", "D"]) {
        const key = PDFName.of(name)
        const originalEntry = appearances.get(key)
        if (!originalEntry) continue
        const lookup = context.lookup(originalEntry)
        if (lookup instanceof PDFDict) {
          const states = lookup.clone(context)
          for (const [state, appearance] of lookup.entries()) {
            states.set(
              state,
              clipAppearance(appearance, context, original, visible, engine)
            )
          }
          clipped.set(key, states)
        } else {
          clipped.set(
            key,
            clipAppearance(originalEntry, context, original, visible, engine)
          )
        }
      }
      annotation.setAppearances(clipped)
    }
    annotation.setRectangle(visible)
  }
  page.scaleAnnotations(scale, scale)
}
