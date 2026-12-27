import { parse } from "exifr"
import { afterEach, expect, test, vi } from "vitest"
import "./worker"
vi.mock("exifr", () => ({ parse: vi.fn() }))
afterEach(() => vi.restoreAllMocks())
test("keeps batch order and uses only DateTimeOriginal, including a libheif trailing item", async () => {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  const date = { DateTimeOriginal: "2025:03:09 02:30:00" }
  const error = new Error("invalid")
  const read = vi.mocked(parse)
  read
    .mockResolvedValueOnce(date)
    .mockResolvedValueOnce(undefined!)
    .mockRejectedValueOnce(error)
    .mockRejectedValueOnce(error)
    .mockResolvedValueOnce(date)
    .mockRejectedValue(error)
  const files = [
    new File([], "A.jpg"),
    new File([], "B.png"),
    new File([], "Bad.jpg"),
    new File([], "script.exe"),
    ...["MM\x00*", "bad", ""].map(
      (tiff) =>
        new File(
          [
            "....ftypheic" +
              (tiff ? "\x00\x00\x00\x06Exif\x00\x00" + tiff : ""),
          ],
          "IMG.heic"
        )
    ),
  ]
  await self.onmessage!(new MessageEvent("message", { data: files }))
  const valid = { stamp: "2025-03-09_02-30-00" }
  const bad = { error: "unreadable" }
  expect(post).toHaveBeenCalledWith([
    valid,
    { error: "missing" },
    bad,
    bad,
    valid,
    bad,
    bad,
  ])
  expect(read.mock.calls[0]![1]).toMatchObject({
    reviveValues: false,
    pick: ["DateTimeOriginal"],
  })
})
