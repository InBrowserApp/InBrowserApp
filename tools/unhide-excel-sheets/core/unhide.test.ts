import {
  BlobReader,
  BlobWriter,
  TextReader,
  TextWriter,
  ZipReader,
  ZipWriter,
  type FileEntry,
} from "@zip.js/zip.js"
import { expect, test } from "vitest"
import { unhide } from "./unhide"

const main = "xl/workbook.xml"
const root = "_rels/.rels"
const rels = "xl/_rels/workbook.xml.rels"
const manifest = "[Content_Types].xml"
const ns = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
const bookNS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
const types =
  '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/chartsheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml"/></Types>'
const sheet = (name: string, id: string, state = "") =>
  `<sheet name="${name}" r:id="${id}" ${state ? 'state="' + state + '"' : ""}/>`
const list =
  sheet("Main", "s1") +
  sheet("R&amp;D", "s2", "hidden") +
  sheet("Archive", "s3", "veryHidden")
const book = (sheets = list, extra = "") =>
  `<workbook xmlns="${bookNS}" xmlns:r="${ns}">${extra}<sheets>${sheets}</sheets></workbook>`
const link = (id: string, kind: string, target: string) =>
  `<Relationship Id="${id}" Type="${ns}/${kind}" Target="${target}"/>`
const links = (body: string) =>
  `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${body}</Relationships>`
const targets =
  link("s1", "worksheet", "worksheets/sheet1.xml") +
  link("s2", "worksheet", "/xl/worksheets/sheet2.xml") +
  link("s3", "chartsheet", "chartsheets/sheet3.xml")
const first = "xl/worksheets/sheet1.xml"
const formula = "<worksheet><f>Archive!B2</f></worksheet>"
async function archive(changes: Record<string, string | undefined> = {}) {
  const writer = new ZipWriter(new BlobWriter(), { useWebWorkers: false })
  await writer.add("xl/", undefined, { directory: true })
  for (const [path, text] of Object.entries({
    [main]: book(),
    [manifest]: types,
    [root]: links(link("w", "officeDocument", main)),
    [rels]: links(targets),
    [first]: formula,
    "xl/worksheets/sheet2.xml": "<worksheet/>",
    "xl/chartsheets/sheet3.xml": "<chartsheet/>",
    ...changes,
  }))
    if (text !== undefined) await writer.add(path, new TextReader(text))
  return new File([await writer.close()], "Report.XLSX")
}

test("reveals both states, preserves formula data and produces an idempotent copy", async () => {
  const file = await archive()
  const reply = await unhide(file)
  if (typeof reply === "string") throw new Error(reply)
  expect(reply.sheets).toEqual([
    { name: "R&D", state: "hidden" },
    { name: "Archive", state: "veryHidden" },
  ])
  const reader = new ZipReader(new BlobReader(reply.blob), {
    useWebWorkers: false,
  })
  const entries = await reader.getEntries()
  const text = (path: string) =>
    (entries.find((e) => e.filename === path) as FileEntry).getData(
      new TextWriter(),
      { checkSignature: true }
    )
  expect(await text(first)).toBe(formula)
  expect(await text(main)).not.toMatch(/hidden/i)
  await reader.close()
  expect(await unhide(new File([reply.blob], "visible.xlsx"))).toBe("empty")
})
test("supports strict namespaces and ignores non-sheet and external relationships", async () => {
  const strict = "http://purl.oclc.org/ooxml/officeDocument/relationships"
  const file = await archive({
    [main]: book(list, '<workbookProtection lockStructure="false"/>')
      .replace(bookNS, "http://purl.oclc.org/ooxml/spreadsheetml/main")
      .replace(ns, strict),
    [rels]: links(
      targets +
        link("s4", "styles", "styles.xml") +
        '<Relationship Id="web" Target="https://example.org/" TargetMode="External"/>'
    ).replaceAll(ns, strict),
  })
  expect(await unhide(file)).toHaveProperty("sheets")
})
test("respects workbook structure protection", async () => {
  expect(
    await unhide(
      await archive({
        [main]: book(list, '<workbookProtection lockStructure="1"/>'),
      })
    )
  ).toBe("protected")
})
test("rejects invalid package structure and broken references", async () => {
  for (const changes of [
    { [main]: undefined },
    { [manifest]: "<Types/>" },
    { [manifest]: types.replace("/xl/workbook.xml", "/xl/other.xml") },
    {
      [manifest]: types
        .replace("Types xmlns", "Wrong xmlns")
        .replace("</Types>", "</Wrong>"),
    },
    { [main]: "<!DOCTYPE workbook>" + book() },
    { [main]: "<invalid>" },
    { [main]: "<workbook/>" },
    { [main]: book("") },
    { [main]: book().replaceAll("sheets", "other") },
    { [main]: book(sheet("X", "s1", "other")) },
    { [main]: book(sheet("", "s1")) },
    { [main]: book(list + sheet("Other", "s1")) },
    { [main]: book().replace('r:id="s1"', "") },
    { [root]: links("") },
    {
      [root]: links(
        link("w", "officeDocument", main).replace(
          ' Target="xl/workbook.xml"',
          ""
        )
      ),
    },
    { [root]: links(link("w", "officeDocument", "wrong")) },
    {
      [root]: links(
        link("w", "officeDocument", main).replace(
          "/>",
          ' TargetMode="External"/>'
        )
      ),
    },
    { [rels]: links(targets + targets) },
    {
      [rels]: links(
        targets.replace("worksheets/sheet1.xml", "https://example.org/")
      ),
    },
    { [first]: undefined },
    { [manifest]: types.replace("sheet.main", "macroEnabled.main") },
    { "xl/vbaProject.bin": "code" },
    { "_xmlsignatures/sig1.xml": "sig" },
    { "XL/WORKBOOK.XML": "duplicate" },
  ])
    expect(await unhide(await archive(changes))).toBe("failed")
  expect(await unhide(new File([], "Report.xls"))).toBe("failed")
  expect(await unhide(new File(["oops"], "Report.xlsx"))).toBe("failed")
})
test("limits file and metadata size before parsing XML", async () => {
  expect(
    await unhide({ name: "huge.xlsx", size: 65 * 1024 ** 2 } as File)
  ).toBe("limit")
  expect(
    await unhide(await archive({ [main]: " ".repeat(4 * 1024 ** 2 + 1) }))
  ).toBe("limit")
})

test("rejects signatures outside the usual directory and conflicting manifests", async () => {
  for (const tag of [
    '<Default Extension="sigs" ContentType="application/vnd.openxmlformats-package.digital-signature-origin"/>',
    '<Override PartName="/custom/signature.xml" ContentType="application/vnd.openxmlformats-package.digital-signature-xmlsignature+xml"/>',
    '<Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/xml"/>',
  ]) {
    expect(
      await unhide(
        await archive({
          [manifest]: types.replace("</Types>", tag + "</Types>"),
        })
      )
    ).toBe("failed")
  }
  const signed = links(
    link("book", "officeDocument", main) +
      '<Relationship Id="signature" Type="http://schemas.openxmlformats.org/package/2006/relationships/digital-signature/origin" Target="custom/origin.sigs"/>'
  )
  expect(await unhide(await archive({ [root]: signed }))).toBe("failed")
})
test("checks sheet types, direct children and case-insensitive sheet names", async () => {
  const wrong = targets.replace("/xl/worksheets/sheet2.xml", "/xl/styles.xml")
  expect(
    await unhide(
      await archive({ [rels]: links(wrong), "xl/styles.xml": "<styleSheet/>" })
    )
  ).toBe("failed")
  expect(
    await unhide(await archive({ [main]: book().replace("Archive", "MAIN") }))
  ).toBe("failed")
  expect(
    await unhide(
      await archive({ [main]: book("<nested>" + list + "</nested>") })
    )
  ).toBe("failed")
})
