import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { figurePng, readPanel } from "./files"

class TestImage {
  src = ""
  naturalWidth = 640
  naturalHeight = 480
  async decode() {
    if (this.src.endsWith("Y29ycnVwdA==")) throw new Error("Bad image")
  }
}

beforeEach(() => {
  vi.stubGlobal("Image", TestImage)
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it("embeds bytes and reports original raster dimensions, including a file without a MIME type", async () => {
  const original = new File(["pixels"], "image.PNG")
  await expect(readPanel(original, 11)).resolves.toEqual({
    id: 11,
    name: "image.PNG",
    width: 640,
    height: 480,
    src: "data:image/png;base64,cGl4ZWxz",
  })
  const generic = new File(["pixels"], "image.png", {
    type: "application/octet-stream",
  })
  await expect(readPanel(generic, 12)).resolves.toMatchObject({
    src: "data:image/png;base64,cGl4ZWxz",
  })
  await expect(
    readPanel(new File(["foreign"], "a.svg", { type: "image/svg+xml" }), 12)
  ).rejects.toThrow("Unsupported image type")
  await expect(
    readPanel(new File(["corrupt"], "a.png", { type: "image/png" }), 13)
  ).rejects.toThrow("Bad image")
})

it("draws PNG output proportionally and releases the source URL after encoding", async () => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:figure")
  const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  const drawImage = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
  } as unknown as CanvasRenderingContext2D)
  const png = new Blob(["raster"], { type: "image/png" })
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((accept) =>
    accept(png)
  )
  expect(await figurePng(new Blob(["svg"]), 450)).toBe(png)
  expect(drawImage).toHaveBeenCalledWith(
    expect.any(TestImage),
    0,
    0,
    2400,
    1200
  )
  expect(revoke).toHaveBeenCalledWith("blob:figure")
})

it("limits tall PNGs proportionally and releases the source URL on encoder failure", async () => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:tall")
  const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  const drawImage = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
  } as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((accept) =>
    accept(null)
  )
  await expect(figurePng(new Blob(["tall"]), 9_216)).rejects.toThrow(
    "Could not encode PNG"
  )
  expect(drawImage).toHaveBeenCalledWith(expect.any(TestImage), 0, 0, 800, 8192)
  expect(revoke).toHaveBeenCalledWith("blob:tall")
})
