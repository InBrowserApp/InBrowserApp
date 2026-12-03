import { expect, it } from "vitest"
import { checkSticker, pngDownloadName, type StickerInfo } from "./sticker"

const sticker: StickerInfo = {
  width: 320,
  height: 240,
  count: 5,
  plays: 4,
  seconds: 1,
  colorType: 6,
  transparent: true,
  moves: true,
}

it("accepts a four-second sticker with the largest allowed file size", () => {
  expect(checkSticker(sticker, 1_000_000, "sticker.PNG")).toEqual({
    total: 4,
    fileSize: true,
    dimensions: true,
    frames: true,
    loopDuration: true,
    plays: true,
    totalDuration: true,
    color: true,
    transparency: true,
    motion: true,
    extension: true,
  })
  expect(
    checkSticker(
      { ...sticker, width: 260, height: 270, count: 20, colorType: 2 },
      42,
      "a.png"
    )
  ).toMatchObject({ dimensions: true, frames: true, color: true })
})

it("reports independent remediation for a short, static, indexed, oversized animation", () => {
  expect(
    checkSticker(
      {
        ...sticker,
        width: 269,
        height: 269,
        count: 4,
        plays: 0,
        seconds: 0,
        colorType: 3,
        moves: false,
        transparent: false,
      },
      1_000_001,
      "sticker.apng"
    )
  ).toEqual({
    total: Infinity,
    fileSize: false,
    dimensions: false,
    frames: false,
    loopDuration: false,
    plays: false,
    totalDuration: false,
    color: false,
    transparency: false,
    motion: false,
    extension: false,
  })
})

it("checks both pixel bounds, the upper frame and play bounds, and both timing rules", () => {
  expect(
    checkSticker(
      { ...sticker, width: 321, count: 21, plays: 5, seconds: 1.5 },
      640,
      "x.png"
    )
  ).toMatchObject({
    dimensions: false,
    frames: false,
    plays: false,
    loopDuration: false,
    totalDuration: false,
  })
  expect(
    checkSticker({ ...sticker, height: 271, seconds: 5 }, 640, "x.png")
  ).toMatchObject({ dimensions: false, loopDuration: false })
  expect(
    checkSticker({ ...sticker, seconds: 0.1 * 10, plays: 4 }, 640, "x.png")
  ).toMatchObject({ loopDuration: true, totalDuration: true })
  expect(
    checkSticker({ ...sticker, seconds: 3, plays: 2 }, 640, "x.png")
  ).toMatchObject({ loopDuration: true, plays: true, totalDuration: false })
})

it("uses the submission extension without losing the input stem", () => {
  expect(pngDownloadName("my.sticker.apng", true)).toBe(
    "my.sticker-compressed.png"
  )
  expect(pngDownloadName("my sticker", false)).toBe("my sticker.png")
  expect(pngDownloadName(".apng", false)).toBe("animation.png")
})
