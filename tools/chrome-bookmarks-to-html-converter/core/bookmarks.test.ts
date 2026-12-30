import { expect, test, vi } from "vitest"
import { convert } from "./bookmarks"

const link = {
  type: "url",
  name: '<i>"A" & B</i>',
  url: "https://example.test/?a=1&b=2",
}
function folder(...children: unknown[]) {
  return { type: "folder", name: "UI/UX", children }
}
const backup = (root: unknown) =>
  new Blob([JSON.stringify({ roots: { bookmark_bar: root } })])

test("keeps duplicate folders separate and escapes link titles and attributes", async () => {
  const result = await convert(
    backup(folder(folder(link), link, folder(link), folder()))
  )
  if ("error" in result) throw Error(result.error)
  expect(result.preview.map((row) => row[2])).toEqual([
    "UI/UX / UI/UX",
    "UI/UX",
    "UI/UX / UI/UX",
  ])
  const html = await result.file.text()
  expect(html.match(/<H3>UI\/UX<\/H3>/g)).toHaveLength(4)
  expect(html).toContain(
    '<A HREF="https://example.test/?a=1&amp;b=2">&lt;i&gt;&quot;A&quot; &amp; B&lt;/i&gt;</A>'
  )
})
test("reports skipped entries and falls back to the URL for unnamed links", async () => {
  const result = await convert(
    backup(
      folder(
        null,
        {},
        { type: "folder" },
        { type: "url", url: 42 },
        ...[
          "javascript:void(0)",
          "file:///tmp",
          "https://me:secret@example.test",
          "http://[",
          "https://example.test;https://other.test",
          "https://example.test/a b",
          "https://example.test/",
        ].map((url) => ({ type: "url", url }))
      )
    )
  )
  expect(result).toMatchObject({
    total: 1,
    skipped: 10,
    preview: [["https://example.test/", "https://example.test/", "UI/UX"]],
  })
})
test("bounds preview only, including a large folder name", async () => {
  const result = await convert(
    backup({ ...folder(...Array(21).fill(link)), name: "長".repeat(700) })
  )
  if ("error" in result) throw Error(result.error)
  expect(result.preview).toHaveLength(20)
  expect(result.preview[0]![2]).toHaveLength(512)
  expect((await result.file.text()).match(/<A HREF=/g)).toHaveLength(21)
})
test("distinguishes wrong formats, empty folders and excessive sizes", async () => {
  for (const data of ["null", "{}", '{"roots":[]}', '{"roots":1}'])
    expect(await convert(new Blob([data]))).toEqual({ error: "error" })
  expect(await convert(backup(folder()))).toEqual({
    error: "empty",
    skipped: 0,
  })
  expect(await convert(backup(folder(null)))).toEqual({
    error: "empty",
    skipped: 1,
  })
  expect(await convert({ size: 20 * 1024 * 1024 + 1 } as Blob)).toEqual({
    error: "large",
  })
  expect(await convert(backup(folder(...Array(100000).fill(null))))).toEqual({
    error: "large",
  })
  let nested: unknown = link
  for (let i = 0; i < 50; i++) nested = folder(nested)
  expect(await convert(backup(nested))).toMatchObject({ total: 1 })
  expect(await convert(backup(folder(nested)))).toEqual({ error: "large" })
})

test("worker returns a readable error for malformed JSON and invalid UTF-8", async () => {
  const worker = {
    onmessage: async (_event: { data: Blob }) => {},
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", worker)
  try {
    await import("../convert.worker")
    for (const data of [new Blob(["{"]), new Blob([new Uint8Array([255])])]) {
      await worker.onmessage({ data })
      expect(worker.postMessage).toHaveBeenLastCalledWith({ error: "error" })
    }
    await worker.onmessage({ data: backup(folder(link)) })
    expect(worker.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({ total: 1 })
    )
  } finally {
    vi.unstubAllGlobals()
  }
})

test("keeps icon-only titles and trims only the preview at a Unicode boundary", async () => {
  const title = "x".repeat(510) + "🌏🌏"
  const root = {
    type: "folder",
    children: [
      { ...link, name: "" },
      { ...link, name: title },
      { ...link, name: "  X  " },
    ],
  }
  const result = await convert(
    backup({ ...folder(root), name: "x".repeat(511) + "🌏" })
  )
  if ("error" in result) throw Error(result.error)
  expect(result.preview.map((row) => row[0])).toEqual([
    "",
    "x".repeat(510) + "…",
    "  X  ",
  ])
  expect(result.preview[0]![2]).toBe("x".repeat(511) + "…")
  const html = await result.file.text()
  expect(html).toContain('HREF="https://example.test/?a=1&amp;b=2"></A>')
  expect(html).toContain(title)
})

test("bounds deeply nested metadata outside the bookmark tree", async () => {
  const data = new Blob([
    '{"metadata":',
    "[".repeat(5000),
    "]".repeat(5000),
    "}",
  ])
  expect(await convert(data)).toEqual({ error: "large" })
})
