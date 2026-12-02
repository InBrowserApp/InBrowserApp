import { readFileSync } from "node:fs"
import { utils, write } from "cfb"
import { strToU8, zipSync } from "fflate"
import { expect, test } from "vitest"
import { inspectWriterPackage } from "./inspect-writer-package"

const makeZip = (members: Record<string, string>) =>
  Uint8Array.from(
    zipSync(
      Object.fromEntries(
        Object.entries(members).map(([path, value]) => [path, strToU8(value)])
      )
    )
  ).buffer

const odtMime = "application/vnd.oasis.opendocument.text"
const manifestNs = "urn:oasis:names:tc:opendocument:xmlns:manifest:1.0"
const relsNs = "http://schemas.openxmlformats.org/package/2006/relationships"
const docxMime =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"
const wordDoc = {
  "[Content_Types].xml": `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
    <Override PartName="/content/main.xml" ContentType="${docxMime}"/>
  </Types>`,
  "_rels/.rels": `<Relationships xmlns="${relsNs}">
    <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="content/main.xml"/>
  </Relationships>`,
  "content/main.xml":
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"/>',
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
      makeZip({ ...wordDoc, "media/photo.png": "photo" }),
      "docx"
    )
  ).not.toThrow()
  expect(() => inspectWriterPackage(makeZip(wordDoc), "docx")).toThrow(
    "unsupported"
  )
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
