import { afterEach, expect, it, vi } from "vitest"
import { readLogo } from "./logo"

const file = new File(["logo"], "brand.webp", { type: "image/webp" })

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function mockImage(decode = vi.fn(async () => {})) {
  const image = { src: "", decode, naturalWidth: 4000, naturalHeight: 2000 }
  vi.stubGlobal(
    "Image",
    vi.fn(function () {
      return image
    })
  )
  const context = { drawImage: vi.fn(), imageSmoothingQuality: "low" }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D
  )
  return { image, context, revoke: vi.spyOn(URL, "revokeObjectURL") }
}

it("normalizes a decoded large logo to a PNG without flattening transparency", async () => {
  const { image, context, revoke } = mockImage()
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
    (callback) => callback(new Blob(["png"], { type: "image/png" }))
  )
  const asset = await readLogo(file)
  expect(asset).toMatchObject({
    width: 2048,
    height: 1024,
    file: expect.objectContaining({ name: "watermark.png", type: "image/png" }),
  })
  expect(context.drawImage).toHaveBeenCalledWith(image, 0, 0, 2048, 1024)
  expect(revoke).toHaveBeenCalledWith(image.src)
})

it("releases the temporary image URL when preparation fails", async () => {
  const { image, revoke } = mockImage()
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
    (callback) => callback(null)
  )
  await expect(readLogo(file)).rejects.toThrow(
    "Could not prepare the watermark"
  )
  expect(revoke).toHaveBeenCalledWith(image.src)
})
