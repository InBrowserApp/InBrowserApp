import {
  PDFDocument,
  PDFDict,
  PDFHexString,
  PDFName,
  PDFWidgetAnnotation,
  concatTransformationMatrix,
  drawObject,
  popGraphicsState,
  pushGraphicsState,
  type PDFImage,
  type PDFPage,
} from "pdf-lib"
import type { Placement } from "../types"

const imageName = PDFName.of("Signature")
const printableLocked = 4 | 128
const readOnlyPushButton = 1 | (1 << 16)
const subtypeKey = PDFName.of("Subtype")
const widgetSubtype = PDFName.of("Widget")
type Rect = [left: number, bottom: number, right: number, top: number]

function overlapsWidget(page: PDFPage, [left, bottom, right, top]: Rect) {
  return (
    page.node
      .Annots()
      ?.asArray()
      .some((ref) => {
        const annotation = page.doc.context.lookup(ref)
        if (
          !(annotation instanceof PDFDict) ||
          annotation.lookup(subtypeKey) !== widgetSubtype
        ) {
          return false
        }
        const { x, y, width, height } =
          PDFWidgetAnnotation.fromDict(annotation).getRectangle()
        return (
          Math.max(Math.min(x, x + width), left) <
            Math.min(Math.max(x, x + width), right) &&
          Math.max(Math.min(y, y + height), bottom) <
            Math.min(Math.max(y, y + height), top)
        )
      }) ?? false
  )
}

export async function signPdf(source: ArrayBuffer, placements: Placement[]) {
  const pdf = await PDFDocument.load(source, { updateMetadata: false })
  const images = new Map<string, PDFImage>()
  for (const { page, image, box, view } of placements) {
    let png = images.get(image.url)
    if (!png) {
      png = await pdf.embedPng(image.url)
      images.set(image.url, png)
    }
    const left = box.x * view.width
    const top = box.y * view.height
    const bottom = (box.y + box.height) * view.height
    const [x, y] = view.convertToPdfPoint(left, bottom)
    const [rightX, rightY] = view.convertToPdfPoint(
      (box.x + box.width) * view.width,
      bottom
    )
    const [topX, topY] = view.convertToPdfPoint(left, top)
    const xs = [x, rightX, topX, rightX + topX - x]
    const ys = [y, rightY, topY, rightY + topY - y]
    const minX = Math.min(...xs)
    const minY = Math.min(...ys)
    const maxX = Math.max(...xs)
    const maxY = Math.max(...ys)
    const target = pdf.getPage(page - 1)

    const appearance = pdf.context.formXObject(
      [
        pushGraphicsState(),
        concatTransformationMatrix(
          rightX - x,
          rightY - y,
          topX - x,
          topY - y,
          x - minX,
          y - minY
        ),
        drawObject(imageName),
        popGraphicsState(),
      ],
      {
        BBox: [0, 0, maxX - minX, maxY - minY],
        Resources: { XObject: { Signature: png.ref } },
      }
    )
    const rect: Rect = [minX, minY, maxX, maxY]
    const ref = pdf.context.nextRef()
    // Some readers draw widgets on top of stamps. Keep the same image
    // appearance in that layer when it crosses a field.
    const useWidget = overlapsWidget(target, rect)
    const annotation = pdf.context.obj({
      Type: "Annot",
      ...(useWidget
        ? {
            Subtype: "Widget",
            FT: "Btn",
            Ff: readOnlyPushButton,
            AA: {},
            T: PDFHexString.fromText(
              `InBrowserApp_Signature_${ref.objectNumber}`
            ),
          }
        : { Subtype: "Stamp", Name: "Signature" }),
      P: target.ref,
      Rect: rect,
      F: printableLocked,
      AP: { N: pdf.context.register(appearance) },
    })
    pdf.context.assign(ref, annotation)
    target.node.addAnnot(ref)
    if (useWidget) pdf.catalog.getOrCreateAcroForm().addField(ref)
  }
  return pdf.save({ updateFieldAppearances: false })
}
