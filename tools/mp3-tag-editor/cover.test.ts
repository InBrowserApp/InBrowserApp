import { afterEach, expect, it, vi } from "vitest"

import { readCoverImage } from "./cover"

afterEach(() => vi.unstubAllGlobals())

it.each([
  [[0xff, 0xd8, 0xff], "image/jpeg"],
  [[0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], "image/png"],
] as const)(
  "validates cover bytes independently of the filename and type",
  async (signature, type) => {
    const close = vi.fn()
    const decode = vi.fn().mockResolvedValue({ close })
    vi.stubGlobal("createImageBitmap", decode)
    const file = new File([Uint8Array.from(signature)], "picture", {
      type: "application/octet-stream",
    })
    const image = await readCoverImage(file)
    expect(image.type).toBe(type)
    expect(decode).toHaveBeenCalledWith(image)
    expect(close).toHaveBeenCalledOnce()
  }
)

it("rejects an invalid file before decoding", async () => {
  await expect(
    readCoverImage(new File(["not an image"], "fake.png"))
  ).rejects.toThrow("Unsupported cover image")
})
