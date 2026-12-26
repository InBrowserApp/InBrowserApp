import {
  BlobReader,
  BlobWriter,
  TextReader,
  TextWriter,
  Uint8ArrayReader,
  ZipReader,
  ZipWriter,
  type FileEntry,
} from "@zip.js/zip.js"
import { expect, test, vi } from "vitest"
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
const ns = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
const root = "_rels/.rels"
const presentationRels = "ppt/_rels/presentation.xml.rels"
const link = (kind: string, target: string, uri = ns) =>
  `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="ref" Type="${uri}/${kind}" Target="${target}"/></Relationships>`
const presentation = (uri = ns) =>
  `<p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="${uri}"><p:sldIdLst><p:sldId id="256" r:id="ref"/></p:sldIdLst></p:presentation>`
async function deck(
  changes: Record<string, string | Uint8Array | undefined> = {}
) {
  const writer = new ZipWriter(new BlobWriter(), { useWebWorkers: false })
  await writer.add("ppt/", undefined, { directory: true })
  const parts = {
    [manifest]: types,
    [main]: presentation(),
    [root]: link("officeDocument", main),
    [presentationRels]: link("slide", "slides/slide1.xml"),
    "ppt/notesSlides/shared.png": "shared",
    [app]: "<Properties><Notes>1</Notes><Slides>1</Slides></Properties>",
    [notes]: "<notes>secret</notes>",
    "ppt/notesSlides/_rels/notesSlide1.xml.rels": "<Relationships/>",
    [rels]: `<r:Relationships xmlns:r="http://schemas.openxmlformats.org/package/2006/relationships"><r:Relationship Type="${ns}/notesSlide" Target="../notesSlides/notesSlide1.xml"/><r:Relationship Type="urn:vendor/notesSlide" Target="../media/image1.png"/><r:Relationship Type="${ns}/image" Target="../media/image1.png"/></r:Relationships>`,
    "ppt/media/image1.png": "picture",
    "ppt/notesMasters/notesMaster1.xml": "<master/>",
    "ppt/slides/slide1.xml": '<slide show="0"/>',
    ...changes,
  }
  for (const [path, data] of Object.entries(parts))
    if (data !== undefined)
      await writer.add(
        path,
        typeof data === "string"
          ? new TextReader(data)
          : new Uint8ArrayReader(data)
      )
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
  expect(JSON.stringify(output)).not.toMatch(/secret|notesSlide1/)
  expect(output[rels]).not.toContain(ns + "/notesSlide")
  expect(output[rels]).toContain("urn:vendor/notesSlide")
  expect(output["ppt/notesSlides/shared.png"]).toBe("shared")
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
    types.replace("/ppt/notesSlides", "xppt/notesSlides"),
    types.replace("presentationml.notesSlide", "other.notesSlide"),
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

test("rejects broken document and slide links before offering a copy", async () => {
  for (const change of [
    { [root]: "<Relationships/>" },
    { [root]: link("officeDocument", "other.xml") },
    { [root]: link("officeDocument", "").replace(' Target=""', "") },
    { [presentationRels]: undefined },
    { [presentationRels]: link("slide", "/" + notes) },
    {
      [presentationRels]: link("slide", "slides/slide1.xml").replace(
        'Id="ref"',
        'Id="other"'
      ),
    },
    { "ppt/slides/slide1.xml": undefined },
  ])
    expect(await removeNotes(await deck(change))).toBe("failed")
})
test("accepts strict relationship namespaces and absolute targets", async () => {
  const strict = "http://purl.oclc.org/ooxml/officeDocument/relationships"
  const file = await deck({
    [root]: link("officeDocument", "/" + main, strict),
    [main]: presentation(strict),
    [presentationRels]: link("slide", "/ppt/slides/slide1.xml", strict),
  })
  expect(await removeNotes(file)).toMatchObject({ removed: 1 })
})

test("handles an empty slide list with no notes count", async () => {
  const file = await deck({
    [main]: "<presentation/>",
    [app]: "<Properties/>",
    [presentationRels]: undefined,
    [notes]: undefined,
    [rels]: undefined,
    [manifest]: types.replace(
      /<Override PartName="\/ppt\/notesSlides[^>]+>/,
      ""
    ),
  })
  expect(await removeNotes(file)).toBe("empty")
  expect(
    await removeNotes(await deck({ [app]: "<Properties/>" }))
  ).toMatchObject({ removed: 1 })
})

test("does not report an empty deck when a slide links to undeclared notes", async () => {
  const file = await deck({
    [manifest]: types.replace(
      /<Override PartName="\/ppt\/notesSlides[^>]+>/,
      ""
    ),
    [notes]: undefined,
    [rels]: link("notesSlide", "../custom/private.xml"),
    "ppt/custom/private.xml": "<notes>private script</notes>",
  })
  expect(await removeNotes(file)).toBe("failed")
})

test("rejects incomplete identifiers, missing part attributes and signature declarations", async () => {
  for (const change of [
    { [manifest]: undefined },
    { [main]: presentation().replace('r:id="ref"', "") },
    { [presentationRels]: link("slide", "") },
    { [manifest]: types.replace(/<Override [^>]+>/, "<Override/>") },
    {
      [manifest]: types.replace(
        "</Types>",
        '<Override PartName="/signatures/sig.xml" ContentType="application/vnd.openxmlformats-package.digital-signature-xmlsignature+xml"/></Types>'
      ),
    },
  ])
    expect(await removeNotes(await deck(change))).toBe("failed")
})

test("limits oversized inputs and excessive ZIP entries before reading contents", async () => {
  const large = new File([], "large.pptx")
  Object.defineProperty(large, "size", { value: 256 * 1024 ** 2 + 1 })
  expect(await removeNotes(large)).toBe("limit")
  // Simulate a large central directory without building a 50,001-file archive.
  const entries = vi
    .spyOn(ZipReader.prototype, "getEntriesGenerator")
    .mockImplementationOnce(async function* () {
      for (let i = 0; i <= 50000; i++)
        yield { filename: "media/" + i } as FileEntry
      return true
    })
  try {
    expect(await removeNotes(new File([], "many.pptx"))).toBe("limit")
  } finally {
    entries.mockRestore()
  }
})

test("does not export a partial cleanup when a custom notes part uses a default type", async () => {
  const extra =
    '<Default Extension="notes" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/>'
  const file = await deck({
    [manifest]: types.replace("</Types>", extra + "</Types>"),
    [rels]: link("notesSlide", "../custom/private.notes"),
    "ppt/custom/private.notes": "<notes>private speaker script</notes>",
  })
  expect(await removeNotes(file)).toBe("failed")
})

test("rejects partial cleanup when a notes link points to a retained part", async () => {
  const file = await deck({
    [rels]: link("notesSlide", "../custom/private.xml"),
    "ppt/custom/private.xml": "<notes>private speaker script</notes>",
  })
  expect(await removeNotes(file)).toBe("failed")
  expect(
    await removeNotes(
      await deck({
        [rels]: link("notesSlide", "/" + notes),
      })
    )
  ).toMatchObject({ removed: 1 })
})

test("resolves relative part references and rejects unrelated origins", async () => {
  const file = await deck({
    [root]: link("officeDocument", "./ppt/presentation.xml"),
    [presentationRels]: link("slide", "./slides/slide1.xml"),
  })
  expect(await removeNotes(file)).toMatchObject({ removed: 1 })
  const external = link("slide", "https://example.org/ppt/slides/slide1.xml")
  expect(await removeNotes(await deck({ [presentationRels]: external }))).toBe(
    "failed"
  )
})

test("rewrites UTF-16 XML parts as readable UTF-8", async () => {
  function utf16(xml: string, littleEndian: boolean) {
    const text = '\uFEFF<?xml version="1.0" encoding="UTF-16"?>' + xml
    const bytes = new Uint8Array(text.length * 2)
    const view = new DataView(bytes.buffer)
    for (let i = 0; i < text.length; i++)
      view.setUint16(i * 2, text.charCodeAt(i), littleEndian)
    return bytes
  }
  const file = await deck({
    [manifest]: utf16(types, true),
    [rels]: utf16(link("notesSlide", "../notesSlides/notesSlide1.xml"), false),
  })
  const reply = await removeNotes(file)
  if (typeof reply === "string") throw new Error(reply)
  const reader = new ZipReader(new BlobReader(reply.blob), {
    useWebWorkers: false,
  })
  for await (const entry of reader.getEntriesGenerator()) {
    if (!entry.directory && [manifest, rels].includes(entry.filename)) {
      const text = await entry.getData(new TextWriter())
      expect(text).not.toMatch(/UTF-16|notesSlide/i)
    }
  }
  await reader.close()
  expect(await removeNotes(new File([reply.blob], "copy.pptx"))).toBe("empty")
})
