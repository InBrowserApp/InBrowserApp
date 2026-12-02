import type { PDFDocument, PDFObject, PDFRef } from "pdf-lib"
import type { PdfEngine } from "./types"

const coordinates = new Map([
  ["XYZ", 2],
  ["FitH", 1],
  ["FitV", 1],
  ["FitBH", 1],
  ["FitBV", 1],
  ["FitR", 4],
])

export function scaleDestinations(
  document: PDFDocument,
  scales: ReadonlyMap<PDFRef, number>,
  engine: PdfEngine
) {
  if (!scales.size) return
  const { PDFArray, PDFDict, PDFName, PDFNumber, PDFRef, PDFStream } = engine
  const work = document.context
    .enumerateIndirectObjects()
    .map(([, object]) => object)
  const seen = new Set<PDFObject>()
  // Scan direct children of every indirect object once. Local destinations can
  // live in annotations, outline items, named destinations or open actions.
  while (work.length) {
    const object = work.pop()!
    if (
      !(
        object instanceof PDFArray ||
        object instanceof PDFDict ||
        object instanceof PDFStream
      ) ||
      seen.has(object)
    )
      continue
    seen.add(object)
    if (object instanceof PDFStream) {
      work.push(object.dict)
    } else if (object instanceof PDFDict) {
      for (const [, value] of object.entries()) work.push(value)
    } else {
      const page = object.get(0)
      const kind = object.get(1)
      if (page instanceof PDFRef && kind instanceof PDFName) {
        const scale = scales.get(page)
        const count = coordinates.get(kind.decodeText()) ?? 0
        if (scale !== undefined) {
          for (
            let index = 2;
            index < Math.min(count + 2, object.size());
            index++
          ) {
            const value = object.lookup(index)
            if (value instanceof PDFNumber)
              object.set(index, PDFNumber.of(value.asNumber() * scale))
          }
        }
      }
      for (const value of object.asArray()) work.push(value)
    }
  }
}
