import { test, expect, vi, afterEach } from "vitest"
import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import { centered, frames, crop, paint, prepare, sizes } from "./collage"

vi.mock("@workspace/raster-image/browser-canvas", () => ({
  loadStillPhotoSource: vi.fn(),
}))
afterEach(() => {
  vi.restoreAllMocks()
  vi.resetAllMocks()
})
test("fills the canvas without overlaps or rounding gaps", () => {
  expect(frames(sizes.square, 0, false, 0)).toEqual([])
  for (const size of Object.values(sizes)) {
    for (let count = 1; count <= 6; count++) {
      for (const featured of [true, false]) {
        for (const gap of [0, 17, 48]) {
          const cells = frames(size, count, featured, gap)
          expect(cells).toHaveLength(count)
          if (!gap)
            expect(cells.reduce((sum, f) => sum + f.width * f.height, 0)).toBe(
              size.width * size.height
            )
          for (const [i, c] of cells.entries()) {
            expect(
              c.left >= gap &&
                c.top >= gap &&
                c.width > 0 &&
                c.height > 0 &&
                c.left + c.width <= size.width - gap &&
                c.top + c.height <= size.height - gap
            ).toBe(true)
            for (const d of cells.slice(i + 1)) {
              expect(
                c.left + c.width + gap <= d.left ||
                  c.top + c.height + gap <= d.top ||
                  d.left + d.width + gap <= c.left ||
                  d.top + d.height + gap <= c.top
              ).toBe(true)
            }
          }
          if (featured && count >= 2)
            expect(
              cells
                .slice(1)
                .every(
                  (c) => c.width * c.height < cells[0]!.width * cells[0]!.height
                )
            ).toBe(true)
        }
      }
    }
  }
})
test("positions the visible source rectangle and paints only inside the selected frame", () => {
  const image = document.createElement("canvas")
  image.width = 800
  image.height = 400
  const photo = { image, name: "example", ...centered }
  const frame = { left: 10, top: 5, width: 200, height: 200 }
  expect(crop(photo, frame)).toEqual({
    width: 400,
    height: 400,
    left: 200,
    top: 0,
    travelX: 200,
    travelY: 0,
  })
  const ctx = { drawImage: vi.fn(), fillRect: vi.fn() }
  vi.spyOn(image, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D
  )
  paint(image, [{ ...photo, x: 100, y: 0, zoom: 200 }], [frame], "black")
  expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 800, 400)
  expect(ctx.drawImage).toHaveBeenCalledWith(
    image,
    600,
    0,
    200,
    200,
    10,
    5,
    200,
    200
  )
})
test("bounds decode size and releases both accepted and oversized sources", async () => {
  const source = {
    image: new Image(),
    width: 4000,
    height: 2000,
    cleanup: vi.fn(),
  }
  const open = vi.mocked(loadStillPhotoSource).mockResolvedValue(source)
  const file = new File(["img"], "large.jpg")
  const ctx = { drawImage: vi.fn() }
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D
  )
  const result = await prepare(file)
  expect(result.image.width).toBe(2048)
  expect(result.image.height).toBe(1024)
  expect(ctx.drawImage).toHaveBeenCalledWith(source.image, 0, 0, 2048, 1024)
  const fits = open.mock.calls[0]![2]!
  expect(fits({ width: 6000, height: 4001 })).toBe(false)
  expect(fits({ width: 1, height: 8193 })).toBe(false)
  source.width = 8193
  await expect(prepare(file)).rejects.toThrow("too large")
  expect(source.cleanup).toHaveBeenCalledTimes(2)
  Object.defineProperty(file, "size", { value: 20 * 1024 * 1024 + 1 })
  await expect(prepare(file)).rejects.toThrow("too large")
  expect(open).toHaveBeenCalledTimes(2)
})

test("a tall image at minimum zoom can only move vertically", () => {
  const image = document.createElement("canvas")
  image.width = 100
  image.height = 200
  const area = crop(
    { image, name: "portrait", ...centered },
    { left: 0, top: 0, width: 317, height: 317 }
  )
  expect(area.travelX).toBe(0)
  expect(area.travelY).toBeCloseTo(317)
})
