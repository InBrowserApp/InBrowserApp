import { afterEach, expect, test, vi } from "vitest"
import {
  signatureImage,
  typedSignature,
  uploadedSignature,
} from "./signature-image"

function context(width: number, height: number, paint: number[]) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const data = new Uint8ClampedArray(width * height * 4)
  for (const pixel of paint) data[pixel * 4 + 3] = 255
  return {
    canvas,
    getImageData: vi.fn(() => ({ data })),
    drawImage: vi.fn(),
    fillText: vi.fn(),
  }
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test("crops to the marked pixels and preserves the original aspect ratio", () => {
  const original = context(10, 8, [23, 35, 54])
  const cropped = context(3, 4, [])
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    cropped as unknown as CanvasRenderingContext2D
  )
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
    "data:image/png;base64,test"
  )
  expect(
    signatureImage(original as unknown as CanvasRenderingContext2D)
  ).toEqual({
    url: "data:image/png;base64,test",
    aspect: 3 / 4,
  })
  expect(cropped.drawImage).toHaveBeenCalledWith(original.canvas, -3, -2)
  expect(
    signatureImage(context(3, 3, []) as unknown as CanvasRenderingContext2D)
  ).toBeNull()
})

test("draws typed Unicode names and clears whitespace around the text", () => {
  const surface = context(1024, 240, [10, 1038])
  const cropped = context(5, 2, [])
  vi.spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockReturnValueOnce(surface as unknown as CanvasRenderingContext2D)
    .mockReturnValueOnce(cropped as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
    "data:image/png;base64,text"
  )
  expect(typedSignature("  雅子  ")).toEqual({
    url: "data:image/png;base64,text",
    aspect: 2.5,
  })
  expect(surface.fillText).toHaveBeenCalledWith("雅子", 512, 120, 956)
})

test("downsizes a large image and releases its bitmap", async () => {
  const bitmap = { width: 3200, height: 1000, close: vi.fn() }
  vi.stubGlobal("createImageBitmap", vi.fn().mockResolvedValue(bitmap))
  const surface = context(1600, 500, [])
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    surface as unknown as CanvasRenderingContext2D
  )
  expect(
    await uploadedSignature(new File(["image"], "signature.png"))
  ).toBeNull()
  expect(surface.drawImage).toHaveBeenCalledWith(bitmap, 0, 0, 1600, 500)
  expect(bitmap.close).toHaveBeenCalledOnce()
})
