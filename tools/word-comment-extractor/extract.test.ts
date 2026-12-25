// @vitest-environment jsdom
import { File as NodeFile } from "node:buffer"
import { zipSync, strToU8 } from "fflate"
import { expect, test } from "vitest"
import { extract } from "./extract"
const w = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
const ns =
  'xmlns:w="' +
  w +
  '" xmlns:x="http://schemas.microsoft.com/office/word/2010/wordml"'
const rels = (links: string) =>
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  links +
  "</Relationships>"
const doc =
  "<w:document " +
  ns +
  '><w:body><w:p><w:commentRangeStart w:id="1"/><w:r><w:t>30 </w:t></w:r><w:del><w:t>old</w:t></w:del><w:commentRangeStart w:id="2"/><w:t>days</w:t><w:commentRangeEnd w:id="1"/><w:t> left</w:t><w:commentRangeEnd w:id="2"/></w:p></w:body></w:document>'
const notes =
  "<w:comments " +
  ns +
  '><w:comment w:id="1" w:author="A" w:date="date"><w:p><w:t>One</w:t><w:tab/><w:t>two</w:t><w:br/><w:t>three</w:t></w:p><w:p><w:t>Four</w:t></w:p></w:comment><w:comment w:id="2"><w:p x:paraId="12345678"><w:t>Done</w:t></w:p></w:comment><w:comment w:id="3"><w:p/></w:comment></w:comments>'
const extended =
  '<x:commentsEx xmlns:x="http://schemas.microsoft.com/office/word/2012/wordml"><x:commentEx x:paraId="12345678" x:paraIdParent="23456789"/></x:commentsEx>'
const parts: Record<string, string> = {
  "_rels/.rels": rels(
    '<Relationship Type="officeDocument" Target="word/main.xml"/>'
  ),
  "word/main.xml": doc,
  "word/_rels/main.xml.rels": rels(
    '<Relationship Type="comments" Target="../notes.xml"/><Relationship Type="commentsExtended" Target="more.xml"/>'
  ),
  "notes.xml": notes,
  "word/more.xml": extended,
}
function read(files = parts) {
  const bytes = zipSync(
    Object.fromEntries(Object.entries(files).map(([k, v]) => [k, strToU8(v)]))
  )
  return extract(
    new NodeFile([bytes], "review.docx") as unknown as File,
    new AbortController().signal
  )
}
test("finds nonstandard part paths, overlapping selections, replies and paragraph breaks", async () => {
  expect(await read()).toEqual([
    {
      author: "A",
      date: "date",
      comment: "One\ttwo\nthree\nFour",
      quote: "30 days",
      reply: false,
    },
    { author: "", date: "", comment: "Done", quote: "days left", reply: true },
  ])
})
test("handles absent metadata, point comments and no comment part", async () => {
  const basic = {
    ...parts,
    "word/_rels/main.xml.rels": rels(
      '<Relationship Type="comments" Target="/notes.xml"/>'
    ),
    "word/main.xml": "<w:document " + ns + "/>",
  }
  expect(await read(basic)).toMatchObject([{ quote: "" }, { reply: false }])
  expect(
    await read({ ...parts, "word/_rels/main.xml.rels": rels("") })
  ).toEqual([])
  const files = { ...parts }
  delete files["word/_rels/main.xml.rels"]
  expect(await read(files)).toEqual([])
})
test("fails closed for invalid XML and missing package parts", async () => {
  for (const patch of [
    { "_rels/.rels": rels("") },
    { "word/main.xml": "<other/>" },
    { "notes.xml": "<bad/>" },
    { "notes.xml": "<broken>" },
    { "notes.xml": "<!DOCTYPE test><test/>" },
  ] as Record<string, string>[]) {
    expect(await read({ ...parts, ...patch })).toBe("failed")
  }
  expect(await read({})).toBe("failed")
})
test("bounds file size, number of comments and exported text", async () => {
  expect(
    await extract(
      { size: 64 * 1024 * 1024 + 1 } as File,
      new AbortController().signal
    )
  ).toBe("limit")
  expect(
    await read({
      ...parts,
      "notes.xml": notes.replace("One", "y".repeat(2000001)),
    })
  ).toBe("limit")
  expect(
    await read({
      ...parts,
      "notes.xml":
        "<w:comments " +
        ns +
        ">" +
        "<w:comment/>".repeat(10001) +
        "</w:comments>",
    })
  ).toBe("limit")
})
test("skips duplicate fallback text and keeps nested content in drawing wrappers", async () => {
  const content = notes.replace(
    "<w:t>One</w:t>",
    "<x:Choice><w:t>First</w:t></x:Choice><x:Fallback><w:t>Duplicate</w:t></x:Fallback>"
  )
  expect(await read({ ...parts, "notes.xml": content })).toMatchObject([
    { comment: "First\ttwo\nthree\nFour" },
    { comment: "Done" },
  ])
})

test("preserves nonbreaking hyphens and ignores tab-stop settings in both fields", async () => {
  const passage =
    "<w:t>pre</w:t><w:noBreakHyphen/><w:t>sale</w:t></w:p><w:p><w:pPr><w:tabs><w:tab/></w:tabs></w:pPr><w:t>price</w:t>"
  const main =
    "<w:document " +
    ns +
    '><w:p><w:commentRangeStart w:id="1"/>' +
    passage +
    '<w:commentRangeEnd w:id="1"/></w:p></w:document>'
  const comments =
    "<w:comments " +
    ns +
    '><x:other/><w:comment w:id="1"><w:p>' +
    passage +
    "</w:p></w:comment></w:comments>"
  expect(
    await read({ ...parts, "word/main.xml": main, "notes.xml": comments })
  ).toMatchObject([{ quote: "pre‑sale\nprice", comment: "pre‑sale\nprice" }])
})
test("distinguishes oversized expanded XML from damaged packages", async () => {
  expect(
    await read({ ...parts, "word/main.xml": " ".repeat(16 * 1024 * 1024) })
  ).toBe("archiveLimit")
  expect(
    await extract(
      { name: "old.doc", size: 50 } as File,
      new AbortController().signal
    )
  ).toBe("failed")
})
