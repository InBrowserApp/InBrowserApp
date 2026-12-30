import { expect, it } from "vitest"
import { convert } from "./bookmarks"
const link = {
  type: "text/x-moz-place",
  title: "猫 & <x>",
  uri: "https://example.org/cat",
  dateAdded: 1700000000999999,
}
const folder = {
  typeCode: 2,
  title: "News",
  children: [link, { typeCode: 1, uri: "place:sort=1" }, link],
}
const json = (data: unknown) => new Blob([JSON.stringify(data)])
it("keeps order, dates and duplicates while skipping non-web entries", async () => {
  const data = await convert(
    json({
      root: "placesRoot",
      children: [
        folder,
        { ...folder, root: "tagsFolder" },
        { type: "text/x-moz-place-container", title: "Empty" },
        { typeCode: 1, uri: "https://example.org" },
        { typeCode: 3 },
      ],
    })
  )
  if ("error" in data) throw Error(data.error)
  expect(data.total).toBe(3)
  expect(data.skipped).toBe(2)
  expect(data.preview.map((row) => row[2])).toEqual(["News", "News", ""])
  const html = await data.file.text()
  expect(html.match(/ADD_DATE="1700000000"/g)).toHaveLength(2)
  expect(html).toContain("猫 &amp; &lt;x&gt;")
  expect(html).toContain("<H3>Empty</H3>\n<DL><p>\n</DL><p>")
  expect(html).not.toContain("place:")
})
it("recognizes a raw Mozilla LZ4 block and rejects session data", async () => {
  const text = JSON.stringify({ guid: "root________", children: [folder] })
  const bytes = new TextEncoder().encode(text)
  const size = bytes.length
  const packed = new Blob([
    "mozLz40\0",
    new Uint8Array([size & 255, size >> 8, 0, 0, 240, 255, size - 270]),
    bytes,
  ])
  expect(await convert(packed)).toMatchObject({ total: 2, skipped: 1 })
  for (const f of [
    json({ windows: [] }),
    json({ children: [] }),
    new Blob(["mozLz40\0"]),
  ])
    expect(await convert(f)).toEqual({ error: "error" })
})
it("bounds compressed and expanded sizes before reading or allocating", async () => {
  const large = { error: "large" }
  expect(await convert({ size: 20971521 } as Blob)).toEqual(large)
  expect(
    await convert(
      new Blob(["mozLz40\0", new Uint8Array([255, 255, 255, 255, 0])])
    )
  ).toEqual(large)
})
