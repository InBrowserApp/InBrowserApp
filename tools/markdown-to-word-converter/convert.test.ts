import { strFromU8, unzipSync } from "fflate"
import { expect, it } from "vitest"
import { convertMarkdown } from "./convert"

const png =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aDZsAAAAASUVORK5CYII="

async function convert(source: string) {
  const result = (await convertMarkdown(source))!
  const archive = unzipSync(new Uint8Array(await result.file.arrayBuffer()))
  return {
    ...result,
    archive,
    content: strFromU8(archive["word/document.xml"]!),
    relationships: strFromU8(archive["word/_rels/document.xml.rels"]!),
  }
}

it("writes editable Word headings, lists, tables, links, and code", async () => {
  const { content, relationships, archive, imagesOmitted } = await convert(
    [
      "# Meeting notes",
      "Discuss the **schedule**, *risks*, and [plan](https://example.com/plan).",
      "3. One\n   - Nested item\n4. Two",
      "> Review with the team.",
      "| Task | Owner |\n| --- | --- |\n| Draft | Renée |",
      "```js\nconst ready = x < 2\n```",
    ].join("\n\n")
  )
  expect(content).toContain('w:val="Heading1"')
  expect(content).toContain("<w:b/>")
  expect(content).toContain("<w:i/>")
  expect(content).toContain("<w:numPr>")
  expect(strFromU8(archive["word/numbering.xml"]!)).toContain(
    'w:start w:val="3"'
  )
  expect(content).toContain("<w:tbl>")
  expect(content).toContain("Renée")
  expect(content).toContain("const ready = x &lt; 2")
  expect(relationships).toContain('Target="https://example.com/plan"')
  expect(imagesOmitted).toBe(false)
})

it("keeps raw HTML literal and retains alt text for unavailable images", async () => {
  const { content, relationships, archive, imagesOmitted } = await convert(
    [
      `![Embedded pixel](data:image/png;base64,${png})`,
      "![Remote *diagram*](https://example.com/image.png)",
      "![Relative &amp; local &lt;ink&gt;](./image.png)",
      "![Damaged pixel](data:image/png;base64,iVBORbad)",
      '<img src="https://example.com/literal.png">',
      "A <b>literal</b> tag.",
    ].join("\n\n")
  )
  expect(
    Object.keys(archive).filter((name) => /word\/media\/.+\.png$/.test(name))
  ).toHaveLength(1)
  expect(content).toContain('descr="Embedded pixel"')
  expect(content).toContain("Remote diagram")
  expect(content).toContain("Relative &amp; local &lt;ink&gt;")
  expect(content).toContain("Damaged pixel")
  expect(content).toContain("&lt;b&gt;literal&lt;/b&gt;")
  expect(content).toContain("&lt;img src=")
  expect(relationships).not.toContain("example.com")
  expect(imagesOmitted).toBe(true)
})

it("returns no document when Markdown contains only a link definition", async () => {
  await expect(
    convertMarkdown("[ref]: https://example.com")
  ).resolves.toBeNull()
})

it("connects Markdown heading links to Word bookmarks, including duplicate headings", async () => {
  const { content } = await convert(
    "[First](#road-map_2026) [Second](#road-map_2026-1)\n\n## Road map_2026\n\n## Road map_2026"
  )
  const bookmarks = [
    ...content.matchAll(/<w:bookmarkStart[^>]+w:name="([^"]+)"/g),
  ]
  expect(bookmarks).toHaveLength(2)
  const anchors = [...content.matchAll(/<w:hyperlink[^>]+w:anchor="([^"]+)"/g)]
  expect(anchors.map((match) => match[1])).toEqual(
    bookmarks.map((match) => match[1])
  )
})

it("marks Arabic and Hebrew paragraphs as right-to-left alongside English", async () => {
  const { content } = await convert(
    "# عنوان المستند\n\nעברית.\n\nEnglish paragraph."
  )
  expect(content.match(/<w:bidi(?: w:val="true")?\/>/g)).toHaveLength(2)
  expect(content).toContain("<w:rtl")
  expect(content).toContain("English paragraph.")
})
