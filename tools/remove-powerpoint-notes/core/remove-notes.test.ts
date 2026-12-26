import {
  BlobReader,
  BlobWriter,
  TextReader,
  TextWriter,
  ZipReader,
  ZipWriter,
} from "@zip.js/zip.js"
import { expect, test } from "vitest"
import { removeNotes } from "./remove-notes"

const main = "ppt/presentation.xml"
const manifest = "[Content_Types].xml"
const notes = "ppt/notesSlides/notesSlide1.xml"
const rels = "ppt/slides/_rels/slide1.xml.rels"
const app = "docProps/app.xml"
const types = `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Override PartName="/${main}" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
<Override PartName="/${notes}" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/>
</Types>`
async function deck(changes: Record<string, string> = {}) {
  const writer = new ZipWriter(new BlobWriter(), { useWebWorkers: false })
  const parts = {
    [manifest]: types,
    [main]: "<presentation/>",
    "_rels/.rels": "<Relationships/>",
    [app]: "<Properties><Notes>1</Notes><Slides>1</Slides></Properties>",
    [notes]: "<notes>secret</notes>",
    "ppt/notesSlides/_rels/notesSlide1.xml.rels": "<Relationships/>",
    [rels]: `<r:Relationships xmlns:r="urn:rels"><r:Relationship Type="urn:r/notesSlide" Target="../notesSlides/notesSlide1.xml"/><r:Relationship Type="urn:r/image" Target="../media/image1.png"/></r:Relationships>`,
    "ppt/media/image1.png": "picture",
    "ppt/notesMasters/notesMaster1.xml": "<master/>",
    "ppt/slides/slide1.xml": '<slide show="0"/>',
    ...changes,
  }
  for (const [path, data] of Object.entries(parts))
    await writer.add(path, new TextReader(data))
  return new File([await writer.close()], "Slides.PPTX")
}
test("removes the notes page, its links and declaration but keeps the hidden slide, media and master", async () => {
  const reply = await removeNotes(await deck())
  if (typeof reply === "string") throw new Error(reply)
  expect(reply.removed).toBe(1)
  const reader = new ZipReader(new BlobReader(reply.blob), {
    useWebWorkers: false,
  })
  const output: Record<string, string> = {}
  for await (const entry of reader.getEntriesGenerator()) {
    if (!entry.directory)
      output[entry.filename] = await entry.getData(new TextWriter(), {
        checkSignature: true,
      })
  }
  await reader.close()
  expect(JSON.stringify(output)).not.toMatch(/secret|notesSlide/)
  expect(output[rels]).toContain("../media/image1.png")
  expect(output[app]).toContain("<Notes>0</Notes><Slides>1</Slides>")
  expect(output["ppt/media/image1.png"]).toBe("picture")
  expect(output["ppt/notesMasters/notesMaster1.xml"]).toBe("<master/>")
  expect(output["ppt/slides/slide1.xml"]).toBe('<slide show="0"/>')
  expect(await removeNotes(new File([reply.blob], "copy.pptx"))).toBe("empty")
})
test("rejects signed, macro-enabled, ambiguous and oversized packages", async () => {
  for (const extra of [
    "_xmlsignatures/sig1.xml",
    "ppt/vbaProject.bin",
    "ppt/Presentation.xml",
    "../slide.xml",
  ])
    expect(await removeNotes(await deck({ [extra]: "x" }))).toBe("failed")
  expect(
    await removeNotes(await deck({ [app]: "x".repeat(8 * 1024 ** 2 + 1) }))
  ).toBe("limit")
  expect(await removeNotes(new File([], "old.ppt"))).toBe("failed")
  expect(await removeNotes(await deck({ [main]: "<document/>" }))).toBe(
    "failed"
  )
})
test("fails closed for malformed declarations and XML", async () => {
  for (const content of [
    types.replace("notesSlide1", "notesSlide2"),
    types.replace("notesSlide+xml", "slide+xml"),
    types.replace("presentation.main", "template.main"),
    "<!DOCTYPE Types>" + types,
    "<Types>",
  ])
    expect(await removeNotes(await deck({ [manifest]: content }))).toBe(
      "failed"
    )
})
