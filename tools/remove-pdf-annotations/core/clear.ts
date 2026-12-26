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
  // Tagged PDFs may also reference notes from their structure tree.
  const removed = new Set<PDFDict>()
  let pages = 0
  for (const page of pdf.getPages()) {
    const annotations = page.node.Annots()
    if (!annotations) continue
    const kept = pdf.context.obj([])
    for (let i = 0; i < annotations.size(); i++) {
      const annotation = annotations.lookup(i, PDFDict)
      const kind = subtype(annotation)
      if (kind === "Redact") return "redactions"
      if (markup.has(kind)) {
        removed.add(annotation)
        continue
      }
      if (kind === "Popup") {
        const parent = annotation.lookupMaybe(PDFName.of("Parent"), PDFDict)
        if (parent && markup.has(subtype(parent))) continue
      }
      kept.push(annotations.get(i))
    }
    if (kept.size() !== annotations.size()) {
      pages++
      page.node.set(PDFName.of("Annots"), kept)
    }
  }
  if (!removed.size) return "empty"
  const bytes = await savePdf(pdf, removed)
  return {
    removed: removed.size,
    pages,
    blob: new Blob([Uint8Array.from(bytes)], { type: "application/pdf" }),
  }
}
