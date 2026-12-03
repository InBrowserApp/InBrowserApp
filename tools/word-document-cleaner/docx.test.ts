// @vitest-environment jsdom
import { strFromU8, strToU8, unzipSync, zipSync } from "fflate"
import { expect, it } from "vitest"
import { inspectDocx } from "./docx"

const word = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
const docxMime =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
const strict = "http://purl.oclc.org/ooxml/wordprocessingml/main"
const typesNs = "http://schemas.openxmlformats.org/package/2006/content-types"
const relsNs = "http://schemas.openxmlformats.org/package/2006/relationships"
const wordType =
  "application/vnd.openxmlformats-officedocument.wordprocessingml."
const cleanAll = { comments: true, revisions: true, properties: true }
const keepAll = { comments: false, revisions: false, properties: false }

function types(overrides: Record<string, string>) {
  return `<Types xmlns="${typesNs}">${Object.entries(overrides)
    .map(
      ([path, type]) => `<Override PartName="/${path}" ContentType="${type}"/>`
    )
    .join("")}</Types>`
}

function rels(entries: [string, string, boolean?][]) {
  return `<Relationships xmlns="${relsNs}">${entries
    .map(
      ([type, target, external], index) =>
        `<Relationship Id="rId${index + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/${type}" Target="${target}"${external ? ' TargetMode="External"' : ""}/>`
    )
    .join("")}</Relationships>`
}
const relPart = "_rels/.rels"
const typePart = "[Content_Types].xml"
const mainPart = "word/document.xml"
const documentRels = "word/_rels/document.xml.rels"
const settings = "word/settings.xml"
const core = "docProps/core.xml"
const header = "word/header1.xml"
const comments = "word/comments.xml"
const extended = "word/commentsExtended.xml"
const people = "review/reviewers.xml"
const media = "word/media/photo.png"
const thumb = "docProps/thumbnail.jpeg"

function body(contents: string, ns = word) {
  return `<w:document xmlns:w="${ns}" xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml"><w:body>${contents}</w:body></w:document>`
}
function run(text: string) {
  return `<w:r><w:t>${text}</w:t></w:r>`
}
function paragraph(text: string) {
  return `<w:p>${run(text)}</w:p>`
}
function docx(
  parts: Record<string, string | Uint8Array> = {},
  filename = "contract.docx"
) {
  const source = {
    [typePart]: types({ [mainPart]: `${wordType}document.main+xml` }),
    [relPart]: rels([["officeDocument", mainPart]]),
    [mainPart]: body(paragraph("Contract")),
    ...parts,
  }
  const archive = zipSync(
    Object.fromEntries(
      Object.entries(source).map(([name, part]) => [
        name,
        typeof part === "string" ? strToU8(part) : part,
      ])
    )
  )
  return new File([archive], filename, { type: docxMime })
}

async function output(file: Blob) {
  return unzipSync(new Uint8Array(await file.arrayBuffer()))
}

function xml(bytes: Uint8Array | undefined) {
  return new DOMParser().parseFromString(strFromU8(bytes!), "application/xml")
}

it("accepts changes and removes bundled comments and properties in a separate DOCX", async () => {
  const photoBytes = new Uint8Array([0, 101, 202, 255])
  const file = docx({
    [typePart]: types({
      [mainPart]: `${wordType}document.main+xml`,
      [settings]: `${wordType}settings+xml`,
      [header]: `${wordType}header+xml`,
      [comments]: `${wordType}comments+xml`,
      [extended]: "application/vnd.ms-word.commentsExtended+xml",
      [core]: "application/vnd.openxmlformats-package.core-properties+xml",
    }),
    [relPart]: rels([
      ["officeDocument", mainPart],
      ["core-properties", core],
      ["thumbnail", thumb],
    ]),
    [documentRels]: rels([
      ["comments", "comments.xml"],
      ["commentsExtended", "commentsExtended.xml"],
      ["people", "../review/reviewers.xml"],
      ["header", "header1.xml"],
      ["image", "media/photo.png"],
      ["hyperlink", "https://example.org/", true],
    ]),
    [mainPart]: body(`<w:p w:rsidR="123">
      <w:pPr><w:pStyle w:val="Current"/><w:pPrChange w:author="Prior editor"><w:pPr><w:pStyle w:val="Old"/></w:pPr></w:pPrChange></w:pPr>
      <w:commentRangeStart w:id="1"/>
      <w:ins w:author="Reviewer">${run("新条款")}</w:ins>
      <w:del w:author="Other"><w:r><w:delText>DELETED</w:delText></w:r></w:del>
      <w:commentRangeEnd w:id="1"/><w:r><w:commentReference w:id="1"/></w:r>
    </w:p>`),
    [comments]: "<comments>Private comment</comments>",
    [extended]: "<commentsEx/>",
    [people]: "<people>Reviewer</people>",
    "word/_rels/comments.xml.rels": rels([
      ["hyperlink", "https://example.org/private", true],
    ]),
    [core]: "<core>Private author</core>",
    [settings]: `<w:settings xmlns:w="${word}"><w:trackRevisions/><w:rsids/><w:docVars/><w:zoom w:percent="100"/></w:settings>`,
    [header]: `<w:hdr xmlns:w="${word}"><w:p><w:moveFrom>${run("Old header")}</w:moveFrom><w:moveTo>${run("Final header")}</w:moveTo></w:p></w:hdr>`,
    [media]: photoBytes,
    [thumb]: photoBytes,
  })
  const inspection = await inspectDocx(file)
  expect(inspection.findings).toEqual(cleanAll)

  const revisionOnly = await output(
    await inspection.clean({ ...keepAll, revisions: true })
  )
  expect(revisionOnly[comments]).toBeDefined()
  expect(revisionOnly[core]).toBeDefined()
  expect(strFromU8(revisionOnly[mainPart]!)).not.toContain("DELETED")
  expect(strFromU8(revisionOnly[mainPart]!)).toContain("commentRangeStart")

  const propertiesOnly = await output(
    await inspection.clean({ ...keepAll, properties: true })
  )
  expect(propertiesOnly[core]).toBeUndefined()
  expect(propertiesOnly[comments]).toBeDefined()
  expect(strFromU8(propertiesOnly[mainPart]!)).toContain("DELETED")

  const cleaned = await inspection.clean(cleanAll)
  expect(cleaned.type).toBe(docxMime)
  const parts = await output(cleaned)
  expect(Object.keys(parts)).toEqual(
    expect.arrayContaining([mainPart, documentRels, settings, header, media])
  )
  for (const name of [
    comments,
    extended,
    people,
    core,
    thumb,
    "word/_rels/comments.xml.rels",
  ])
    expect(parts[name]).toBeUndefined()
  expect(parts[media]).toEqual(photoBytes)

  const cleanedMain = xml(parts[mainPart])
  expect(cleanedMain.getElementsByTagNameNS(word, "t")[0]?.textContent).toBe(
    "新条款"
  )
  const mainXml = strFromU8(parts[mainPart]!)
  expect(mainXml).toContain('w:val="Current"')
  expect(mainXml).not.toMatch(/reviewer|author|comment|DELETED|rsid|Old/i)
  expect(strFromU8(parts[header]!)).toContain("Final header")
  expect(strFromU8(parts[header]!)).not.toContain("Old header")
  expect(strFromU8(parts[settings]!)).toContain("w:zoom")
  expect(strFromU8(parts[settings]!)).toContain("w:docVars")
  expect(strFromU8(parts[typePart]!)).not.toMatch(/core.xml|comments/i)
  expect(strFromU8(parts[documentRels]!)).toContain("https://example.org/")
  expect(strFromU8(parts[documentRels]!)).not.toMatch(/comments|reviewers/i)

  expect(
    (await inspectDocx(new File([cleaned], "clean.docx"))).findings
  ).toEqual(keepAll)
  expect(await inspection.clean(keepAll)).toBe(file)
  expect((await inspectDocx(file)).findings).toEqual(cleanAll)
})

it("combines paragraph marks and accepts row, cell, move and conflict revisions", async () => {
  const contents = `
    <w:p><w:pPr><w:rPr><w:del/></w:rPr></w:pPr>${run("A")}</w:p>
    <w:bookmarkStart w:id="3"/>
    <w:p><w:pPr><w:rPr><w:del/></w:rPr></w:pPr>${run("B")}</w:p>
    <w:p><w:pPr><w:pStyle w:val="Final"/></w:pPr>${run("C")}</w:p>
    <w:p><w14:conflictIns>${run("Keep")}</w14:conflictIns><w14:conflictDel>${run("Discard")}</w14:conflictDel></w:p>
    <w:tbl>
      <w:tr><w:trPr><w:del/></w:trPr><w:tc>${paragraph("Deleted row")}</w:tc></w:tr>
      <w:tr><w:tc><w:tcPr><w:cellDel/></w:tcPr>${paragraph("Deleted cell")}</w:tc>
        <w:tc><w:tcPr><w:cellMerge w:vMerge="rest"/></w:tcPr>${paragraph("First cell")}</w:tc></w:tr>
      <w:tr><w:tc><w:tcPr><w:cellMerge w:vMerge="cont"/></w:tcPr>${paragraph("Next cell")}</w:tc></w:tr>
    </w:tbl>
    <w:p><w:pPr><w:rPr><w:del/></w:rPr></w:pPr>${run("Last")}</w:p>
  `
  const inspection = await inspectDocx(
    docx({ [mainPart]: body(contents, strict) })
  )
  const parts = await output(await inspection.clean(cleanAll))
  const result = xml(parts[mainPart])
  const paragraphs = Array.from(result.getElementsByTagNameNS(strict, "p")).map(
    (p) =>
      Array.from(
        p.getElementsByTagNameNS(strict, "t"),
        (node) => node.textContent
      ).join("")
  )
  expect(paragraphs).toEqual(["ABC", "Keep", "First cell", "Next cell", "Last"])
  expect(strFromU8(parts[mainPart]!)).toContain("bookmarkStart")
  expect(strFromU8(parts[mainPart]!)).toContain('w:val="Final"')
  expect(
    Array.from(result.getElementsByTagNameNS(strict, "vMerge")).map((el) =>
      el.getAttributeNS(strict, "val")
    )
  ).toEqual(["restart", "continue"])
})

it("recognizes a clean DOCX with a relocated, UTF-16 document part", async () => {
  const main = "custom/contract draft.xml"
  const encoded = Uint8Array.from([
    0xff,
    0xfe,
    ...Array.from(body(paragraph("Ready")), (character) => [
      character.charCodeAt(0),
      character.charCodeAt(0) >> 8,
    ]).flat(),
  ])
  const inspection = await inspectDocx(
    docx(
      {
        [relPart]: rels([["officeDocument", "custom/contract%20draft.xml"]]),
        [typePart]: types({
          ["custom/contract%20draft.xml"]: `${wordType}document.main+xml`,
        }),
        [main]: encoded,
      },
      "contract.DOCX"
    )
  )
  expect(inspection.findings).toEqual(keepAll)
})

it.each([
  new File(["not a ZIP"], "fake.docx"),
  docx({}, "legacy.doc"),
  docx({ [typePart]: "<broken" }),
  docx({ [typePart]: types({ [mainPart]: "application/other" }) }),
  docx({
    [relPart]: rels([["officeDocument", "https://example.net/word.xml"]]),
  }),
  docx({
    [relPart]: rels([["officeDocument", "https://example.net/word.xml", true]]),
  }),
  docx({ [mainPart]: new Uint8Array() }),
  docx({ [mainPart]: `<!DOCTYPE w:document>${body("")}` }),
  docx({ [mainPart]: `<w:document xmlns:w="${word}"/>` }),
  docx({ [mainPart]: "<bad/>" }),
])("rejects unsupported or unreadable input ($name)", async (file) => {
  await expect(inspectDocx(file)).rejects.toThrow(/.+/)
})

it("drops deleted links and exclusive embedded parts while keeping shared assets", async () => {
  const relNs =
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  const chart = "word/charts/private.xml"
  const chartRels = "word/charts/_rels/private.xml.rels"
  const privateImage = "word/media/private.png"
  const file = docx({
    [mainPart]: body(`<w:p xmlns:r="${relNs}">
      <w:del>
        <w:hyperlink r:id="rId1">${run("Private link")}</w:hyperlink>
        <w:r><w:drawing r:embed="rId2"/><w:drawing r:embed="rId3"/></w:r>
      </w:del>
      <w:r><w:drawing r:embed="rId3"/></w:r>
    </w:p>`),
    [documentRels]: rels([
      ["hyperlink", "https://example.org/private", true],
      ["chart", "charts/private.xml"],
      ["image", "media/photo.png"],
    ]),
    [chart]: "<chart/>",
    [chartRels]: rels([["image", "../media/private.png"]]),
    [privateImage]: "private bytes",
    [media]: "shared bytes",
    [settings]: `<w:settings xmlns:w="${word}"><w:trackRevisions w:val="0"/></w:settings>`,
    [typePart]: types({
      [mainPart]: `${wordType}document.main+xml`,
      [settings]: `${wordType}settings+xml`,
      [chart]:
        "application/vnd.openxmlformats-officedocument.drawingml.chart+xml",
    }),
  })
  const inspection = await inspectDocx(file)
  expect(inspection.findings).toEqual({ ...keepAll, revisions: true })
  const cleaned = await output(
    await inspection.clean({ ...keepAll, revisions: true })
  )
  expect(cleaned[chart]).toBeUndefined()
  expect(cleaned[chartRels]).toBeUndefined()
  expect(cleaned[privateImage]).toBeUndefined()
  expect(strFromU8(cleaned[media]!)).toBe("shared bytes")
  expect(strFromU8(cleaned[documentRels]!)).toContain("rId3")
  expect(strFromU8(cleaned[documentRels]!)).not.toMatch(/private|rId[12]/)
  expect(strFromU8(cleaned[typePart]!)).not.toContain(chart)
})
