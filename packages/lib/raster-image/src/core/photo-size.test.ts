import { expect, test, vi } from "vitest"
import { loadStillPhotoSource } from "../browser-canvas"
import { photoSize } from "./photo-size"

test("reads dimensions before decoding PNG, JPEG and WebP", async () => {
  const jpeg = new Uint8Array([
    255, 216, 255, 224, 0, 3, 0, 255, 255, 194, 0, 8, 8, 1, 2, 3, 4, 0,
  ])
  expect(photoSize(jpeg.buffer, "JPEG")).toEqual({ width: 772, height: 258 })
  const png = new Uint8Array(33)
  png.set([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82])
  const ihdr = new DataView(png.buffer)
  ihdr.setUint32(16, 8448)
  ihdr.setUint32(20, 2)
  expect(photoSize(png.buffer, "PNG")).toEqual({ width: 8448, height: 2 })
  const decode = vi.fn()
  vi.stubGlobal("createImageBitmap", decode)
  try {
    await expect(
      loadStillPhotoSource(
        new File([png], "large.png"),
        undefined,
        ({ width }) => width <= 8192
      )
    ).rejects.toThrow("Image too large")
    expect(decode).not.toHaveBeenCalled()
  } finally {
    vi.unstubAllGlobals()
  }
  const header = new Uint8Array(30)
  const view = new DataView(header.buffer)
  header.set(new TextEncoder().encode("VP8 "), 12)
  view.setUint16(26, 0x8004, true)
  view.setUint16(28, 0x4005, true)
  expect(photoSize(header.buffer, "WEBP")).toEqual({ width: 4, height: 5 })
  header[15] = 76
  view.setUint32(21, (798 << 14) | 598, true)
  expect(photoSize(header.buffer, "WEBP")).toEqual({ width: 599, height: 799 })
  header[15] = 88
  header.set([0, 0, 1, 0, 1, 0], 24)
  expect(photoSize(header.buffer, "WEBP")).toEqual({
    width: 65537,
    height: 257,
  })
})
test("rejects malformed headers", () => {
  for (const marker of [0xda, 0xc4, 0xc8, 0xcc, 0xd9])
    expect(() =>
      photoSize(Uint8Array.of(255, 216, 255, marker, 0, 2, 0).buffer, "JPEG")
    ).toThrow("Image dimensions unavailable")
  expect(() =>
    photoSize(Uint8Array.of(255, 216, 255, 224, 0, 0).buffer, "JPEG")
  ).toThrow("Image dimensions unavailable")
  expect(() => photoSize(new ArrayBuffer(30), "WEBP")).toThrow(
    "Image dimensions unavailable"
  )
})
