import { afterEach, expect, it, vi } from "vitest"
import { readPixels } from "./render"

const image = { image: new Image(), width: 2, height: 2 }
afterEach(() => vi.restoreAllMocks())

it("rejects an unusable canvas backing store before returning empty image data", () => {
  const drawImage = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    fillRect: vi.fn(),
    getImageData: () => ({ data: Uint8ClampedArray.of(0, 0, 0, 0) }),
    drawImage,
  } as unknown as CanvasRenderingContext2D)
  expect(() => readPixels(image, image)).toThrow(
    "Canvas dimensions unavailable"
  )
  expect(drawImage).not.toHaveBeenCalled()
})

it("keeps truly transparent pixels on a supported canvas and uses the selected area", () => {
  const fullyTransparent = {
    width: 1,
    height: 1,
    data: new Uint8ClampedArray(4),
  }
  const context = {
    fillRect: vi.fn(),
    clearRect: vi.fn(),
    getImageData: vi
      .fn()
      .mockReturnValueOnce({ data: Uint8ClampedArray.of(0, 0, 0, 255) })
      .mockReturnValueOnce(fullyTransparent),
    drawImage: vi.fn(),
  }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as unknown as CanvasRenderingContext2D
  )
  const area = { x: 1, y: 1, width: 1, height: 1 }
  expect(readPixels(image, area, area)).toBe(fullyTransparent)
  expect(context.clearRect).toHaveBeenCalledWith(0, 0, 1, 1)
  expect(context.drawImage).toHaveBeenCalledWith(
    image.image,
    1,
    1,
    1,
    1,
    0,
    0,
    1,
    1
  )
})
