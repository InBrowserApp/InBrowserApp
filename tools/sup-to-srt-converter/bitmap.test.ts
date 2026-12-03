import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { frameImage, paintSubtitle } from "./bitmap"
import type { SubtitleFrame } from "libbitsub/pkg"

const context = {
  createImageData: vi.fn((w: number, h: number) => ({
    data: new Uint8ClampedArray(w * h * 4),
  })),
  putImageData: vi.fn(),
  drawImage: vi.fn(),
  getImageData: vi.fn(),
  fillRect: vi.fn(),
  globalCompositeOperation: "",
  fillStyle: "",
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    context as never
  )
})
afterEach(() => vi.restoreAllMocks())

it("composes only the caption bounds, with source placement and alpha", () => {
  const free = vi.fn()
  const part = {
    x: 100,
    y: 300,
    width: 2,
    height: 1,
    getRgba: () => Uint8Array.of(0, 0, 0, 255),
    free,
  }
  const pieces = [part, undefined, { ...part, x: 108, y: 302 }]
  const rendered = { width: 10, height: 3 }
  context.getImageData.mockReturnValue(rendered)
  const frame = {
    getComposition: (i: number) => pieces[i],
    compositionCount: pieces.length,
  } as unknown as SubtitleFrame
  expect(frameImage(frame)).toBe(rendered)
  expect(context.getImageData).toHaveBeenCalledWith(0, 0, 10, 3)
  expect(context.drawImage.mock.calls.map(([, x, y]) => [x, y])).toEqual([
    [0, 0],
    [8, 2],
  ])
  expect(free).toHaveBeenCalledTimes(2)
  expect(
    frameImage({ ...frame, compositionCount: 0 } as unknown as SubtitleFrame)
  ).toBeUndefined()
  expect(
    frameImage({
      ...frame,
      getComposition: () => ({ ...part, width: 50000, height: 50000 }),
    } as unknown as SubtitleFrame)
  ).toBeUndefined()
})

it("gives both dark and light subtitles a contrasting background", () => {
  const canvas = document.createElement("canvas")
  const light = {
    width: 1,
    height: 1,
    data: Uint8ClampedArray.of(255, 255, 255, 255),
  } as ImageData
  const dark = { ...light, data: Uint8ClampedArray.of(0, 0, 0, 255) }
  paintSubtitle(canvas, light, 12)
  expect(context.fillStyle).toBe("black")
  expect(context.fillRect).toHaveBeenLastCalledWith(0, 0, 25, 25)
  paintSubtitle(canvas, dark, 0)
  expect(context.fillStyle).toBe("white")
  expect(context.putImageData).toHaveBeenLastCalledWith(dark, 0, 0)
})
