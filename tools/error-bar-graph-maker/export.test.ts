import { afterEach, expect, it, vi } from "vitest"
import { chartPng } from "./export"

class DecodedSvg {
  src = ""
  async decode() {}
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it("exports the figure at 3x resolution and releases its object URL", async () => {
  vi.stubGlobal("Image", DecodedSvg)
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:chart")
  const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  const drawImage = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
  } as unknown as CanvasRenderingContext2D)
  const png = new Blob(["png"], { type: "image/png" })
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob")
    .mockImplementationOnce((accept) => accept(png))
    .mockImplementationOnce((accept) => accept(null))
  expect(await chartPng(new Blob(["svg"]), 740)).toBe(png)
  expect(drawImage).toHaveBeenCalledWith(
    expect.any(DecodedSvg),
    0,
    0,
    2220,
    1425
  )
  await expect(chartPng(new Blob(["svg"]), 740)).rejects.toThrow(
    "Could not encode PNG"
  )
  expect(revoke).toHaveBeenCalledTimes(2)
})
