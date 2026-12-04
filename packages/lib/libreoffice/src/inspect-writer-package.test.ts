import { readFileSync } from "node:fs"
import { utils, write } from "cfb"
import { strToU8, zipSync } from "fflate"
import { expect, test } from "vitest"
import { inspectWriterPackage } from "./inspect-writer-package"

const makeZip = (members: Record<string, string | Uint8Array>) =>
  Uint8Array.from(
    zipSync(
      Object.fromEntries(
        Object.entries(members).map(([path, value]) => [
          path,
          typeof value === "string" ? strToU8(value) : value,
        ])
      )
    )
  ).buffer

const odtMime = "application/vnd.oasis.opendocument.text"
const manifestNs = "urn:oasis:names:tc:opendocument:xmlns:manifest:1.0"
const relsNs = "http://schemas.openxmlformats.org/package/2006/relationships"
const docxMime =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"
const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])
const relationshipType =
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
const documentXml = (image: string) =>
  '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" ' +
  'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="' +
  relationshipType +
  '">' +
  image +
  "</w:document>"
const wordDoc = {
  "[Content_Types].xml": `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
    <Override PartName="/content/main.xml" ContentType="${docxMime}"/>
  </Types>`,
  "_rels/.rels": `<Relationships xmlns="${relsNs}">
    <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="content/main.xml"/>
  </Relationships>`,
  "content/main.xml": documentXml('<a:blip r:embed="rId2"/>'),
  "content/_rels/main.xml.rels": `<Relationships xmlns="${relsNs}">
    <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/photo.png"/>
  </Relationships>`,
}

test("accepts real ODT text with page styles and pictures", () => {
  const input = readFileSync(
    "tools/odt-to-pdf-converter/fixtures/page-styles.odt"
  )
  expect(() =>
    inspectWriterPackage(Uint8Array.from(input).buffer, "odt")
  ).not.toThrow()
})

test("finds a DOCX main part by relationship and requires its embedded picture", () => {
  expect(() =>
    inspectWriterPackage(
      makeZip({ ...wordDoc, "media/photo.png": png }),
      "docx"
    )
  ).not.toThrow()
  expect(() => inspectWriterPackage(makeZip(wordDoc), "docx")).toThrow(
    "unsupported"
  )
})

test("rejects a corrupt PNG that is used in a DOCX", () => {
  const input = makeZip({ ...wordDoc, "media/photo.png": "broken PNG" })
  expect(() => inspectWriterPackage(input, "docx")).toThrow("unsupported")
})

test("uses a valid embedded copy and ignores an unused external image link", () => {
  const linked = wordDoc["content/_rels/main.xml.rels"].replace(
    "</Relationships>",
    '<Relationship Id="rId3" Type="' +
      relationshipType +
      '/image" Target="https://example.invalid/photo.png" TargetMode="External"/></Relationships>'
  )
  const available = {
    ...wordDoc,
    "media/photo.png": png,
    "content/_rels/main.xml.rels": linked,
  }
  expect(() => inspectWriterPackage(makeZip(available), "docx")).not.toThrow()
  for (const [attribute, valid] of [
    ['r:embed="rId2" r:link="rId3"', true],
    ['r:link="rId3"', false],
    ['r:embed="rId88" r:link="rId3"', false],
  ] as const) {
    const source = makeZip({
      ...available,
      "content/main.xml": documentXml("<a:blip " + attribute + "/>"),
    })
    if (valid) expect(() => inspectWriterPackage(source, "docx")).not.toThrow()
    else
      expect(() => inspectWriterPackage(source, "docx")).toThrow("unsupported")
  }
})

test("refuses a missing embedded image relationship in the main document", () => {
  const members = {
    ...wordDoc,
    "content/_rels/main.xml.rels": `<Relationships xmlns="${relsNs}"/>`,
  }
  expect(() => inspectWriterPackage(makeZip(members), "docx")).toThrow(
    "unsupported"
  )
})

test("allows an empty optional ODT member and checks a referenced PNG", () => {
  const members = {
    "META-INF/manifest.xml":
      '<m:manifest xmlns:m="' +
      manifestNs +
      '">' +
      '<m:file-entry m:full-path="/" m:media-type="' +
      odtMime +
      '"/>' +
      '<m:file-entry m:full-path="content.xml" m:media-type="text/xml"/>' +
      '<m:file-entry m:full-path="custom/empty.txt" m:media-type="text/plain"/></m:manifest>',
    "content.xml":
      '<draw:image xmlns:draw="urn:oasis:names:tc:opendocument:xmlns:drawing:1.0" xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="Pictures/photo.png"/>',
    "custom/empty.txt": "",
  }
  expect(() =>
    inspectWriterPackage(
      makeZip({ ...members, "Pictures/photo.png": png }),
      "odt"
    )
  ).not.toThrow()
  expect(() =>
    inspectWriterPackage(
      makeZip({ ...members, "Pictures/photo.png": "broken PNG" }),
      "odt"
    )
  ).toThrow("unsupported")
})

test("reports an encrypted ODT before inspecting its content", () => {
  const input = makeZip({
    "META-INF/manifest.xml": `<m:manifest xmlns:m="${manifestNs}">
      <m:file-entry m:full-path="/" m:media-type="${odtMime}"/>
      <m:file-entry m:full-path="content.xml"><m:encryption-data/></m:file-entry>
    </m:manifest>`,
    "content.xml": "encrypted content",
  })
  expect(() => inspectWriterPackage(input, "odt")).toThrow("protected")
})

test("reports a DOCX stored in an encrypted compound package", () => {
  const archive = utils.cfb_new()
  utils.cfb_add(archive, "EncryptedPackage", new Uint8Array([1, 2, 3]))
  const bytes = Uint8Array.from(write(archive, { type: "array" }) as Uint8Array)
  expect(() => inspectWriterPackage(bytes.buffer, "docx")).toThrow("protected")
})

test("checks the OpenDocument presentation MIME independently of Writer", () => {
  const mime = "application/vnd.oasis.opendocument.presentation"
  const input = makeZip({
    mimetype: mime,
    "META-INF/manifest.xml": `<manifest:manifest xmlns:manifest="${manifestNs}">
      <manifest:file-entry manifest:full-path="/" manifest:media-type="${mime}"/>
    </manifest:manifest>`,
    "content.xml": "<presentation/>",
  })
  expect(() => inspectWriterPackage(input, "odp")).not.toThrow()
  expect(() => inspectWriterPackage(input, "odt")).toThrow("invalid")
})
