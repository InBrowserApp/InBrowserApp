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
const body = (xml: string) =>
  "<w:document " + ns + "><w:body>" + xml + "</w:body></w:document>"
const main = "word/main.xml"
const parts: Record<string, string> = {
  "_rels/.rels": rels(
    '<Relationship Type="officeDocument" Target="word/main.xml"/>'
  ),
  [main]: body(
    '<w:p><w:pPr><w:rPr><w:ins/></w:rPr></w:pPr><w:r><w:t>Original</w:t></w:r></w:p><w:tbl><w:tr><w:tc><w:p><w:del w:author="Kim"><w:r><w:delText>30 days</w:delText></w:r></w:del><w:ins w:date="2026-01-21T12:00:00Z" w:author="Lee"><w:r><w:t>45 </w:t></w:r><w:r><w:t>days</w:t><w:tab/><w:t>net</w:t><w:br/><w:t>today</w:t></w:r></w:ins></w:p></w:tc></w:tr></w:tbl>'
  ),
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
test("reads recorded text in tables across runs and ignores structural marks", async () => {
  expect(await read()).toEqual([
    {
      kind: "del",
      author: "Kim",
      text: "30 days",
      part: main,
      paragraph: 2,
      date: "",
    },
    {
      kind: "ins",
      author: "Lee",
      text: "45 days\tnet\ntoday",
      part: main,
      paragraph: 2,
      date: "2026-01-21T12:00:00Z",
    },
  ])
})
test("finds related headers, footers and notes once and ignores external relationships", async () => {
  const files: Record<string, string> = { ...parts, [main]: body("<w:p/>") }
  const names = ["header", "footer", "footnotes", "endnotes"]
  let links =
    '<Relationship Type="header" TargetMode="External" Target="https://example.org"/><Relationship Type="comments" Target="comments.xml"/>'
  for (const [i, name] of names.entries()) {
    const root = ["hdr", "ftr", "footnotes", "endnotes"][i]
    links += '<Relationship Type="' + name + '" Target="../' + name + '.xml"/>'
    files[name + ".xml"] =
      "<w:" +
      root +
      " " +
      ns +
      "><w:p><w:moveFrom><w:r><w:delText>A</w:delText></w:r></w:moveFrom><w:moveTo><w:r><w:t>A</w:t></w:r></w:moveTo></w:p></w:" +
      root +
      ">"
  }
  files["word/_rels/main.xml.rels"] = rels(
    links + '<Relationship Type="footer" Target="../footer.xml"/>'
  )
  expect(await read(files)).toEqual(
    names.flatMap((name) =>
      ["moveFrom", "moveTo"].map((kind) => ({
        kind,
        author: "",
        date: "",
        text: "A",
        part: name + ".xml",
        paragraph: 1,
      }))
    )
  )
})
test("excludes ordinary and fallback content", async () => {
  expect(
    await read({
      ...parts,
      [main]: body(
        '<w:p><w:t>A</w:t><w:ins/><mc:Fallback xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><w:ins><w:t>B</w:t></w:ins></mc:Fallback></w:p>'
      ),
    })
  ).toEqual([])
})
test("rejects corrupt or invalid packages", async () => {
  for (const xml of ["<", "<root/>", "<!DOCTYPE doc>" + body("")])
    expect(await read({ ...parts, [main]: xml })).toBe("failed")
  expect(await read({})).toBe("failed")
  expect(await read({ "_rels/.rels": rels("") })).toBe("failed")
})
test("bounds revision count and content", async () => {
  for (const xml of [
    "<w:del><w:delText>X</w:delText></w:del>".repeat(10001),
    "<w:ins><w:t>" + "a".repeat(2_000_000) + "</w:t></w:ins>",
  ])
    expect(
      await read({ ...parts, [main]: body("<w:p>" + xml + "</w:p>") })
    ).toBe("limit")
})

test("bounds archives, expanded XML and referenced parts", async () => {
  const signal = new AbortController().signal
  expect(await extract({ size: 33 * 1024 * 1024 } as File, signal)).toBe(
    "limit"
  )
  expect(await extract({ name: "test.doc", size: 10 } as File, signal)).toBe(
    "failed"
  )
  expect(await read({ ...parts, [main]: "a".repeat(12 * 1024 * 1024) })).toBe(
    "limit"
  )
  const links = Array.from(
    { length: 256 },
    (_, i) => '<Relationship Type="header" Target="h' + i + '.xml"/>'
  ).join("")
  expect(
    await read({ ...parts, "word/_rels/main.xml.rels": rels(links) })
  ).toBe("limit")
})
test("supports alternate prefixes and strict OOXML namespaces", async () => {
  const xml = body(
    '<w:p><w:r><w:br/></w:r><w:ins w:author="Dana"><w:r><w:t>Yes</w:t></w:r></w:ins></w:p>'
  )
    .replaceAll("w:", "a:")
    .replace("xmlns:w", "xmlns:a")
    .replace(w, "http://purl.oclc.org/ooxml/wordprocessingml/main")
  expect(await read({ ...parts, [main]: xml })).toMatchObject([
    { text: "Yes", author: "Dana", paragraph: 1 },
  ])
})
test("counts one compatibility branch and preserves positional tabs and nonbreaking hyphens", async () => {
  const p =
    "<w:p><w:ins><w:r><w:t>pre</w:t><w:noBreakHyphen/><w:t>sale</w:t><w:ptab/><w:t>45</w:t></w:r></w:ins></w:p>"
  const xml = body(
    '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice>' +
      p +
      "</mc:Choice><mc:Choice>" +
      p +
      "</mc:Choice><mc:Fallback>" +
      p +
      "</mc:Fallback></mc:AlternateContent><w:p><w:ins><w:r><w:noBreakHyphen/></w:r></w:ins></w:p>"
  )
  expect(await read({ ...parts, [main]: xml })).toMatchObject([
    { text: "pre\u2011sale\t45", paragraph: 1 },
    { text: "\u2011", paragraph: 2 },
  ])
})
