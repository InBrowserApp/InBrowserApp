import { it, expect } from "vitest"
import { convert } from "./session"

const read = (windows: unknown[]) =>
  convert(new Blob([JSON.stringify({ windows })]))
const page = { title: "λ & <test>", url: "https://example.com/?a=1&b=2" }
const other = { url: "https://example.net/" }
it("extracts only the current page per tab, maintaining duplicate links and window order", async () => {
  const result = await read([
    {
      tabs: [
        { entries: [other, page, other], index: 2 },
        { entries: [other, page] },
      ],
    },
    { tabs: [{ entries: [other], index: 0 }] },
  ])
  if ("error" in result) throw Error(result.error)
  expect(result.preview).toEqual([
    [page.title, page.url, "Firefox 1"],
    [page.title, page.url, "Firefox 1"],
    [other.url, other.url, "Firefox 2"],
  ])
  const html = await result.file.text()
  expect(html).toContain(
    'HREF="https://example.com/?a=1&amp;b=2">λ &amp; &lt;test&gt;'
  )
})
it("excludes private and closed records and never falls back to an earlier page for invalid entries", async () => {
  const tab = { entries: [other] }
  const result = await read([
    null,
    {},
    { tabs: [] },
    { tabs: [tab], isPrivate: true },
    {
      _closedTabs: [{ state: tab }],
      tabs: [
        null,
        {},
        { ...tab, isPrivate: true },
        { ...tab, index: 2 },
        { ...tab, index: -1 },
        { ...tab, index: "1" },
        { entries: [other, null] },
        { entries: [other, { url: "about:config" }] },
        { entries: [{ url: "https://user@example.com" }] },
      ],
    },
  ])
  expect(result).toEqual({ error: "empty", skipped: 9 })
})
it("distinguishes unsupported files from empty sessions and checks size before unpacking", async () => {
  expect(await read([])).toEqual({ error: "empty", skipped: 0 })
  expect(await convert(new Blob(["{}"]))).toEqual({ error: "error" })
  expect(await convert(new Blob(["mozLz40\0"]))).toEqual({ error: "error" })
  expect(
    await convert(new Blob(["mozLz40\0", new Uint8Array([0, 0, 0, 3, 0])]))
  ).toEqual({ error: "large" })
  expect(await convert({ size: 33 * 1024 * 1024 } as Blob)).toEqual({
    error: "large",
  })
  expect(await convert(new Blob(["[".repeat(129)]))).toEqual({ error: "large" })
  expect(await read([{ tabs: Array(100000).fill(null) }])).toEqual({
    error: "large",
  })
})
it("uses the web address when the stored title contains only spaces", async () => {
  const result = await read([
    { tabs: [{ entries: [{ ...page, title: "   " }] }] },
  ])
  expect(result).toMatchObject({ preview: [[page.url, page.url, "Firefox 1"]] })
})
