import { expect, test, vi } from "vitest"
import { drawCaption } from "./draw"

test("renders each subtitle line on a dark background within the video", () => {
  const ctx = {
    canvas: { width: 640, height: 360 },
    measureText: (text: string) => ({ width: text.length * 10 }),
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    scale: vi.fn(),
    fillRect: vi.fn(),
    fillText: vi.fn(),
  }
  drawCaption(ctx as unknown as CanvasRenderingContext2D, "Top\nSecond", {
    size: "medium",
    position: "top",
  })
  expect(ctx.translate).toHaveBeenCalledWith(320, 32.4)
  expect(ctx.fillRect).toHaveBeenCalledTimes(2)
  expect(ctx.fillText.mock.calls.map((args) => args[0])).toEqual([
    "Top",
    "Second",
  ])
  expect(ctx.scale).not.toHaveBeenCalled()
  drawCaption(ctx as unknown as CanvasRenderingContext2D, "line\n".repeat(20), {
    size: "large",
    position: "bottom",
  })
  expect(ctx.scale.mock.calls[0]![0]).toBeLessThan(1)
  expect(ctx.restore).toHaveBeenCalledTimes(2)
})
