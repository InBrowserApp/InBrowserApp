import { PDFDocument, PDFName, PDFDict, PDFString } from "pdf-lib"
import { test, expect } from "vitest"
import { clearAnnotations } from "./clear"

test("removes markup, replies and their popups while keeping links, attachments and filled fields", async () => {
  const pdf = await PDFDocument.create()
  pdf.setTitle("Draft")
  const { context } = pdf
  const page = pdf.addPage()
  page.drawText("Keep this")
  const add = (Subtype: string, extra = {}) => {
    const ref = context.register(
      context.obj({ Type: "Annot", Subtype, Rect: [1, 1, 20, 20], ...extra })
    )
    page.node.addAnnot(ref)
    return ref
  }
  const note = add("Highlight", { Contents: PDFString.of("private note") })
  const popup = add("Popup", {
    Contents: PDFString.of("private note in popup"),
  })
  add("Text", { IRT: note, Popup: popup })
  add("Popup", { Parent: note })
  add("Link")
  add("Popup", { Parent: add("FileAttachment") })
  const field = pdf.getForm().createTextField("name")
  field.setText("Ada")
  field.addToPage(page)
  pdf.addPage().node.addAnnot(context.register(context.obj({ Subtype: "Ink" })))
  pdf.addPage()
  pdf
    .addPage()
    .node.addAnnot(context.register(context.obj({ Subtype: "Link" })))
  const result = await clearAnnotations(await pdf.save())
  if (typeof result === "string") throw new Error(result)
  expect(result).toMatchObject({ removed: 3, pages: 2 })
  const clean = await PDFDocument.load(await result.blob.arrayBuffer())
  expect(clean.getTitle()).toBe("Draft")
  expect(clean.getPageCount()).toBe(4)
  expect(clean.getPage(3).node.Annots()?.size()).toBe(1)
  expect(clean.getForm().getTextField("name").getText()).toBe("Ada")
  const annots = clean.getPage(0).node.Annots()!
  expect(
    annots
      .asArray()
      .map((ref) =>
        clean.context
          .lookup(ref, PDFDict)
          .lookup(PDFName.of("Subtype"), PDFName)
          .decodeText()
      )
  ).toEqual(["Link", "FileAttachment", "Popup", "Widget"])
  expect(
    clean.context
      .enumerateIndirectObjects()
      .some(([, obj]) => obj.toString().includes("private note"))
  ).toBe(false)
  expect(
    await clearAnnotations(new Uint8Array(await result.blob.arrayBuffer()))
  ).toBe("empty")
})

test.each([
  ["redactions", { Subtype: "Redact" }],
  ["signed", { Subtype: "Widget", FT: "Sig", V: {} }],
  ["signed", { ByteRange: [0, 1, 2, 3] }],
] as const)("refuses to rewrite %s files", async (reason, dict) => {
  const pdf = await PDFDocument.create()
  const page = pdf.addPage()
  page.node.addAnnot(
    pdf.context.register(pdf.context.obj({ Subtype: "Stamp" }))
  )
  page.node.addAnnot(pdf.context.register(pdf.context.obj({ ...dict })))
  expect(await clearAnnotations(await pdf.save())).toBe(reason)
})

test.each(["note", "popup"])(
  "refuses a removed %s still referenced by the structure tree",
  async (target) => {
    const pdf = await PDFDocument.create()
    const popup = pdf.context.register(pdf.context.obj({ Subtype: "Popup" }))
    const note = pdf.context.register(
      pdf.context.obj({
        Subtype: "Text",
        Popup: popup,
        Contents: PDFString.of("private feedback"),
      })
    )
    pdf.addPage().node.addAnnot(note)
    pdf.catalog.set(
      PDFName.of("StructTreeRoot"),
      pdf.context.obj({
        K: { Type: "OBJR", Obj: target === "note" ? note : popup },
      })
    )
    await expect(clearAnnotations(await pdf.save())).rejects.toThrow(
      "still referenced"
    )
  }
)
