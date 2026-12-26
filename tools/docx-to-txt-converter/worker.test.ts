import { zipSync, strToU8 } from "fflate"
import { afterEach, expect, test, vi } from "vitest"
import "./worker"
afterEach(() => vi.restoreAllMocks())

async function convert(file: File) {
  const reply = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  await self.onmessage!(new MessageEvent("message", { data: file }))
  const result = reply.mock.calls.at(-1)![0]
  reply.mockRestore()
  return result
}
function word(
  body: string,
  name = "report.docx",
  extra: Record<string, Uint8Array> = {}
) {
  const xml =
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
    body +
    "</w:body></w:document>"
  const bytes = zipSync({ "word/document.xml": strToU8(xml), ...extra })
  return new File([bytes.slice().buffer], name)
}

test("extracts Unicode literally, skipping tab settings, deleted text, comments, headers and field instructions", async () => {
  const file = word(
    `<w:p><w:pPr><w:tabs><w:tab w:pos="1800"/></w:tabs></w:pPr>
 <w:r><w:t>中文 *&amp;*</w:t><w:tab/><w:t>Α</w:t><w:br/><w:instrText>SECRET</w:instrText></w:r>
 <w:del><w:r><w:delText>old</w:delText></w:r></w:del><w:ins><w:r><w:t>new</w:t></w:r></w:ins></w:p>
 <w:p/><w:tbl><w:tr><w:tc><w:p><w:r><w:t>12.50</w:t></w:r></w:p></w:tc></w:tr></w:tbl>`,
    "report.DOTM",
    {
      "word/header1.xml": strToU8("header"),
      "word/comments.xml": strToU8("comment"),
    }
  )
  expect(await convert(file)).toMatchObject({
    text: "中文 *&*\tΑ\nnew\n\n12.50",
  })
})

test("identifies images without text, unreadable files and unsupported or encrypted formats", async () => {
  expect(
    await convert(word("<w:p><w:r><w:drawing/></w:r></w:p>", "scan.docm"))
  ).toEqual({ error: "noText" })
  for (const name of ["broken.docx", "not.docx.zip"])
    expect(await convert(new File(["invalid"], name))).toEqual({
      error: "invalid",
    })
  expect(await convert(new File([], "legacy.doc"))).toEqual({
    error: "protected",
  })
  expect(
    await convert(
      new File(
        [new Uint8Array([208, 207, 17, 224, 161, 177, 26, 225])],
        "encrypted.docx"
      )
    )
  ).toEqual({ error: "protected" })
})

test("rejects oversized files before reading, oversized XML before parsing and external document targets", async () => {
  const large = word("")
  Object.defineProperty(large, "size", { value: 64 * 1024 * 1024 + 1 })
  expect(await convert(large)).toEqual({ error: "resource" })
  expect(
    await convert(
      word("", "a.dotx", {
        "word/document.xml": new Uint8Array(16 * 1024 * 1024 + 1),
      })
    )
  ).toEqual({ error: "resource" })
  const rel = strToU8(
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" TargetMode="External" Target="https://example.com"/></Relationships>'
  )
  expect(await convert(word("", "a.docx", { "_rels/.rels": rel }))).toEqual({
    error: "invalid",
  })
})

test("keeps tab and layout breaks between words in UTF-8 text", async () => {
  const result = await convert(
    word(
      '<w:p><w:r><w:t>Part</w:t><w:br w:type="page"/><w:t>Two</w:t><w:br w:type="column"/><w:t>三</w:t><w:ptab/><w:t>4</w:t></w:r></w:p>'
    )
  )
  expect(result.text).toBe("Part\nTwo\n三\t4")
  expect(result.blob.type).toBe("text/plain;charset=utf-8")
  expect(await result.blob.text()).toBe(result.text)
})

test("exports ruby base text without prepending its phonetic guide", async () => {
  const result = await convert(
    word(
      `<w:p><w:r><w:ruby><w:rubyPr/>
      <w:rt><w:r><w:t>とうきょう</w:t></w:r></w:rt>
      <w:rubyBase><w:r><w:t>東京</w:t></w:r></w:rubyBase>
      </w:ruby></w:r><w:r><w:t>駅</w:t></w:r></w:p>`
    )
  )
  expect(result.text).toBe("東京駅")
})

test("rejects a changed body even when the XML still parses", async () => {
  const body = strToU8(
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>1000</w:t></w:r></w:p></w:body></w:document>'
  )
  const bytes = zipSync({ "word/document.xml": body }, { level: 0 })
  const index = new TextDecoder("latin1").decode(bytes).indexOf("1000")
  expect(index).toBeGreaterThan(0)
  bytes[index] = "9".charCodeAt(0)
  expect(
    await convert(new File([bytes.slice().buffer], "changed.docx"))
  ).toEqual({ error: "invalid" })
})

test("joins a moved paragraph mark at its source and keeps the destination break", async () => {
  const result = await convert(
    word(`
    <w:p><w:pPr><w:rPr><w:moveFrom/></w:rPr></w:pPr><w:r><w:t>A</w:t></w:r></w:p>
    <w:p><w:pPr><w:rPr><w:moveTo/></w:rPr></w:pPr><w:r><w:t>B</w:t></w:r></w:p>
    <w:p><w:r><w:t>C</w:t></w:r></w:p>`)
  )
  expect(result.text).toBe("AB\nC")
})
