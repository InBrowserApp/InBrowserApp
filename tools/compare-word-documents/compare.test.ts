import { strToU8, zipSync } from "fflate"
import { expect, it } from "vitest"
import { compareFiles } from "./compare"
import { readDocx } from "@workspace/document-reader/docx-text"

const wordNamespace =
  "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
const markupNamespace =
  "http://schemas.openxmlformats.org/markup-compatibility/2006"

function docx(body: string, name = "draft.docx") {
  const xml = `<w:document xmlns:w="${wordNamespace}" xmlns:mc="${markupNamespace}"><w:body>${body}</w:body></w:document>`
  const bytes = zipSync({
    "word/document.xml": strToU8(xml),
    "word/header1.xml": strToU8("<header>Outside the body</header>"),
  })
  return new File([bytes.slice().buffer], name)
}

function paragraph(text: string) {
  return `<w:p><w:r><w:t>${text}</w:t></w:r></w:p>`
}

it("uses body paragraphs and table cells in document order", async () => {
  const file = docx(`
    <w:p>
      <w:r><w:t>Before</w:t><w:tab/><w:t>&amp; after</w:t><w:br/><w:t>Next</w:t><w:br w:type="page"/><w:cr/><w:noBreakHyphen/></w:r>
      <w:del><w:r><w:delText>removed</w:delText></w:r></w:del>
      <w:ins><w:r><w:t>inserted</w:t></w:r></w:ins>
      <w:moveFrom><w:r><w:t>moved from here</w:t></w:r></w:moveFrom>
      <w:moveTo><w:r><w:t> here</w:t></w:r></w:moveTo>
      <w:r><w:drawing><w:txbxContent>${paragraph("Drawing label")}</w:txbxContent></w:drawing></w:r>
      <mc:AlternateContent>
        <mc:Choice Requires="w"><w:r><w:t> chosen</w:t></w:r></mc:Choice>
        <mc:Fallback><w:r><w:t> duplicate</w:t></w:r></mc:Fallback>
      </mc:AlternateContent>
    </w:p>
    <w:tbl><w:tr><w:tc>${paragraph("First cell")}</w:tc><w:tc>${paragraph("Second cell")}</w:tc></w:tr></w:tbl>
  `)
  await expect(readDocx(file, "compare")).resolves.toBe(
    "Before\t& after\nNext\n‑inserted here chosen\nFirst cell\nSecond cell"
  )
})

it("highlights words changed in context", async () => {
  const result = await compareFiles(
    docx(paragraph("Delivery by Friday."), "original.docx"),
    docx(paragraph("Delivery by Monday."), "revised.DOCX")
  )
  expect(result).toMatchObject({
    kind: "changes",
    parts: [
      { value: "Delivery by " },
      { value: "Friday", removed: true },
      { value: "Monday", added: true },
      { value: "." },
    ],
  })
})

it("keeps surrounding words in Chinese when a phrase changes", async () => {
  const result = await compareFiles(
    docx(paragraph("我们周五发送。")),
    docx(paragraph("我们周一发送。"))
  )
  expect(result).toMatchObject({
    kind: "changes",
    parts: [
      { value: "我们" },
      { value: "周五", removed: true },
      { value: "周一", added: true },
      { value: "发送。" },
    ],
  })
})

it("matches accepted text after tracked deletions of a row, cell, and paragraph break", async () => {
  const tracked = docx(`
    <w:p><w:pPr><w:rPr><w:del w:id="1"/></w:rPr></w:pPr>
      <w:r><w:t xml:space="preserve">This line </w:t></w:r>
    </w:p>
    ${paragraph("continues.")}
    <w:tbl>
      <w:tr><w:trPr><w:del w:id="2"/></w:trPr><w:tc>${paragraph("Deleted row")}</w:tc></w:tr>
      <w:tr>
        <w:tc><w:tcPr><w:cellDel w:id="3"/></w:tcPr>${paragraph("Deleted cell")}</w:tc>
        <w:tc>${paragraph("Kept cell")}</w:tc>
      </w:tr>
    </w:tbl>
  `)
  const accepted = docx(`${paragraph("This line continues.")}
    <w:tbl><w:tr><w:tc>${paragraph("Kept cell")}</w:tc></w:tr></w:tbl>`)
  await expect(compareFiles(tracked, accepted)).resolves.toEqual({
    kind: "same",
  })
})

it("follows the document relationship to a renamed internal part", async () => {
  const bytes = zipSync({
    "_rels/.rels":
      strToU8(`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
      <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/main.xml"/>
    </Relationships>`),
    "word/main.xml": strToU8(
      `<w:document xmlns:w="${wordNamespace}"><w:body>${paragraph("Main text")}</w:body></w:document>`
    ),
    "word/document.xml": strToU8(
      `<w:document xmlns:w="${wordNamespace}"><w:body>${paragraph("Unused part")}</w:body></w:document>`
    ),
  })
  await expect(
    readDocx(new File([bytes.slice().buffer], "renamed.docx"), "compare")
  ).resolves.toBe("Main text")
})

it("distinguishes matching text, unreadable files, and documents without text", async () => {
  const same = docx(paragraph("Same body"))
  await expect(compareFiles(same, same)).resolves.toEqual({ kind: "same" })
  await expect(
    compareFiles(same, docx("<w:p/>", "blank.docx"))
  ).resolves.toEqual({
    kind: "noText",
    name: "blank.docx",
  })
  await expect(
    compareFiles(new File(["broken"], "bad.docx"), same)
  ).resolves.toEqual({
    kind: "invalid",
    name: "bad.docx",
  })
  await expect(
    compareFiles(same, docx("<w:p>", "malformed.docx"))
  ).resolves.toEqual({
    kind: "invalid",
    name: "malformed.docx",
  })
  await expect(
    compareFiles(same, docx(paragraph("old"), "legacy.doc"))
  ).resolves.toEqual({
    kind: "invalid",
    name: "legacy.doc",
  })
})

it("does not apply text export limits to comparison", async () => {
  const file = docx(paragraph("Large media"))
  Object.defineProperty(file, "size", { value: 65 * 1024 * 1024 })
  await expect(
    compareFiles(file, docx(paragraph("Large media")))
  ).resolves.toEqual({ kind: "same" })
})
