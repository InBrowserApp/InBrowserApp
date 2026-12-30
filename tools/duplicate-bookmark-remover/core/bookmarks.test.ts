import { expect, it } from "vitest"
import { convert, type Input } from "./bookmarks"
const link =
  '<DT><A HREF="https://example.org/?a=1&amp;b=2" ADD_DATE="1704067200" ICON="ignored">A <b>&amp;</b> B<!--ignore--><script>ignored</script></A>'
const file = (s: string) => new File([s], "export.html")
const defaults: Input = { file: file(""), scope: "folder", keep: "first" }
const read = (s: string) => convert({ ...defaults, file: file(s) })
it("preserves distinct folders with matching names, nesting, dates and source order", async () => {
  const f = '<DT><H3 ADD_DATE="1">Work &amp; &lt;play&gt;</H3><DD>notes<DL><p>'
  const source =
    "<DL><p>" +
    link +
    f +
    link +
    link +
    f +
    link +
    "</DL></DL>" +
    f +
    link +
    "</DL></DL>"
  const a = await read(source)
  if ("error" in a) throw Error(a.error)
  expect(a).toMatchObject({ total: 5, remaining: 4, skipped: 0 })
  expect(a.preview[0]?.kept.path).toBe("Work & <play>")
  const text = await a.file.text()
  expect(text).toContain('ADD_DATE="1704067200">A &amp; B</A>')
  expect(text).toContain('<H3 ADD_DATE="1">Work &amp; &lt;play&gt;</H3>')
  expect(text).not.toContain("ignored")
  const again = await read(text)
  if ("error" in again) throw Error(again.error)
  expect(await again.file.text()).toBe(text)
})
it("compares the complete decoded address and can keep the last match across folders", async () => {
  const data = await convert({
    ...defaults,
    scope: "all",
    keep: "last",
    file: file(
      "<dl>" +
        link +
        '<h3>Last</h3><dl><a href="https://example.org/?a=1&#38;b=2">New</a>' +
        link.replace("org/", "org/#") +
        "</dl></dl>"
    ),
  })
  expect(data).toMatchObject({
    total: 3,
    remaining: 2,
    preview: [{ kept: { title: "New", path: "Last" } }],
  })
})
it("excludes unsupported links and untrusted markup", async () => {
  const a = await read(
    "<dl><template>" +
      link +
      '</template><svg><a href="https://x.test"></a></svg>' +
      link +
      '<a href="javascript:void(0)">x</a><a href="https://[">x</a><a href="https://a:b@x.test">x</a><a></a><a href="https://a.test/&quot;" add_date="0">&lt;img&gt;</a><a href="http://b.org" add_date="999999999999"></a></dl>'
  )
  expect(a).toMatchObject({ total: 3, skipped: 4 })
  if ("file" in a) expect(await a.file.text()).toContain('&quot;">&lt;img&gt;')
})
it("handles excessive depth, file size, bad encoding and non-bookmark documents", async () => {
  expect(await read(link)).toEqual({ error: "empty" })
  expect(
    await convert({ ...defaults, file: new File([new Uint8Array([255])], "x") })
  ).toEqual({ error: "error" })
  expect(
    await convert({ ...defaults, file: { size: 21000000 } as File })
  ).toEqual({ error: "large" })
  expect(await read("<dl>".repeat(130))).toEqual({ error: "large" })
  expect(await read("<div>".repeat(130))).toEqual({ error: "large" })
  expect(
    await read(
      "<dl><h3>F</h3>".repeat(124) + "<dl><h3>F</h3><dl><h3>F</h3><dl>"
    )
  ).toEqual({ error: "large" })
  expect(await read("<dl>" + link.repeat(55))).toMatchObject({
    remaining: 1,
    preview: Array.from({ length: 50 }, () => ({})),
  })
})
it("ignores links in descriptions without dropping the nested folder", async () => {
  const a = await read(
    '<DL><DT><H3>Books</H3><DD><span><a href="https://unrelated.test/">details</a></span><DL>' +
      link +
      link +
      "</DL></DL>"
  )
  expect(a).toMatchObject({
    total: 2,
    remaining: 1,
    preview: [{ kept: { path: "Books" } }],
  })
})
it("limits dense markup even below the file byte limit", async () => {
  expect(
    await read(
      "<DL>" + '<DT><A HREF="https://a.test">x</A>'.repeat(50000) + "</DL>"
    )
  ).toEqual({ error: "large" })
})
