// @vitest-environment jsdom
import { File as NodeFile } from "node:buffer"
import { zipSync, strToU8 } from "fflate"
import { expect, test } from "vitest"
import { extract } from "./extract"
const ns =
  'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
const rels = (body: string) =>
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  body +
  "</Relationships>"
const link =
  '<w:hyperlink r:id="l"><w:r><w:t>Read </w:t><w:t>this</w:t></w:r></w:hyperlink>'
const destination = (url: string) =>
  '<Relationship Type="rel/hyperlink" TargetMode="External" Target="' +
  url +
  '" Id="l"/>'
function read(body: string, extra: Record<string, string> = {}) {
  const files = {
    "_rels/.rels": rels(
      '<Relationship Type="officeDocument" Target="word/content.xml"/>'
    ),
    "word/content.xml":
      "<w:document " + ns + "><w:body>" + body + "</w:body></w:document>",
    ...extra,
  }
  const zip = zipSync(
    Object.fromEntries(Object.entries(files).map(([k, v]) => [k, strToU8(v)]))
  )
  return extract(
    new NodeFile([zip], "test.docx") as unknown as File,
    new AbortController().signal
  )
}
test("resolves each part independently and keeps repeated occurrences, not deleted or unused links", async () => {
  const results = await read(
    "<w:p/><w:tbl><w:p>" +
      link +
      link +
      "<w:del>" +
      link +
      "</w:del></w:p></w:tbl>",
    {
      "word/_rels/content.xml.rels": rels(
        destination("https://example.org") +
          '<Relationship Type="rel/header" Target="h.xml"/><Relationship Type="rel/hyperlink" Id="x" Target="unused" TargetMode="External"/>'
      ),
      "word/h.xml": "<w:hdr " + ns + "><w:p>" + link + "</w:p></w:hdr>",
      "word/_rels/h.xml.rels": rels(destination("mailto:help@example.org")),
    }
  )
  const main = {
    part: "word/content.xml",
    paragraph: 2,
    target: "https://example.org",
    label: "Read this",
  }
  expect(results).toEqual([
    main,
    main,
    {
      ...main,
      part: "word/h.xml",
      paragraph: 1,
      target: "mailto:help@example.org",
    },
  ])
})
test("finds bookmarks without a relationships file and ignores unresolved IDs and plain text", async () => {
  expect(
    await read(
      "<w:p><w:t>https://example.org</w:t>" +
        link +
        '<w:hyperlink w:anchor="Terms"><w:t>Terms</w:t></w:hyperlink></w:p>'
    )
  ).toEqual([
    {
      part: "word/content.xml",
      paragraph: 1,
      target: "#Terms",
      label: "Terms",
    },
  ])
})
test("rejects oversized inputs, unsafe XML and excessive link counts", async () => {
  expect(
    await extract(
      { size: 33 * 1024 ** 2 } as File,
      new AbortController().signal
    )
  ).toBe("limit")
  expect(await read("", { "word/content.xml": "<!DOCTYPE test><test/>" })).toBe(
    "failed"
  )
  expect(
    await read("<w:p>" + '<w:hyperlink w:anchor="A"/>'.repeat(10001) + "</w:p>")
  ).toBe("limit")
})

test("skips fallback copies and preserves spaces between lines in link text", async () => {
  const result = await read(
    '<w:p><w:hyperlink w:anchor="home"><w:t>A</w:t><w:br/><w:t>B</w:t></w:hyperlink><mc:Fallback xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><w:hyperlink w:anchor="skip"/></mc:Fallback></w:p>'
  )
  expect(result).toEqual([
    { part: "word/content.xml", paragraph: 1, target: "#home", label: "A B" },
  ])
  expect(await read("", { "word/content.xml": "<root/>" })).toBe("failed")
})
test("joins a separate anchor once and skips deleted conflict revisions", async () => {
  const anchored = link.replace("r:id=", 'w:anchor="payment" r:id=')
  for (const target of [
    "https://example.org/terms",
    "https://example.org/terms#payment",
  ]) {
    const results = await read(
      '<w:p xmlns:v="http://schemas.microsoft.com/office/word/2010/wordml"><v:conflictDel>' +
        link +
        "</v:conflictDel><v:conflictIns>" +
        anchored +
        "</v:conflictIns></w:p>",
      { "word/_rels/content.xml.rels": rels(destination(target)) }
    )
    expect(results).toEqual([
      {
        part: "word/content.xml",
        paragraph: 1,
        target: "https://example.org/terms#payment",
        label: "Read this",
      },
    ])
  }
})
test("counts the visible label toward the result size limit", async () => {
  expect(
    await read(
      '<w:p><w:hyperlink w:anchor="A"><w:t>' +
        "a".repeat(2000000) +
        "</w:t></w:hyperlink></w:p>"
    )
  ).toBe("limit")
})
