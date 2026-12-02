import { openPdfDocument } from "@workspace/pdf-reader/document"
import { renderAnnotationPng } from "@workspace/pdf-reader/editing"
import {
  concatTransformationMatrix,
  drawObject,
  PDFAnnotation,
  PDFDict,
  PDFDocument,
  PDFHexString,
  PDFName,
  PDFRef,
  PDFStream,
  PDFString,
  popGraphicsState,
  pushGraphicsState,
  StandardFontEmbedder,
} from "pdf-lib"
import { noteText } from "./note-encoding"

const subtype = PDFName.of("Subtype")
const freeText = PDFName.of("FreeText")
const normal = PDFName.of("N")
const contents = PDFName.of("Contents")

export async function makeNotesPortable(
  bytes: Uint8Array,
  edited: ReadonlySet<string>,
  signal: AbortSignal
) {
  const document = await PDFDocument.load(bytes, { updateMetadata: false })
  const { context } = document
  const { encoding } = StandardFontEmbedder.for(
    "Helvetica" as Parameters<typeof StandardFontEmbedder.for>[0]
  )
  let cleared = false
  const pages = document.getPages().flatMap((page, index) => {
    const notes = (page.node.Annots()?.asArray() ?? []).flatMap((ref) => {
      if (!(ref instanceof PDFRef)) return []
      const dict = context.lookup(ref)
      if (!(dict instanceof PDFDict) || dict.lookup(subtype) !== freeText)
        return []
      const annotation = PDFAnnotation.fromDict(dict)
      const id = `${ref.objectNumber}R${ref.generationNumber || ""}`
      const text = dict.lookup(contents)
      if (!(text instanceof PDFString || text instanceof PDFHexString))
        return []
      const value = text.decodeText()
      const { x, y, width, height } = annotation.getRectangle()
      if (!value.trim() || width <= 0 || height <= 0) return []
      if (annotation.AP()?.lookup(normal) instanceof PDFStream) {
        if (
          !edited.has(id) ||
          [...value.replace(/\s/g, "")].every((char) =>
            encoding.canEncodeUnicodeCodePoint(char.codePointAt(0)!)
          )
        )
          return []
        // An edited Unicode note can retain the previous appearance if the
        // native writer cannot encode its revised text in Helvetica.
        dict.delete(PDFName.of("AP"))
        cleared = true
      }
      return [
        {
          annotation,
          value,
          x,
          y,
          width,
          height,
          id,
        },
      ]
    })
    return notes.length ? [{ number: index + 1, notes }] : []
  })
  if (!pages.length) return bytes

  const previewBytes = cleared
    ? await document.save({ updateFieldAppearances: false })
    : bytes.slice()
  signal.throwIfAborted()
  const loading = openPdfDocument(previewBytes)
  const close = () => void loading.destroy().catch(() => {})
  signal.addEventListener("abort", close, { once: true })
  try {
    const source = await loading.promise
    for (const { number, notes } of pages) {
      signal.throwIfAborted()
      const page = await source.getPage(number)
      const info = new Map(
        (await page.getAnnotations({ intent: "print" })).map((data) => [
          data.id,
          data,
        ])
      )
      for (const { annotation, value, x, y, width, height, id } of notes) {
        const data = info.get(id)
        if (!data) continue
        // PDF.js can synthesize these notes for viewing. Store their visible
        // appearance and Unicode text in the file for other readers.
        const png = await renderAnnotationPng(page, new Set([id]), signal, {
          intent: "print",
          region: [x, y, x + width, y + height],
        })
        const image = await document.embedPng(png)
        const appearance = data.defaultAppearanceData
        const size = appearance?.fontSize || 10
        const color = (
          appearance?.fontColor ? [...appearance.fontColor] : [0, 0, 0]
        ) as [number, number, number]
        const { fonts, operators } = noteText(
          context,
          value,
          width,
          height,
          data.rotation ?? 0,
          size,
          color.map((channel) => channel / 255) as [number, number, number]
        )
        const form = context.formXObject(
          [
            pushGraphicsState(),
            concatTransformationMatrix(width, 0, 0, height, 0, 0),
            drawObject(PDFName.of("NoteAppearance")),
            popGraphicsState(),
            ...operators,
          ],
          {
            BBox: [0, 0, width, height],
            Resources: { XObject: { NoteAppearance: image.ref }, Font: fonts },
          }
        )
        annotation.setNormalAppearance(context.register(form))
      }
      page.cleanup()
    }
    signal.throwIfAborted()
    return document.save({ updateFieldAppearances: false })
  } finally {
    signal.removeEventListener("abort", close)
    await loading.destroy().catch(() => {})
  }
}
