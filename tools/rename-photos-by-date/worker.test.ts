import { readFileSync } from "node:fs"
import { expect, test, vi } from "vitest"
import "./worker"

// Pillow + libheif, two solid-color frames with independent DateTimeOriginal
// values. Change only the primary image reference to select the other date.
const pair = readFileSync("tools/rename-photos-by-date/fixtures/pair.heic")
function heic(type = "pitm", offset = 9, value = 1) {
  const bytes = new Uint8Array(pair)
  bytes[pair.indexOf(type) + offset] = value
  return new File([bytes], "pair.HEIC")
}

// Version 1, single absolute location with no base offset.
function absoluteExif() {
  const bytes = new Uint8Array(pair)
  const loc = pair.indexOf("iloc") + 4
  const exif = loc + 8 + 18
  const base = pair.readUInt32BE(exif + 4)
  const length = pair.readUInt32BE(exif + 14)
  bytes.set([1, 0, 0, 0, 0x44, 0, 0, 1, 0, 2, 0, 0, 0, 0, 0, 1], loc)
  const view = new DataView(bytes.buffer)
  view.setUint32(loc + 16, base)
  view.setUint32(loc + 20, length)
  return new File([bytes], "absolute.heic")
}

test("uses the primary image, preserving order and skipping invalid metadata", async () => {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  const files = [
    absoluteExif(),
    heic(),
    heic("pitm", 9, 3),
    heic("pitm", 9, 5),
    new File([], "file.exe"),
    new File([], "broken.jpg"),
    heic("meta", -1, 0),
    heic("pitm", 4, 1),
    heic("iloc", 4, 2),
    heic("iloc", 8, 0),
    heic("iloc", 9, 0x21),
    heic("iloc", 9, 0x41),
    heic("iloc", 12 + 18 + 9, 2),
    heic("iloc", 12 + 18 + 14, 0xff),
    heic("iloc", 11, 1),
    heic("iref", 0, 0),
  ]
  await self.onmessage!(new MessageEvent("message", { data: files }))
  const bad = { error: "unreadable" }
  expect(post).toHaveBeenCalledWith([
    { stamp: "2021-04-02_14-11-09" },
    { stamp: "2021-04-02_14-11-09" },
    { stamp: "2022-04-02_14-11-09" },
    { error: "missing" },
    ...files.slice(4).map(() => bad),
  ])
  post.mockRestore()
})
