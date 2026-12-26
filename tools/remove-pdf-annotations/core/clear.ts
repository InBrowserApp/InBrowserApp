import { loadPdf, savePdf } from "@workspace/pdf-rewrite"
import { PDFDict, PDFName } from "pdf-lib"
import type { Reply } from "../types"

const markup = new Set([
  "Text",
  "FreeText",
  "Line",
  "Square",
  "Circle",
  "Polygon",
  "PolyLine",
  "Highlight",
  "Underline",
  "Squiggly",
  "StrikeOut",
  "Stamp",
  "Caret",
  "Ink",
])
const subtype = (dict: PDFDict) =>
  dict.lookup(PDFName.of("Subtype"), PDFName).decodeText()

export async function clearAnnotations(input: Uint8Array): Promise<Reply> {
  const pdf = await loadPdf(input)
  // A signature can live in the field tree without any widget on a page.
  for (const [, object] of pdf.context.enumerateIndirectObjects()) {
    if (
      object instanceof PDFDict &&
      (object.has(PDFName.of("ByteRange")) ||
        (object.lookup(PDFName.of("FT")) === PDFName.of("Sig") &&
          object.has(PDFName.of("V"))))
    )
      return "signed"
  }
  // A popup can precede its note, with only one direction of the link present.
  const removed = new Set<PDFDict>()
  const pages = pdf.getPages()
  let count = 0
  for (const page of pages) {
    const annotations = page.node.Annots()
    if (!annotations) continue
    for (let i = 0; i < annotations.size(); i++) {
      const annotation = annotations.lookup(i, PDFDict)
      const kind = subtype(annotation)
      if (kind === "Redact") return "redactions"
      if (markup.has(kind) && !removed.has(annotation)) {
        count++
        removed.add(annotation)
        const popup = annotation.lookupMaybe(PDFName.of("Popup"), PDFDict)
        if (popup && subtype(popup) === "Popup") removed.add(popup)
      } else if (kind === "Popup") {
        const parent = annotation.lookupMaybe(PDFName.of("Parent"), PDFDict)
        if (parent && markup.has(subtype(parent))) removed.add(annotation)
      }
    }
  }
  if (!count) return "empty"
  let changedPages = 0
  for (const page of pages) {
    const annotations = page.node.Annots()
    if (!annotations) continue
    const kept = pdf.context.obj([])
    for (let i = 0; i < annotations.size(); i++) {
      if (!removed.has(annotations.lookup(i, PDFDict)))
        kept.push(annotations.get(i))
    }
    if (kept.size() !== annotations.size()) {
      changedPages++
      page.node.set(PDFName.of("Annots"), kept)
    }
  }
  const bytes = await savePdf(pdf, removed)
  return {
    removed: count,
    pages: changedPages,
    blob: new Blob([Uint8Array.from(bytes)], { type: "application/pdf" }),
  }
}
