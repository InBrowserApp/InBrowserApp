// @vitest-environment node

import { PDFDocument, PDFHexString } from "pdf-lib"
import { AnnotationType, getDocument } from "pdfjs-dist/legacy/build/pdf.mjs"
import { expect, test } from "vitest"
import { noteText } from "./note-encoding"

test("reopens mixed-direction text in its original logical order", async () => {
  const value = "修订入口编号 · مدخل المشروع 42\n\nملاحظة ثانية · 次の行"
  const document = await PDFDocument.create()
  const page = document.addPage([400, 500])
  const { context } = document
  const { fonts, operators } = noteText(
    context,
    value,
    220,
    45,
    0,
    12,
    [0, 0, 0]
  )
  const appearance = context.register(
    context.formXObject(operators, {
      BBox: [0, 0, 220, 45],
      Resources: { Font: fonts },
    })
  )
  const annotation = context.obj({
    Type: "Annot",
    Subtype: "FreeText",
    Contents: PDFHexString.fromText(value),
    Rect: [20, 60, 240, 105],
    F: 4,
    AP: { N: appearance },
  })
  page.node.addAnnot(context.register(annotation))

  const loading = getDocument({ data: await document.save(), verbosity: 0 })
  try {
    const loaded = await loading.promise
    const notes = await (
      await loaded.getPage(1)
    ).getAnnotations({ intent: "display" })
    const saved = notes.find(
      (entry) => entry.annotationType === AnnotationType.FREETEXT
    )
    expect(saved?.hasAppearance).toBe(true)
    expect(saved?.textContent?.join("\n")).toBe(value)
  } finally {
    await loading.destroy()
  }
})
